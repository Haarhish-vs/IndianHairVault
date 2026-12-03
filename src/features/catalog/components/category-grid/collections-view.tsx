import type { Category } from "@/types/category";
import type { Product } from "@/types/product";
import { PageContainer } from "@/components/layout/page-container/page-container";
import { CollectionsHeader } from "@/features/catalog/components/category-grid/collections-header";
import { CollectionSidebar } from "@/features/catalog/components/product-filters/collection-sidebar";
import { CollectionProductGrid } from "@/features/catalog/components/product-grid/collection-product-grid";

interface CollectionsViewProps {
  singleDrawn: Category[];
  doubleDrawn: Category[];
  selectedCategory: Category | null;
  products: Product[];
  totalProducts: number;
  page: number;
  pageSize: number;
  paginationPath: string;
  paginationQuery: Record<string, string>;
  categoriesError: string | null;
  productsError: string | null;
}

export function CollectionsView({
  singleDrawn,
  doubleDrawn,
  selectedCategory,
  products,
  totalProducts,
  page,
  pageSize,
  paginationPath,
  paginationQuery,
  categoriesError,
  productsError,
}: CollectionsViewProps) {
  return (
    <main className="bg-pearl pb-16">
      <CollectionsHeader />

      <PageContainer className="pt-8 sm:pt-10">
        {categoriesError ? (
          <div
            role="alert"
            className="rounded-2xl border border-silver bg-white p-8 text-center text-sm text-ink/80"
          >
            {categoriesError}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start lg:gap-8">
            <div className="lg:col-span-3">
              <CollectionSidebar
                singleDrawn={singleDrawn}
                doubleDrawn={doubleDrawn}
                selectedCategory={selectedCategory}
              />
            </div>

            <div className="lg:col-span-9">
              <CollectionProductGrid
                selectedCategory={selectedCategory}
                products={products}
                totalProducts={totalProducts}
                page={page}
                pageSize={pageSize}
                paginationPath={paginationPath}
                paginationQuery={paginationQuery}
                error={productsError}
              />
            </div>
          </div>
        )}
      </PageContainer>
    </main>
  );
}
