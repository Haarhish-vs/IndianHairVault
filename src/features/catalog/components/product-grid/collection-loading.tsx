import { PageContainer } from "@/components/layout/page-container/page-container";

export function CollectionLoading() {
  return (
    <main className="bg-pearl pb-16">
      <div className="h-52 animate-pulse bg-navy sm:h-64" />
      <PageContainer className="pt-8 sm:pt-10">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="h-72 animate-pulse rounded-2xl bg-silver/50 lg:col-span-3" />
          <section
            aria-label="Loading hair samples"
            aria-busy="true"
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3 lg:col-span-9"
          >
            {Array.from({ length: 6 }, (_, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-2xl border border-silver/70 bg-white"
              >
                <div className="aspect-[4/3] animate-pulse bg-silver/40" />
                <div className="space-y-3 p-5">
                  <div className="h-3 w-1/2 animate-pulse rounded bg-silver/50" />
                  <div className="h-6 w-3/4 animate-pulse rounded bg-silver/50" />
                  <div className="h-4 w-full animate-pulse rounded bg-silver/40" />
                </div>
              </div>
            ))}
          </section>
        </div>
      </PageContainer>
    </main>
  );
}
