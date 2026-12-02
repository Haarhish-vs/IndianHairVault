import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageContainer } from "@/components/layout/page-container/page-container";

export function BrandIntroduction() {
  return (
    <section
      aria-labelledby="about-heading"
      className="border-t border-silver/60 bg-white py-10 sm:py-12"
    >
      <PageContainer>
        <div className="relative overflow-hidden rounded-2xl border border-silver/80 bg-pearl px-6 py-10 sm:px-10 lg:px-14">
          {/* Tasteful hair-inspired decorative wave accents */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 hidden w-48 opacity-35 md:block"
          >
            <svg viewBox="0 0 200 220" fill="none" className="h-full w-full">
              <path
                d="M-20 20C40 60 110 40 160 100C200 148 110 190 20 220"
                stroke="#12365D"
                strokeWidth="22"
                strokeOpacity="0.18"
              />
              <path
                d="M-30 50C35 88 95 72 145 130C180 170 95 205 10 225"
                stroke="#071A33"
                strokeWidth="12"
                strokeOpacity="0.16"
              />
            </svg>
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 hidden w-56 opacity-60 md:block"
          >
            <svg viewBox="0 0 220 220" fill="none" className="h-full w-full">
              <path
                d="M240 180C170 155 120 175 65 130C20 92 95 40 200 10"
                stroke="#C5CAD2"
                strokeWidth="16"
                strokeOpacity="0.45"
              />
              <path
                d="M240 205C165 180 105 200 45 155"
                stroke="#C5CAD2"
                strokeWidth="6"
                strokeOpacity="0.5"
              />
            </svg>
          </div>

          <div className="relative z-10 mx-auto max-w-2xl text-center md:text-left">
            <p className="text-xs font-semibold tracking-[0.22em] text-deep-blue uppercase">
              About Indian Hair Vault
            </p>
            <h2
              id="about-heading"
              className="mt-2 font-serif text-3xl font-bold tracking-tight text-ink sm:text-4xl"
            >
              More Than Hair, It&apos;s Nature&apos;s Beauty
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink/80 sm:text-base">
              Indian Hair Vault presents a curated range of natural Indian raw
              hair textures, selected for softness, natural movement, and
              lasting versatility.
            </p>
            <div className="mt-6">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-full bg-navy px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-deep-blue"
              >
                <span>Know More</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
