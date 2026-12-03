import { PageContainer } from "@/components/layout/page-container/page-container";

export function CollectionsHeader() {
  return (
    <section className="border-b border-silver/60 bg-navy py-10 text-white sm:py-12">
      <PageContainer>
        <div className="max-w-3xl">
          <div className="mb-2.5 flex items-center gap-3 text-xs font-semibold tracking-[0.22em] text-silver uppercase">
            <span>Our Collections</span>
            <span className="h-px w-8 bg-silver/60" aria-hidden="true" />
          </div>
          <h1 className="font-serif text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Explore Our Hair Collections
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-pearl/85 sm:text-base">
            Browse our curated Indian raw hair range across Single Drawn and
            Double Drawn textures. Select a hair type from the sidebar to view
            available samples and inquire directly via WhatsApp.
          </p>
        </div>
      </PageContainer>
    </section>
  );
}
