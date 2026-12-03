import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/types/product";
import { PlaceholderHairImage } from "@/features/catalog/components/product-card/placeholder-hair-image";
import { WhatsAppBookButton } from "@/features/catalog/components/product-card/whatsapp-book-button";

interface HairSampleCardProps {
  product: Product;
  hairGroupLabel: string;
  hairTypeName: string;
  categorySlug: string;
}

export function HairSampleCard({
  product,
  hairGroupLabel,
  hairTypeName,
  categorySlug,
}: HairSampleCardProps) {
  const hasImage = Boolean(product.image_url && product.image_url.trim());
  const detailHref = `/collections/${categorySlug}/${product.slug}`;

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-silver/80 bg-white transition-colors hover:border-deep-blue">
      <Link
        href={detailHref}
        className="relative aspect-[4/3] w-full overflow-hidden bg-pearl"
      >
        {hasImage ? (
          <Image
            src={product.image_url!}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 320px"
            className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <PlaceholderHairImage label="Image Coming Soon" />
        )}
      </Link>

      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.14em] text-deep-blue uppercase">
            {hairGroupLabel} &bull; {hairTypeName}
          </p>
          <Link href={detailHref} className="mt-1.5 block">
            <h3 className="font-serif text-xl font-semibold text-ink transition-colors group-hover:text-deep-blue">
              {product.name}
            </h3>
          </Link>
          {product.description && (
            <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink/75">
              {product.description}
            </p>
          )}
        </div>

        <div className="mt-5 pt-2">
          <WhatsAppBookButton
            hairGroupLabel={hairGroupLabel}
            hairTypeName={hairTypeName}
            productName={product.name}
            categorySlug={categorySlug}
            productSlug={product.slug}
            label="Book Now"
            className="w-full py-2.5"
          />
        </div>
      </div>
    </article>
  );
}
