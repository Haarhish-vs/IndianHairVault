import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Category } from "@/types/category";
import { cn } from "@/lib/utils/cn";

interface CategoryCardProps {
  category: Category;
  aspectClass?: string;
}

function formatCardLabel(name: string, slug: string): string {
  if (slug.endsWith("bulk") || name.toLowerCase().includes("bulk")) {
    return "Bulk Hair";
  }
  return name.replace(/\s+hair$/i, "").trim();
}

function TexturePlaceholder({ slug }: { slug: string }) {
  const isCurly = slug.includes("curly");
  const isWavy = slug.includes("wavy") || slug.includes("bouncy");

  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-navy via-deep-blue to-navy/95 p-4 text-center">
      <svg
        viewBox="0 0 120 120"
        fill="none"
        className="h-20 w-20 opacity-45"
        aria-hidden="true"
      >
        {isCurly ? (
          <>
            <path
              d="M30 15C45 25 15 40 35 55C50 65 20 80 35 95C42 102 35 110 30 112"
              stroke="#C5CAD2"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <path
              d="M60 12C75 22 45 37 65 52C80 62 50 77 65 92C72 99 65 108 60 112"
              stroke="#F5F6F8"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <path
              d="M90 15C105 25 75 40 95 55C110 65 80 80 95 95C102 102 95 110 90 112"
              stroke="#C5CAD2"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </>
        ) : isWavy ? (
          <>
            <path
              d="M32 10C44 30 20 50 32 70C44 90 22 105 32 115"
              stroke="#C5CAD2"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <path
              d="M60 10C72 30 48 50 60 70C72 90 50 105 60 115"
              stroke="#F5F6F8"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <path
              d="M88 10C100 30 76 50 88 70C100 90 78 105 88 115"
              stroke="#C5CAD2"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </>
        ) : (
          <>
            <path d="M36 10V114" stroke="#C5CAD2" strokeWidth="1.5" />
            <path d="M52 10V114" stroke="#F5F6F8" strokeWidth="1.7" />
            <path d="M68 10V114" stroke="#F5F6F8" strokeWidth="1.7" />
            <path d="M84 10V114" stroke="#C5CAD2" strokeWidth="1.5" />
          </>
        )}
      </svg>
      <span className="mt-2 rounded-full border border-silver/35 bg-navy/60 px-2.5 py-0.5 text-[10px] font-medium tracking-wider text-silver uppercase">
        Preview Coming Soon
      </span>
    </div>
  );
}

export function CategoryCard({
  category,
  aspectClass = "aspect-[4/5]",
}: CategoryCardProps) {
  const displayLabel = formatCardLabel(category.name, category.slug);

  return (
    <Link
      href={`/collections/${category.slug}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-silver/80 bg-white transition-colors hover:border-deep-blue"
    >
      <div className={cn("relative w-full overflow-hidden bg-pearl", aspectClass)}>
        {category.image_url ? (
          <Image
            src={category.image_url}
            alt={category.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 220px"
            className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <TexturePlaceholder slug={category.slug} />
        )}
      </div>

      <div className="flex items-center justify-between border-t border-silver/50 bg-white px-3.5 py-2.5">
        <span className="text-sm font-semibold text-ink">{displayLabel}</span>
        <span
          aria-hidden="true"
          className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-silver text-navy transition-colors group-hover:border-navy group-hover:bg-navy group-hover:text-white"
        >
          <ArrowRight className="h-3.5 w-3.5" />
        </span>
      </div>
    </Link>
  );
}
