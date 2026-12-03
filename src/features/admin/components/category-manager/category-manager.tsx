"use client";

import Image from "next/image";
import Link from "next/link";
import { Pencil, Trash2 } from "lucide-react";
import { useState, useTransition } from "react";
import { deleteCategoryAction } from "@/features/admin/actions/category-actions";
import { CategoryForm } from "@/features/admin/components/category-manager/category-form";
import type { AdminCategoryRow } from "@/features/admin/services/admin-data-service";

export function CategoryManager({
  categories,
}: {
  categories: AdminCategoryRow[];
}) {
  const [feedback, setFeedback] = useState<{
    type: "error" | "success";
    text: string;
  } | null>(null);
  const [isPending, startTransition] = useTransition();

  function handleDelete(category: AdminCategoryRow) {
    setFeedback(null);
    if (
      !window.confirm(
        `Delete category "${category.name}"? This only succeeds if it has 0 hair samples.`
      )
    ) {
      return;
    }

    startTransition(async () => {
      const res = await deleteCategoryAction(category.id);
      if (res.success) {
        setFeedback({
          type: "success",
          text: res.message || "Category deleted.",
        });
      } else {
        setFeedback({
          type: "error",
          text: res.error || "Unable to delete category.",
        });
      }
    });
  }

  return (
    <div className="space-y-8">
      {/* Add Category Panel */}
      <section className="rounded-2xl border border-silver/80 bg-white p-5 sm:p-6">
        <h2 className="mb-4 font-serif text-xl font-bold text-ink">
          Add New Category
        </h2>
        <CategoryForm />
      </section>

      {/* Existing Categories Table */}
      <section className="overflow-hidden rounded-2xl border border-silver/80 bg-white">
        <div className="border-b border-silver/50 px-5 py-4">
          <h2 className="font-serif text-xl font-bold text-ink">
            All Categories ({categories.length})
          </h2>
        </div>

        {feedback && (
          <div
            role="alert"
            className={`mx-5 mt-4 rounded-xl border px-4 py-3 text-xs font-medium ${
              feedback.type === "error"
                ? "border-red-200 bg-red-50 text-red-700"
                : "border-green-200 bg-green-50 text-green-700"
            }`}
          >
            {feedback.text}
          </div>
        )}

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-silver/50 bg-pearl text-xs font-semibold text-ink/70 uppercase">
              <tr>
                <th className="px-5 py-3">Cover</th>
                <th className="px-5 py-3">Category</th>
                <th className="px-5 py-3">Hair Group</th>
                <th className="px-5 py-3">Slug</th>
                <th className="px-5 py-3">Samples</th>
                <th className="px-5 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-silver/40">
              {categories.map((cat) => (
                <tr key={cat.id} className="hover:bg-pearl/40">
                  <td className="px-5 py-3">
                    {cat.image_url ? (
                      <div className="relative h-11 w-14 overflow-hidden rounded-lg border border-silver bg-pearl">
                        <Image
                          src={cat.image_url}
                          alt={cat.name}
                          fill
                          sizes="56px"
                          className="object-cover"
                        />
                      </div>
                    ) : (
                      <div className="flex h-11 w-14 items-center justify-center rounded-lg border border-silver/70 bg-pearl text-[10px] text-ink/50">
                        None
                      </div>
                    )}
                  </td>
                  <td className="px-5 py-3 font-medium text-ink">
                    {cat.name}
                  </td>
                  <td className="px-5 py-3 text-xs text-ink/75">
                    {cat.hair_group === "single_drawn"
                      ? "Single Drawn"
                      : "Double Drawn"}
                  </td>
                  <td className="px-5 py-3 font-mono text-xs text-ink/65">
                    {cat.slug}
                  </td>
                  <td className="px-5 py-3 text-xs font-semibold text-navy">
                    {cat.productCount}
                  </td>
                  <td className="px-5 py-3 text-right">
                    <div className="inline-flex items-center gap-2">
                      <Link
                        href={`/admin/categories/${cat.id}`}
                        className="inline-flex items-center gap-1 rounded-lg border border-silver px-2.5 py-1.5 text-xs font-medium text-navy hover:border-deep-blue"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                        <span>Edit</span>
                      </Link>
                      <button
                        type="button"
                        disabled={isPending}
                        onClick={() => handleDelete(cat)}
                        className="inline-flex items-center gap-1 rounded-lg border border-red-200 px-2.5 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50 disabled:opacity-50"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        <span>Delete</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {categories.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="px-5 py-8 text-center text-sm text-ink/65"
                  >
                    No categories found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
