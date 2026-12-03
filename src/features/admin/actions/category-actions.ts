"use server";

import { revalidatePath } from "next/cache";
import { assertAdminSession } from "@/lib/auth/admin-guard";
import { deleteCloudinaryImage } from "@/lib/cloudinary/upload";
import { createAdminClient } from "@/lib/supabase/admin";
import { slugify } from "@/lib/utils/slugify";
import { categorySchema } from "@/features/admin/validations/category-schema";

export interface ActionResult {
  success: boolean;
  error: string | null;
  message?: string;
  uploadedImageRemoved?: boolean;
}

async function generateUniqueCategorySlug(
  baseName: string,
  hairGroup: string,
  excludeId?: string
): Promise<string> {
  const supabase = createAdminClient();
  const groupPrefix = hairGroup === "single_drawn" ? "single-drawn" : "double-drawn";
  const rawBase = slugify(baseName.replace(/\s+hair$/i, "")) || "category";
  const baseSlug = rawBase.startsWith(groupPrefix)
    ? rawBase
    : `${groupPrefix}-${rawBase}`;

  let candidate = baseSlug;
  let counter = 2;

  while (true) {
    let query = supabase
      .from("categories")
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

function revalidateCategoryPaths(slug?: string | null) {
  revalidatePath("/");
  revalidatePath("/collections");
  if (slug) {
    revalidatePath(`/collections/${slug}`);
  }
  revalidatePath("/admin/dashboard");
  revalidatePath("/admin/categories");
}

export async function createCategoryAction(
  _prevState: ActionResult,
  formData: FormData
): Promise<ActionResult> {
  let uploadedImage: { imageUrl: string; imagePublicId: string } | null = null;
  let categoryInserted = false;

  try {
    await assertAdminSession();

    const parsed = categorySchema.safeParse({
      hair_group: formData.get("hair_group"),
      name: formData.get("name"),
      description: formData.get("description") ?? "",
      image_url: formData.get("image_url") ?? "",
      image_public_id: formData.get("image_public_id") ?? "",
    });

    if (!parsed.success) {
      return {
        success: false,
        error: parsed.error.issues[0]?.message || "Invalid category details.",
      };
    }

    if (parsed.data.image_url && parsed.data.image_public_id) {
      uploadedImage = {
        imageUrl: parsed.data.image_url,
        imagePublicId: parsed.data.image_public_id,
      };
    }

    const supabase = createAdminClient();
    const slug = await generateUniqueCategorySlug(
      parsed.data.name,
      parsed.data.hair_group
    );

    const payload = {
      hair_group: parsed.data.hair_group,
      name: parsed.data.name,
      slug,
      description: parsed.data.description || null,
      image_url: parsed.data.image_url || null,
      image_public_id: parsed.data.image_public_id || null,
    };

    const { error } = await supabase.from("categories").insert(payload);

    if (error) {
      const cleanup = uploadedImage
        ? await deleteCloudinaryImage(
            uploadedImage.imagePublicId,
            uploadedImage.imageUrl
          )
        : null;
      return {
        success: false,
        error: [error.message, cleanup?.error].filter(Boolean).join(" "),
        uploadedImageRemoved: Boolean(uploadedImage && cleanup === null),
      };
    }

    categoryInserted = true;
    revalidateCategoryPaths(slug);
    return {
      success: true,
      error: null,
      message: "Category created successfully.",
    };
  } catch (err) {
    const cleanup =
      uploadedImage && !categoryInserted
        ? await deleteCloudinaryImage(
            uploadedImage.imagePublicId,
            uploadedImage.imageUrl
          )
        : null;
    if (categoryInserted) {
      return {
        success: true,
        error: null,
        message:
          "Category saved, but the page refresh could not be completed. Refresh the admin list to confirm it.",
      };
    }

    return {
      success: false,
      error: [
        err instanceof Error ? err.message : "Failed to create category.",
        cleanup?.error,
      ]
        .filter(Boolean)
        .join(" "),
      uploadedImageRemoved: Boolean(uploadedImage && cleanup === null),
    };
  }
}

export async function updateCategoryAction(
  id: string,
  _prevState: ActionResult,
  formData: FormData
): Promise<ActionResult> {
  try {
    await assertAdminSession();

    const parsed = categorySchema.safeParse({
      hair_group: formData.get("hair_group"),
      name: formData.get("name"),
      description: formData.get("description") ?? "",
      image_url: formData.get("image_url") ?? "",
      image_public_id: formData.get("image_public_id") ?? "",
    });

    if (!parsed.success) {
      return {
        success: false,
        error: parsed.error.issues[0]?.message || "Invalid category details.",
      };
    }

    const supabase = createAdminClient();
    const { data: existing, error: fetchError } = await supabase
      .from("categories")
      .select("*")
      .eq("id", id)
      .maybeSingle();

    if (fetchError || !existing) {
      return {
        success: false,
        error: fetchError?.message || "Category not found.",
      };
    }

    const oldImageUrl = existing.image_url as string | null;
    const oldPublicId = (existing as { image_public_id?: string | null })
      .image_public_id;
    const newImageUrl = parsed.data.image_url || null;
    const newPublicId = parsed.data.image_public_id || null;

    const payload = {
      hair_group: parsed.data.hair_group,
      name: parsed.data.name,
      description: parsed.data.description || null,
      image_url: newImageUrl,
      image_public_id: newPublicId,
    };

    const { error: updateError } = await supabase
      .from("categories")
      .update(payload)
      .eq("id", id);

    if (updateError) {
      const cleanup =
        newImageUrl && newImageUrl !== oldImageUrl
          ? await deleteCloudinaryImage(newPublicId, newImageUrl)
          : null;
      return {
        success: false,
        error: [updateError.message, cleanup?.error].filter(Boolean).join(" "),
        uploadedImageRemoved: Boolean(
          newImageUrl && newImageUrl !== oldImageUrl && cleanup === null
        ),
      };
    }

    const imageChanged = oldImageUrl && oldImageUrl !== newImageUrl;
    let cleanupWarning: string | null = null;
    if (imageChanged) {
      cleanupWarning =
        (await deleteCloudinaryImage(oldPublicId, oldImageUrl))?.error ?? null;
    }

    revalidateCategoryPaths(existing.slug as string);
    revalidatePath(`/admin/categories/${id}`);

    return {
      success: true,
      error: null,
      message: cleanupWarning
        ? `Category updated successfully. ${cleanupWarning}`
        : "Category updated successfully.",
    };
  } catch (err) {
    return {
      success: false,
      error: err instanceof Error ? err.message : "Failed to update category.",
    };
  }
}

export async function deleteCategoryAction(id: string): Promise<ActionResult> {
  try {
    await assertAdminSession();
    const supabase = createAdminClient();

    const { count, error: countError } = await supabase
      .from("products")
      .select("id", { count: "exact", head: true })
      .eq("category_id", id);

    if (countError) {
      return { success: false, error: countError.message };
    }

    if ((count ?? 0) > 0) {
      return {
        success: false,
        error:
          "Cannot delete this category because it still contains hair samples. Remove or reassign those samples first.",
      };
    }

    const { data: existing, error: fetchError } = await supabase
      .from("categories")
      .select("*")
      .eq("id", id)
      .maybeSingle();

    if (fetchError || !existing) {
      return {
        success: false,
        error: fetchError?.message || "Category not found.",
      };
    }

    const { error: deleteError } = await supabase
      .from("categories")
      .delete()
      .eq("id", id);

    if (deleteError) {
      return { success: false, error: deleteError.message };
    }

    const oldPublicId = (existing as { image_public_id?: string | null })
      .image_public_id;
    const cleanupWarning = (
      await deleteCloudinaryImage(
        oldPublicId,
        existing.image_url as string | null
      )
    )?.error;

    revalidateCategoryPaths(existing.slug as string);
    return {
      success: true,
      error: null,
      message: cleanupWarning
        ? `Category deleted successfully. ${cleanupWarning}`
        : "Category deleted successfully.",
    };
  } catch (err) {
    return {
      success: false,
      error: err instanceof Error ? err.message : "Failed to delete category.",
    };
  }
}
