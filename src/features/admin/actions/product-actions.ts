"use server";

import { revalidatePath } from "next/cache";
import { assertAdminSession } from "@/lib/auth/admin-guard";
import { deleteCloudinaryImage } from "@/lib/cloudinary/upload";
import { createAdminClient } from "@/lib/supabase/admin";
import { slugify } from "@/lib/utils/slugify";
import type { ActionResult } from "@/features/admin/actions/category-actions";
import { productSchema } from "@/features/admin/validations/product-schema";

async function generateUniqueProductSlug(
  name: string,
  excludeId?: string
): Promise<string> {
  const supabase = createAdminClient();
  const baseSlug = slugify(name) || "hair-sample";
  let candidate = baseSlug;
  let counter = 2;

  while (true) {
    let query = supabase
      .from("products")
      .select("id")
      .eq("slug", candidate);
    if (excludeId) {
      query = query.neq("id", excludeId);
    }
    const { data, error } = await query.maybeSingle();
    if (error) {
      throw new Error(error.message);
    }
    if (!data) {
      return candidate;
    }
    candidate = `${baseSlug}-${counter}`;
    counter += 1;
  }
}

async function revalidateProductPaths(categoryIds: string[], productSlug?: string) {
  revalidatePath("/");
  revalidatePath("/collections");
  revalidatePath("/admin/dashboard");
  revalidatePath("/admin/products");
  revalidatePath("/admin/categories");

  const uniqueIds = [...new Set(categoryIds.filter(Boolean))];
  if (uniqueIds.length > 0) {
    const supabase = createAdminClient();
    const { data } = await supabase
      .from("categories")
      .select("slug")
      .in("id", uniqueIds);

    for (const cat of data ?? []) {
      if (cat.slug) {
        revalidatePath(`/collections/${cat.slug}`);
        if (productSlug) {
          revalidatePath(`/collections/${cat.slug}/${productSlug}`);
        }
      }
    }
  }
}

export async function createProductAction(
  _prevState: ActionResult,
  formData: FormData
): Promise<ActionResult> {
  let uploadedImage: { imageUrl: string; imagePublicId: string } | null = null;
  let productInserted = false;

  try {
    await assertAdminSession();

    const parsed = productSchema.safeParse({
      category_id: formData.get("category_id"),
      name: formData.get("name"),
      description: formData.get("description") ?? "",
      image_url: formData.get("image_url") ?? "",
      image_public_id: formData.get("image_public_id") ?? "",
      is_published: formData.get("is_published") === "true",
    });

    if (!parsed.success) {
      return {
        success: false,
        error: parsed.error.issues[0]?.message || "Invalid hair sample details.",
      };
    }

    uploadedImage = {
      imageUrl: parsed.data.image_url,
      imagePublicId: parsed.data.image_public_id,
    };

    const supabase = createAdminClient();
    const { data: category, error: categoryError } = await supabase
      .from("categories")
      .select("id")
      .eq("id", parsed.data.category_id)
      .maybeSingle();

    if (categoryError || !category) {
      const cleanup = await deleteCloudinaryImage(
        uploadedImage.imagePublicId,
        uploadedImage.imageUrl
      );
      return {
        success: false,
        error: [
          categoryError?.message || "The selected hair type was not found.",
          cleanup?.error,
        ]
          .filter(Boolean)
          .join(" "),
        uploadedImageRemoved: cleanup === null,
      };
    }

    const slug = await generateUniqueProductSlug(parsed.data.name);

    const basePayload = {
      category_id: parsed.data.category_id,
      name: parsed.data.name,
      slug,
      description: parsed.data.description || null,
      image_url: parsed.data.image_url || null,
      image_public_id: parsed.data.image_public_id || null,
    };

    const payload = {
      ...basePayload,
      is_published: parsed.data.is_published,
    };

    const { error } = await supabase.from("products").insert(payload);
    if (error != null) {
      const cleanup = await deleteCloudinaryImage(
        uploadedImage.imagePublicId,
        uploadedImage.imageUrl
      );
      return {
        success: false,
        error:
          cleanup?.error
            ? `${error.message} ${cleanup.error}`
            : error.message,
        uploadedImageRemoved: cleanup === null,
      };
    }
    productInserted = true;

    await revalidateProductPaths([parsed.data.category_id], slug);
    return {
      success: true,
      error: null,
      message: "Hair sample uploaded successfully.",
    };
  } catch (err) {
    const cleanup =
      uploadedImage && !productInserted
        ? await deleteCloudinaryImage(
            uploadedImage.imagePublicId,
            uploadedImage.imageUrl
          )
        : null;
    if (productInserted) {
      return {
        success: true,
        error: null,
        message:
          "Hair sample saved, but the page refresh could not be completed. Refresh the admin list to confirm it.",
      };
    }

    return {
      success: false,
      error:
        `${err instanceof Error ? err.message : "Failed to create hair sample."}${cleanup?.error ? ` ${cleanup.error}` : ""}`,
      uploadedImageRemoved: Boolean(uploadedImage && cleanup === null),
    };
  }
}

