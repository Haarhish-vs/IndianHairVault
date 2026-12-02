import type { Category } from "@/types/category";
import { PageContainer } from "@/components/layout/page-container/page-container";
import { SectionHeading } from "@/components/shared/section-heading/section-heading";
import { CategoryCard } from "@/features/home/components/featured-collections/category-card";

interface FeaturedCollectionsProps {
  singleDrawn: Category[];
  doubleDrawn: Category[];
  error: string | null;
}

function HairStrandBadge() {
  return (
    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-silver/35 bg-deep-blue/60">
      <svg
        viewBox="0 0 32 32"
        fill="none"
        className="h-6 w-6"
        aria-hidden="true"
      >
        <path
          d="M10 26C11 18 15 11 22 6"
          stroke="#F5F6F8"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M15 26C16 19 19 13 24 8"
          stroke="#C5CAD2"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          d="M20 26C21 21 23 16 26 12"
          stroke="#C5CAD2"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

export function FeaturedCollections({
  singleDrawn,
  doubleDrawn,
  error,
}: FeaturedCollectionsProps) {
  const hasNoCategories = singleDrawn.length === 0 && doubleDrawn.length === 0;

  return (
    <section
      id="collections"
      aria-labelledby="collections-heading"
      className="bg-pearl py-14 sm:py-16"
    >
      <PageContainer>
        <SectionHeading
          eyebrow="Our Collections"
          title="Explore Our Hair Collections"
          subtitle="Choose from our premium Indian raw hair range, available in Single Drawn and Double Drawn."
          className="mb-10"
        />

        {error ? (
          <div
            role="alert"
            className="mx-auto max-w-xl rounded-xl border border-silver bg-white p-6 text-center text-sm text-ink/80"
          >
            {error}
          </div>
        ) : hasNoCategories ? (
          <div className="mx-auto max-w-xl rounded-xl border border-silver bg-white p-8 text-center text-sm text-ink/75">
            Hair collections are currently being updated. Please check back
            shortly.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
            {/* Panel A — Single Drawn Hair (1 row of 3 cards) */}
            <div
              id="single-drawn"
              className="flex flex-col overflow-hidden rounded-2xl border border-silver bg-white lg:col-span-5"
            >
              <div className="relative overflow-hidden bg-gradient-to-r from-navy via-deep-blue to-navy px-6 py-5 text-white">
                <div className="relative z-10 flex items-start gap-4">
                  <HairStrandBadge />
                  <div>
                    <h3 className="font-serif text-2xl font-semibold tracking-tight text-white">
                      Single Drawn Hair
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-silver sm:text-sm">
                      Natural hair with a gradual length flow for a soft,
                      natural look and easy styling.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-1 items-center p-4 sm:p-5">
                {singleDrawn.length > 0 ? (
                  <div className="grid w-full grid-cols-1 gap-3.5 sm:grid-cols-3">
                    {singleDrawn.map((category) => (
                      <CategoryCard
                        key={category.id}
                        category={category}
                        aspectClass="aspect-[3/4] sm:aspect-[3/4.6]"
                      />
                    ))}
                  </div>
                ) : (
                  <p className="w-full py-8 text-center text-sm text-ink/65">
                    No Single Drawn categories available yet.
                  </p>
                )}
              </div>
            </div>

            {/* Panel B — Double Drawn Hair (3-column, 2-row grid) */}
            <div
              id="double-drawn"
              className="flex flex-col overflow-hidden rounded-2xl border border-silver bg-white lg:col-span-7"
            >
              <div className="relative overflow-hidden bg-gradient-to-r from-navy via-deep-blue to-navy px-6 py-5 text-white">
                <div className="relative z-10 flex items-start gap-4">
                  <HairStrandBadge />
                  <div>
                    <h3 className="font-serif text-2xl font-semibold tracking-tight text-white">
                      Double Drawn Hair
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-silver sm:text-sm">
                      Fuller, thicker and more uniform from top to bottom for a
                      voluminous and glamorous look.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex-1 p-4 sm:p-5">
                {doubleDrawn.length > 0 ? (
                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 md:grid-cols-3">
                    {doubleDrawn.map((category) => (
                      <CategoryCard
                        key={category.id}
                        category={category}
                        aspectClass="aspect-[4/3] sm:aspect-[4/3.1]"
                      />
                    ))}
                  </div>
                ) : (
                  <p className="w-full py-8 text-center text-sm text-ink/65">
                    No Double Drawn categories available yet.
                  </p>
                )}
              </div>
            </div>
          </div>
        )}
      </PageContainer>
    </section>
  );
}
