"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Pencil, Plus, Search, Trash2 } from "lucide-react";
import { useState, useTransition } from "react";
import { formatDate } from "@/lib/utils/format-date";
import { Pagination } from "@/components/shared/pagination/pagination";
import { deleteProductAction } from "@/features/admin/actions/product-actions";
import type {
  AdminCategoryRow,
  AdminProductListRow,
} from "@/features/admin/services/admin-data-service";

interface ProductManagerProps {
  products: AdminProductListRow[];
  categories: AdminCategoryRow[];
  totalCount: number;
  page: number;
  pageSize: number;
  search: string;
  hairGroup: "all" | "single_drawn" | "double_drawn";
  categoryId: string;
}

export function ProductManager({
  products,
  categories,
  totalCount,
  page,
  pageSize,
  search,
  hairGroup,
  categoryId,
}: ProductManagerProps) {
  const router = useRouter();
  const [feedback, setFeedback] = useState<{
    type: "error" | "success";
    text: string;
  } | null>(null);
  const [isPending, startTransition] = useTransition();

  const availableCategories =
    hairGroup === "all"
      ? categories
      : categories.filter((category) => category.hair_group === hairGroup);

  function handleDelete(product: AdminProductListRow) {
    setFeedback(null);
    if (!window.confirm(`Delete hair sample "${product.name}"?`)) {
      return;
    }

    startTransition(async () => {
      const res = await deleteProductAction(product.id);
      if (res.success) {
        setFeedback({
          type: "success",
          text: res.message || "Hair sample deleted.",
        });
        router.refresh();
      } else {
        setFeedback({
          type: "error",
          text: res.error || "Unable to delete hair sample.",
        });
      }
    });
  }

  return (
    <div className="space-y-6">
      {/* Toolbar */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-silver/80 bg-white p-4 sm:flex-row sm:items-center">
        <form
          action="/admin/products"
          method="get"
          className="flex flex-1 flex-wrap items-center gap-3"
        >
          <div className="relative min-w-[200px] flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-ink/45" />
            <input
              type="search"
              name="search"
              defaultValue={search}
              placeholder="Search samples..."
              className="w-full rounded-xl border border-silver bg-pearl py-2 pr-3 pl-9 text-sm text-ink outline-none focus:border-deep-blue"
            />
          </div>

          <select
            name="hair_group"
            defaultValue={hairGroup}
            onChange={(event) => event.currentTarget.form?.requestSubmit()}
            aria-label="Filter by hair group"
            className="rounded-xl border border-silver bg-white px-3 py-2 text-sm text-ink outline-none focus:border-deep-blue"
          >
            <option value="all">All Hair Groups</option>
            <option value="single_drawn">Single Drawn</option>
            <option value="double_drawn">Double Drawn</option>
          </select>

          <select
            name="category_id"
            defaultValue={categoryId}
            onChange={(event) => event.currentTarget.form?.requestSubmit()}
            aria-label="Filter by category"
            className="rounded-xl border border-silver bg-white px-3 py-2 text-sm text-ink outline-none focus:border-deep-blue"
          >
            <option value="all">All Categories</option>
            {availableCategories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
          <button
            type="submit"
            className="rounded-xl border border-silver bg-pearl px-4 py-2 text-sm font-semibold text-navy transition-colors hover:border-deep-blue"
          >
            Search
          </button>
        </form>

        <Link
          href="/admin/products/new"
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-navy px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-deep-blue"
        >
          <Plus className="h-4 w-4" />
          <span>Add Hair Sample</span>
        </Link>
      </div>

      {feedback && (
        <div
          role="alert"
          className={`rounded-xl border px-4 py-3 text-xs font-medium ${
            feedback.type === "error"
              ? "border-red-200 bg-red-50 text-red-700"
              : "border-green-200 bg-green-50 text-green-700"
          }`}
        >
          {feedback.text}
        </div>
      )}

      {/* Samples Table */}
      <div className="overflow-hidden rounded-2xl border border-silver/80 bg-white">
        <div className="border-b border-silver/50 px-5 py-4">
          <h2 className="font-serif text-xl font-bold text-ink">
            Hair Samples ({totalCount})
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-silver/50 bg-pearl text-xs font-semibold text-ink/70 uppercase">
              <tr>
                <th className="px-5 py-3">Image</th>
                <th className="px-5 py-3">Sample Name</th>
                <th className="px-5 py-3">Hair Group</th>
                <th className="px-5 py-3">Category</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3">Added</th>
                <th className="px-5 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-silver/40">
              {products.map((sample) => (
                <tr key={sample.id} className="hover:bg-pearl/40">
                  <td className="px-5 py-3">
                    {sample.image_url ? (
                      <div className="relative h-11 w-14 overflow-hidden rounded-lg border border-silver bg-pearl">
                        <Image
                          src={sample.image_url}
                          alt={sample.name}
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
                    {sample.name}
                  </td>
                  <td className="px-5 py-3 text-xs text-ink/75">
                    {sample.hair_group === "single_drawn"
                      ? "Single Drawn"
                      : "Double Drawn"}
                  </td>
                  <td className="px-5 py-3 text-ink/80">
                    {sample.category_name}
                  </td>
                  <td className="px-5 py-3">
                    {sample.is_published === false ? (
                      <span className="inline-flex rounded-full border border-silver bg-pearl px-2.5 py-0.5 text-[11px] font-medium text-ink/65">
                        Hidden
                      </span>
                    ) : (
                      <span className="inline-flex rounded-full border border-green-200 bg-green-50 px-2.5 py-0.5 text-[11px] font-medium text-green-700">
                        Published
                      </span>
                    )}
                  </td>
                  <td className="px-5 py-3 text-xs text-ink/65">
                    {formatDate(sample.created_at)}
                  </td>
                  <td className="px-5 py-3 text-right">
                    <div className="inline-flex items-center gap-2">
                      <Link
                        href={`/admin/products/${sample.id}/edit`}
                        className="inline-flex items-center gap-1 rounded-lg border border-silver px-2.5 py-1.5 text-xs font-medium text-navy hover:border-deep-blue"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                        <span>Edit</span>
                      </Link>
                      <button
                        type="button"
                        disabled={isPending}
                        onClick={() => handleDelete(sample)}
                        className="inline-flex items-center gap-1 rounded-lg border border-red-200 px-2.5 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50 disabled:opacity-50"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        <span>Delete</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {products.length === 0 && (
                <tr>
                  <td
                    colSpan={7}
                    className="px-5 py-10 text-center text-sm text-ink/65"
                  >
                    No hair samples match your current filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
      <Pagination
        pathname="/admin/products"
        totalCount={totalCount}
        currentPage={page}
        pageSize={pageSize}
        query={{
          ...(search ? { search } : {}),
          ...(hairGroup !== "all" ? { hair_group: hairGroup } : {}),
          ...(categoryId !== "all" ? { category_id: categoryId } : {}),
        }}
      />
    </div>
  );
}
