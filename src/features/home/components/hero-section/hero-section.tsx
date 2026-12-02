import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageContainer } from "@/components/layout/page-container/page-container";
import { Logo } from "@/components/shared/logo/logo";
import { WhatsAppButton } from "@/components/shared/whatsapp-button/whatsapp-button";

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-navy text-white"
    >
      {/* Subtle satin-inspired navy & deep-blue decorative backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-deep-blue/45 blur-3xl" />
        <div className="absolute -bottom-32 left-1/4 h-80 w-[34rem] -rotate-12 rounded-full bg-deep-blue/35 blur-3xl" />
        <svg
          viewBox="0 0 1440 420"
          fill="none"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full opacity-25"
        >
          <path
            d="M-80 340C220 260 440 420 760 300C1080 180 1260 270 1520 140"
            stroke="#C5CAD2"
            strokeWidth="1"
            strokeOpacity="0.35"
          />
          <path
            d="M-40 390C280 310 520 430 840 320C1140 215 1300 310 1520 210"
            stroke="#12365D"
            strokeWidth="48"
            strokeOpacity="0.45"
          />
        </svg>
      </div>

      <PageContainer className="relative z-10 py-10 sm:py-12 lg:py-0">
        <div className="grid grid-cols-1 items-center gap-8 lg:min-h-[430px] lg:grid-cols-12 lg:gap-6">
          {/* Left Content */}
          <div className="lg:col-span-6 lg:py-14">
            <div className="mb-3 flex items-center gap-3 text-xs font-medium tracking-[0.24em] text-silver uppercase">
              <span className="h-px w-8 bg-silver/60" aria-hidden="true" />
              <span>Indian Hair Vault</span>
              <span className="h-px w-8 bg-silver/60" aria-hidden="true" />
            </div>

            <h1
              id="hero-heading"
              className="font-serif text-4xl leading-[1.1] font-semibold tracking-tight text-white sm:text-5xl lg:text-[3.35rem]"
            >
              Premium
              <span className="block">Raw Hair Collection</span>
            </h1>

            <p className="mt-4 text-sm font-medium tracking-[0.14em] text-silver sm:text-base">
              Natural &nbsp;&bull;&nbsp; Unprocessed &nbsp;&bull;&nbsp; Premium
            </p>

            <p className="mt-3 max-w-lg text-sm leading-relaxed text-pearl/85 sm:text-base">
              A curated collection of high-quality Indian raw hairs for natural
              looks, long-lasting volume and versatility.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <Link
                href="#collections"
                className="inline-flex items-center gap-2 rounded-full border border-silver bg-pearl px-6 py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-white"
              >
                <span>Explore Collections</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <WhatsAppButton
                variant="outline"
                label="Chat on WhatsApp"
                className="px-6 py-2.5"
              />
            </div>
          </div>

          {/* Right Portrait & Official Circular Logo */}
          <div className="relative flex items-end justify-center lg:col-span-6 lg:h-[430px] lg:justify-between">
            <div className="relative h-[320px] w-full max-w-[340px] sm:h-[380px] sm:max-w-[380px] lg:h-full lg:max-w-[390px]">
              <Image
                src="/brand/hero-hair-model.png"
                alt="Woman from behind showcasing long glossy natural Indian raw hair"
                fill
                priority
                sizes="(max-width: 768px) 340px, 390px"
                className="object-cover object-top"
              />
            </div>

            <div className="hidden shrink-0 items-center justify-center self-center pr-2 md:flex lg:pr-4">
              <Logo size="hero" />
            </div>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