export async function updateProductAction(
  id: string,
  _prevState: ActionResult,
  formData: FormData
): Promise<ActionResult> {
  try {
    await assertAdminSession();

    const parsed = productSchema.safeParse({
      category_id: formData.get("category_id"),
      name: formData.get("name"),
      description: formData.get("description") ?? "",
      image_url: formData.get("image_url") ?? "",
      image_public_id: formData.get("image_public_id") ?? "",
      is_published: formData.get("is_published") === "true",
    });

    if (!parsed.success) {
      return {
        success: false,
        error: parsed.error.issues[0]?.message || "Invalid hair sample details.",
      };
    }

    const supabase = createAdminClient();
    const { data: existing, error: fetchError } = await supabase
      .from("products")
      .select("*")
      .eq("id", id)
      .maybeSingle();

    if (fetchError || !existing) {
      return {
        success: false,
        error: fetchError?.message || "Hair sample not found.",
      };
    }

    const oldCategoryId = existing.category_id as string;
    const oldImageUrl = existing.image_url as string | null;
    const oldPublicId = (existing as { image_public_id?: string | null })
      .image_public_id;
    const newImageUrl = parsed.data.image_url || null;
    const newPublicId = parsed.data.image_public_id || null;

    const basePayload = {
      category_id: parsed.data.category_id,
      name: parsed.data.name,
      description: parsed.data.description || null,
      image_url: newImageUrl,
      image_public_id: newPublicId,
    };

    const withPublished = {
      ...basePayload,
      is_published: parsed.data.is_published,
    };

    const { error: updateError } = await supabase
      .from("products")
      .update(withPublished)
      .eq("id", id);

    if (updateError) {
      let cleanupWarning: string | null = null;
      if (newImageUrl && newImageUrl !== oldImageUrl) {
        cleanupWarning = (
          await deleteCloudinaryImage(newPublicId, newImageUrl)
        )?.error ?? null;
      }
      return {
        success: false,
        error: cleanupWarning
          ? `${updateError.message} ${cleanupWarning}`
          : updateError.message,
        uploadedImageRemoved: Boolean(
          newImageUrl && newImageUrl !== oldImageUrl && !cleanupWarning
        ),
      };
    }

    const imageChanged = Boolean(oldImageUrl && oldImageUrl !== newImageUrl);
    let cleanupWarning: string | null = null;
    if (imageChanged) {
      cleanupWarning =
        (await deleteCloudinaryImage(oldPublicId, oldImageUrl))?.error ?? null;
    }

    await revalidateProductPaths(
      [oldCategoryId, parsed.data.category_id],
      existing.slug as string
    );
    revalidatePath(`/admin/products/${id}/edit`);

    return {
      success: true,
      error: null,
      message: cleanupWarning
        ? `Hair sample updated successfully. ${cleanupWarning}`
        : "Hair sample updated successfully.",
    };
  } catch (err) {
    return {
      success: false,
      error:
        err instanceof Error ? err.message : "Failed to update hair sample.",
    };
  }
}

export async function deleteProductAction(id: string): Promise<ActionResult> {
  try {
    await assertAdminSession();
    const supabase = createAdminClient();

    const { data: existing, error: fetchError } = await supabase
      .from("products")
      .select("*")
      .eq("id", id)
      .maybeSingle();

    if (fetchError || !existing) {
      return {
        success: false,
        error: fetchError?.message || "Hair sample not found.",
      };
    }

    const { error: deleteError } = await supabase
      .from("products")
      .delete()
      .eq("id", id);

    if (deleteError) {
      return { success: false, error: deleteError.message };
    }

    const oldPublicId = (existing as { image_public_id?: string | null })
      .image_public_id;
    const cleanupWarning = (
      await deleteCloudinaryImage(oldPublicId, existing.image_url as string | null)
    )?.error;

    await revalidateProductPaths(
      [existing.category_id as string],
      existing.slug as string
    );
    return {
      success: true,
      error: null,
      message: cleanupWarning
        ? `Hair sample deleted successfully. ${cleanupWarning}`
        : "Hair sample deleted successfully.",
    };
  } catch (err) {
    return {
      success: false,
      error:
        err instanceof Error ? err.message : "Failed to delete hair sample.",
    };
  }
}
