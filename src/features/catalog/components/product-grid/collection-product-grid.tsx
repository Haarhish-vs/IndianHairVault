import type { Category } from "@/types/category";
import type { Product } from "@/types/product";
import { Pagination } from "@/components/shared/pagination/pagination";
import { HairSampleCard } from "@/features/catalog/components/product-card/hair-sample-card";
import { WhatsAppButton } from "@/components/shared/whatsapp-button/whatsapp-button";

interface CollectionProductGridProps {
  selectedCategory: Category | null;
  products: Product[];
  totalProducts: number;
  page: number;
  pageSize: number;
  paginationPath: string;
  paginationQuery: Record<string, string>;
  error: string | null;
}

function formatHairGroupLabel(hairGroup: Category["hair_group"]): string {
  return hairGroup === "single_drawn"
    ? "Single Drawn Hair"
    : "Double Drawn Hair";
}

export function CollectionProductGrid({
  selectedCategory,
  products,
  totalProducts,
  page,
  pageSize,
  paginationPath,
  paginationQuery,
  error,
}: CollectionProductGridProps) {
  if (!selectedCategory) {
    return (
      <div className="rounded-2xl border border-silver bg-white p-8 text-center">
        <h2 className="font-serif text-2xl font-semibold text-ink">
          No Collection Selected
        </h2>
        <p className="mt-2 text-sm text-ink/70">
          Please select a hair category from the sidebar to explore available
          samples.
        </p>
      </div>
    );
  }

  const hairGroupLabel = formatHairGroupLabel(selectedCategory.hair_group);

  return (
    <section aria-labelledby="active-collection-heading">
      {/* Active Category Header */}
      <div className="mb-6 flex flex-col justify-between gap-3 rounded-2xl border border-silver/80 bg-white p-5 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-semibold tracking-[0.18em] text-deep-blue uppercase">
            {hairGroupLabel}
          </p>
          <h2
            id="active-collection-heading"
            className="mt-1 font-serif text-2xl font-bold text-ink sm:text-3xl"
          >
            {selectedCategory.name}
          </h2>
          {selectedCategory.description && (
            <p className="mt-1 text-sm text-ink/75">
              {selectedCategory.description}
            </p>
          )}
        </div>
        <div className="shrink-0">
          <span className="inline-flex items-center rounded-full border border-silver bg-pearl px-3.5 py-1 text-xs font-semibold text-navy">
            {totalProducts} {totalProducts === 1 ? "Sample" : "Samples"}
          </span>
        </div>
      </div>

      {/* Error State */}
      {error ? (
        <div
          role="alert"
          className="rounded-2xl border border-silver bg-white p-8 text-center text-sm text-ink/80"
        >
          {error}
        </div>
      ) : products.length === 0 ? (
        /* Clean Empty State */
        <div className="rounded-2xl border border-silver/80 bg-white px-6 py-12 text-center">
          <div className="mx-auto max-w-md">
            <p className="text-xs font-semibold tracking-[0.2em] text-deep-blue uppercase">
              {hairGroupLabel}
            </p>
            <h3 className="mt-2 font-serif text-2xl font-semibold text-ink">
              No Samples Added Yet
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink/70">
              Samples for <strong>{selectedCategory.name}</strong> will appear
              here once added. You can also reach out to us directly on WhatsApp
              for inquiries.
            </p>
            <div className="mt-6 flex justify-center">
              <WhatsAppButton
                variant="silver"
                label="Inquire on WhatsApp"
                message={`Hello Indian Hair Vault! I would like to inquire about ${hairGroupLabel} - ${selectedCategory.name}.`}
              />
            </div>
          </div>
        </div>
      ) : (
        /* Responsive Product Grid */
        <>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {products.map((product) => (
              <HairSampleCard
                key={product.id}
                product={product}
                hairGroupLabel={hairGroupLabel}
                hairTypeName={selectedCategory.name}
                categorySlug={selectedCategory.slug}
              />
            ))}
          </div>
          <Pagination
            pathname={paginationPath}
            totalCount={totalProducts}
            currentPage={page}
            pageSize={pageSize}
            query={paginationQuery}
          />
        </>
      )}
    </section>
  );
}
