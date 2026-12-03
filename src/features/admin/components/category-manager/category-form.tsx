"use client";

import { useActionState, useState } from "react";
import { Save } from "lucide-react";
import {
  createCategoryAction,
  updateCategoryAction,
  type ActionResult,
} from "@/features/admin/actions/category-actions";
import { ImageUploader } from "@/features/admin/components/image-uploader/image-uploader";
import type { AdminCategoryRow } from "@/features/admin/services/admin-data-service";

interface CategoryFormProps {
  category?: AdminCategoryRow | null;
}

const initialState: ActionResult = { success: false, error: null };

export function CategoryForm({ category }: CategoryFormProps) {
  const isEditing = Boolean(category);
  const boundAction = isEditing
    ? updateCategoryAction.bind(null, category!.id)
    : createCategoryAction;

  const [state, formAction, isPending] = useActionState(
    boundAction,
    initialState
  );

  const [imageUrl, setImageUrl] = useState(category?.image_url ?? "");
  const [imagePublicId, setImagePublicId] = useState(
    category?.image_public_id ?? ""
  );

  return (
    <form action={formAction} className="space-y-5">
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
          className="rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-xs font-medium text-green-700"
        >
          {state.message}
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="hair_group"
            className="mb-1.5 block text-xs font-semibold tracking-wide text-ink uppercase"
          >
            Hair Group
          </label>
          <select
            id="hair_group"
            name="hair_group"
            defaultValue={category?.hair_group ?? "single_drawn"}
            className="w-full rounded-xl border border-silver bg-white px-3.5 py-2.5 text-sm text-ink outline-none focus:border-deep-blue"
          >
            <option value="single_drawn">Single Drawn Hair</option>
            <option value="double_drawn">Double Drawn Hair</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="name"
            className="mb-1.5 block text-xs font-semibold tracking-wide text-ink uppercase"
          >
            Category Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            defaultValue={category?.name ?? ""}
            placeholder="e.g. Straight Hair"
            className="w-full rounded-xl border border-silver bg-white px-3.5 py-2.5 text-sm text-ink outline-none focus:border-deep-blue"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="description"
          className="mb-1.5 block text-xs font-semibold tracking-wide text-ink uppercase"
        >
          Description
        </label>
        <textarea
          id="description"
          name="description"
          rows={3}
          defaultValue={category?.description ?? ""}
          placeholder="Short description of this hair type"
          className="w-full rounded-xl border border-silver bg-white px-3.5 py-2.5 text-sm text-ink outline-none focus:border-deep-blue"
        />
      </div>

      <input type="hidden" name="image_url" value={imageUrl} />
      <input type="hidden" name="image_public_id" value={imagePublicId} />

      <ImageUploader
        folder="indian-hair-vault/categories"
        imageUrl={imageUrl}
        imagePublicId={imagePublicId}
        label="Category Cover Image"
        onChange={(next) => {
          setImageUrl(next.imageUrl);
          setImagePublicId(next.imagePublicId);
        }}
      />

      <button
        type="submit"
        disabled={isPending}
        className="inline-flex items-center gap-2 rounded-full bg-navy px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-deep-blue disabled:cursor-not-allowed disabled:opacity-60"
      >
        <Save className="h-4 w-4" aria-hidden="true" />
        <span>
          {isPending
            ? "Saving..."
            : isEditing
              ? "Update Category"
              : "Add Category"}
        </span>
      </button>
    </form>
  );
}
