import { redirect } from "next/navigation";
import { requireAdminSession } from "@/lib/auth/admin-guard";
import { AdminShell } from "@/features/admin/components/admin-shell";
import { ProductManager } from "@/features/admin/components/product-manager/product-manager";
import { getAdminProductsPage } from "@/features/admin/services/admin-data-service";
import {
  buildPageHref,
  getQueryStringValue,
  parsePageNumber,
} from "@/lib/utils/pagination";

export const dynamic = "force-dynamic";

export default async function AdminProductsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const query = await searchParams;
  const page = parsePageNumber(query.page);
  const session = await requireAdminSession();
  const result = await getAdminProductsPage({
    page,
    search: getQueryStringValue(query.search),
    hairGroup: getQueryStringValue(query.hair_group),
    categoryId: getQueryStringValue(query.category_id),
  });
  const paginationQuery: Record<string, string> = {};

  if (result.search) {
    paginationQuery.search = result.search;
  }
  if (result.hairGroup !== "all") {
    paginationQuery.hair_group = result.hairGroup;
  }
  if (result.categoryId !== "all") {
    paginationQuery.category_id = result.categoryId;
  }

  const correctedPage =
    result.totalCount === 0 ? 1 : Math.min(page, result.totalPages);
  if (correctedPage !== page) {
    redirect(
      buildPageHref("/admin/products", correctedPage, paginationQuery)
    );
  }

  return (
    <AdminShell title="Hair Samples" adminEmail={session.email}>
      {result.error && (
        <div
          role="alert"
          className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {result.error}
        </div>
      )}
      <ProductManager
        products={result.products}
        categories={result.categories}
        totalCount={result.totalCount}
        page={result.page}
        pageSize={result.pageSize}
        search={result.search}
        hairGroup={result.hairGroup}
        categoryId={result.categoryId}
      />
    </AdminShell>
  );
}
