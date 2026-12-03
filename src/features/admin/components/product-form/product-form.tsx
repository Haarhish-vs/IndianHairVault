"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Save } from "lucide-react";
import { useActionState, useEffect, useMemo, useRef, useState } from "react";
import type { HairGroup } from "@/types/category";
import type { ActionResult } from "@/features/admin/actions/category-actions";
import {
  createProductAction,
  updateProductAction,
} from "@/features/admin/actions/product-actions";
import { ImageUploader } from "@/features/admin/components/image-uploader/image-uploader";
import type {
  AdminCategoryOption,
  AdminProductRow,
} from "@/features/admin/services/admin-data-service";

interface ProductFormProps {
  categories: AdminCategoryOption[];
  product?: AdminProductRow | null;
}

const initialState: ActionResult = { success: false, error: null };

export function ProductForm({ categories, product }: ProductFormProps) {
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const isEditing = Boolean(product);

  const boundAction = isEditing
    ? updateProductAction.bind(null, product!.id)
    : createProductAction;

  const [state, formAction, isPending] = useActionState(
    boundAction,
    initialState
  );

  const initialCategory = categories.find((c) => c.id === product?.category_id);
  const [hairGroup, setHairGroup] = useState<HairGroup>(
    initialCategory?.hair_group ?? "single_drawn"
  );

  const filteredCategories = useMemo(
    () => categories.filter((c) => c.hair_group === hairGroup),
    [categories, hairGroup]
  );

  const [categoryId, setCategoryId] = useState<string>(
    initialCategory?.id ?? filteredCategories[0]?.id ?? ""
  );

  const [imageUrl, setImageUrl] = useState(product?.image_url ?? "");
  const [imagePublicId, setImagePublicId] = useState(
    product?.image_public_id ?? ""
  );
  const [isPublished, setIsPublished] = useState(
    product?.is_published ?? true
  );

  useEffect(() => {
    if (state.success) {
      router.refresh();
      if (!isEditing) {
        formRef.current?.reset();
        setImageUrl("");
        setImagePublicId("");
        setIsPublished(true);
      }
    }
    if (state.uploadedImageRemoved) {
      setImageUrl("");
      setImagePublicId("");
    }
  }, [state, isEditing, router]);

  function handleHairGroupChange(nextGroup: HairGroup) {
    setHairGroup(nextGroup);
    const firstInGroup = categories.find((c) => c.hair_group === nextGroup);
    setCategoryId(firstInGroup?.id ?? "");
  }

  return (
    <form ref={formRef} action={formAction} className="space-y-5">
      {state.error && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700"
        >
          {state.error}
        </div>
      )}

      {state.success && state.message && (
        <div
          role="status"
          className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-xs font-medium text-green-700"
        >
          <span>{state.message}</span>
          <Link
            href="/admin/products"
            className="font-semibold underline hover:text-green-900"
          >
            View Hair Samples
          </Link>
        </div>
      )}

      {/* 1. Select Hair Group & 2. Select Hair Type */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="hair_group_select"
            className="mb-1.5 block text-xs font-semibold tracking-wide text-ink uppercase"
          >
            1. Hair Group
          </label>
          <select
            id="hair_group_select"
            value={hairGroup}
            onChange={(e) => handleHairGroupChange(e.target.value as HairGroup)}
            className="w-full rounded-xl border border-silver bg-white px-3.5 py-2.5 text-sm text-ink outline-none focus:border-deep-blue"
          >
            <option value="single_drawn">Single Drawn Hair</option>
            <option value="double_drawn">Double Drawn Hair</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="category_id"
            className="mb-1.5 block text-xs font-semibold tracking-wide text-ink uppercase"
          >
            2. Hair Type
          </label>
          <select
            id="category_id"
            name="category_id"
            required
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
            className="w-full rounded-xl border border-silver bg-white px-3.5 py-2.5 text-sm text-ink outline-none focus:border-deep-blue"
          >
            {filteredCategories.length === 0 ? (
              <option value="">No categories in this group</option>
            ) : (
              filteredCategories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))
            )}
          </select>
        </div>
      </div>

      {/* 3. Upload one hair sample image */}
      <input type="hidden" name="image_url" value={imageUrl} />
      <input type="hidden" name="image_public_id" value={imagePublicId} />

      <ImageUploader
        folder="indian-hair-vault/hair-samples"
        imageUrl={imageUrl}
        imagePublicId={imagePublicId}
        label="3. Hair Sample Image"
        onChange={(next) => {
          setImageUrl(next.imageUrl);
          setImagePublicId(next.imagePublicId);
        }}
      />

      {/* 4. Enter sample name */}
      <div>
        <label
          htmlFor="name"
          className="mb-1.5 block text-xs font-semibold tracking-wide text-ink uppercase"
        >
          4. Sample Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          defaultValue={product?.name ?? ""}
          placeholder="e.g. Sample 001 - Natural Straight"
          className="w-full rounded-xl border border-silver bg-white px-3.5 py-2.5 text-sm text-ink outline-none focus:border-deep-blue"
        />
      </div>

      {/* 5. Enter short description */}
      <div>
        <label
          htmlFor="description"
          className="mb-1.5 block text-xs font-semibold tracking-wide text-ink uppercase"
        >
          5. Short Description
        </label>
        <textarea
          id="description"
          name="description"
          rows={3}
          defaultValue={product?.description ?? ""}
          placeholder="Brief description of texture and look"
          className="w-full rounded-xl border border-silver bg-white px-3.5 py-2.5 text-sm text-ink outline-none focus:border-deep-blue"
        />
      </div>

      {/* Visibility */}
      <input
        type="hidden"
        name="is_published"
        value={isPublished ? "true" : "false"}
      />
      <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm font-medium text-ink">
        <input
          type="checkbox"
          checked={isPublished}
          onChange={(e) => setIsPublished(e.target.checked)}
          className="h-4 w-4 rounded border-silver text-navy focus:ring-deep-blue"
        />
        <span>Published (visible to customers)</span>
      </label>

      <div>
        <button
          type="submit"
          disabled={isPending || filteredCategories.length === 0}
          className="inline-flex items-center gap-2 rounded-full bg-navy px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-deep-blue disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Save className="h-4 w-4" aria-hidden="true" />
          <span>
            {isPending
              ? "Saving..."
              : isEditing
                ? "Update Hair Sample"
                : "Save Hair Sample"}
          </span>
        </button>
      </div>
    </form>
  );
}
