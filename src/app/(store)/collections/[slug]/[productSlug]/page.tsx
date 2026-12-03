import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ChevronRight } from "lucide-react";
import { PageContainer } from "@/components/layout/page-container/page-container";
import { PlaceholderHairImage } from "@/features/catalog/components/product-card/placeholder-hair-image";
import { WhatsAppBookButton } from "@/features/catalog/components/product-card/whatsapp-book-button";
import { getPublishedProductBySlugs } from "@/features/catalog/services/product-service";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; productSlug: string }>;
}): Promise<Metadata> {
  const { slug, productSlug } = await params;
  const { category, product } = await getPublishedProductBySlugs(
    slug,
    productSlug
  );

  if (!category || !product) {
    return {
      title: "Sample Not Found | Indian Hair Vault",
    };
  }

  return {
    title: `${product.name} | ${category.name} | Indian Hair Vault`,
    description:
      product.description ||
      `${product.name} in our ${category.name} collection at Indian Hair Vault.`,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string; productSlug: string }>;
}) {
  const { slug, productSlug } = await params;
  const { category, product, error } = await getPublishedProductBySlugs(
    slug,
    productSlug
  );

  if (error) {
    return (
      <main className="bg-pearl py-14">
        <PageContainer>
          <div
            role="alert"
            className="mx-auto max-w-xl rounded-2xl border border-silver bg-white p-8 text-center text-sm text-ink/80"
          >
            {error}
          </div>
        </PageContainer>
      </main>
    );
  }

  if (!category || !product) {
    notFound();
  }

  const hairGroupLabel =
    category.hair_group === "single_drawn"
      ? "Single Drawn Hair"
      : "Double Drawn Hair";

  const hasImage = Boolean(product.image_url && product.image_url.trim());

  return (
    <main className="bg-pearl pb-16">
      {/* Breadcrumb Bar */}
      <div className="border-b border-silver/60 bg-white py-4">
        <PageContainer>
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs text-ink/70"
          >
            <Link href="/" className="hover:text-navy">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-silver" />
            <Link href="/collections" className="hover:text-navy">
              Collections
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-silver" />
            <Link
              href={`/collections/${category.slug}`}
              className="hover:text-navy"
            >
              {category.name}
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-silver" />
            <span className="font-semibold text-navy">{product.name}</span>
          </nav>
        </PageContainer>
      </div>

      <PageContainer className="pt-8 sm:pt-10">
        <div className="mb-6">
          <Link
            href={`/collections/${category.slug}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-deep-blue hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to {category.name}</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-8 overflow-hidden rounded-2xl border border-silver bg-white p-5 sm:p-8 lg:grid-cols-12 lg:gap-10">
          {/* Exact Uploaded Hair Sample Image */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-silver/70 bg-pearl">
              {hasImage ? (
                <Image
                  src={product.image_url!}
                  alt={product.name}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className="object-cover"
                />
              ) : (
                <PlaceholderHairImage label="Image Coming Soon" />
              )}
            </div>
          </div>

          {/* Sample Details */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex rounded-full border border-silver bg-pearl px-3 py-1 text-[11px] font-semibold tracking-wider text-navy uppercase">
                  {hairGroupLabel}
                </span>
                <span className="inline-flex rounded-full border border-deep-blue/20 bg-deep-blue/5 px-3 py-1 text-[11px] font-semibold tracking-wider text-deep-blue uppercase">
                  {category.name}
                </span>
              </div>

              <h1 className="mt-4 font-serif text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                {product.name}
              </h1>

              {product.description ? (
                <p className="mt-4 text-sm leading-relaxed text-ink/80 sm:text-base">
                  {product.description}
                </p>
              ) : (
                <p className="mt-4 text-sm text-ink/60">
                  Natural Indian raw hair sample from our {hairGroupLabel} —{" "}
                  {category.name} collection.
                </p>
              )}

              <dl className="mt-6 grid grid-cols-2 gap-4 rounded-xl border border-silver/60 bg-pearl/70 p-4 text-sm">
                <div>
                  <dt className="text-[11px] font-semibold tracking-wider text-ink/60 uppercase">
                    Hair Group
                  </dt>
                  <dd className="mt-1 font-semibold text-ink">
                    {hairGroupLabel}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-semibold tracking-wider text-ink/60 uppercase">
                    Hair Type
                  </dt>
                  <dd className="mt-1 font-semibold text-ink">
                    {category.name}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-8 border-t border-silver/50 pt-6">
              <WhatsAppBookButton
                hairGroupLabel={hairGroupLabel}
                hairTypeName={category.name}
                productName={product.name}
                categorySlug={category.slug}
                productSlug={product.slug}
                label="Enquire Now"
                className="w-full sm:w-auto sm:min-w-[220px]"
              />
            </div>
          </div>
        </div>
      </PageContainer>
    </main>
  );
}
