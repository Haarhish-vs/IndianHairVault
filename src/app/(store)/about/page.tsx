import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CircleCheck,
  Droplets,
  Factory,
  Feather,
  Globe,
  PackageCheck,
  Ruler,
  ShieldCheck,
  Sparkles,
  UserRound,
  Wind,
} from "lucide-react";
import { PageContainer } from "@/components/layout/page-container/page-container";
import { WhatsAppButton } from "@/components/shared/whatsapp-button/whatsapp-button";
import { getHomeCollections } from "@/features/catalog/services/category-service";
import styles from "./about.module.css";

export const metadata: Metadata = {
  title: "About Us | Raw Indian Temple Hair, Factory Direct",
  description:
    "Discover Indian Hair Vault's raw Indian temple hair, hair collections, quality promise, and wholesale options.",
};

const wholesaleMessage =
  "Hello Indian Hair Vault, I am interested in your wholesale hair collection. Please share your latest price list and order details.";

const delayClasses = [
  styles.delay1,
  styles.delay2,
  styles.delay3,
  styles.delay4,
  styles.delay5,
  styles.delay6,
];

const hairTypes = [
  {
    title: "Raw Temple Hair",
    label: "Our Signature",
    imageSlug: "double-drawn-straight",
    imageAlt: "Straight Indian hair texture",
    description:
      "The purest hair we sell. Collected directly from temples, single donor, cuticles aligned in one direction.",
    features: [
      "100% unprocessed, never chemically treated.",
      "Thick from root to tip, natural shine.",
      "Can be bleached to 613, dyed, and restyled.",
      "Best for premium wigs, luxury bundles and long-lasting hair.",
      "Available in Straight, Natural Wave and Curly.",
    ],
  },
  {
    title: "Virgin Hair",
    imageSlug: "double-drawn-wavy",
    imageAlt: "Natural Indian wavy hair texture",
    description:
      "Hair that has never been dyed, permed or bleached. Gently washed and steam-processed for texture only.",
    features: [
      "Soft, natural and tangle-free.",
      "Holds curls and straightens easily.",
      "Best for everyday wigs, bundles and first-time buyers.",
    ],
  },
  {
    title: "Single Drawn Hair",
    imageSlug: "single-drawn-wavy",
    imageAlt: "Single drawn Indian wavy hair texture",
    description:
      "Natural hair with mixed lengths, just as it grows. Thinner at the ends, fuller at the top.",
    features: [
      "Most natural look and lightweight.",
      "Affordable for daily use.",
      "Best for natural finish lovers and budget wholesale.",
    ],
  },
  {
    title: "Double Drawn Hair",
    label: "Bestseller for Wholesale",
    imageSlug: "double-drawn-curly",
    imageAlt: "Double drawn Indian curly hair texture",
    description:
      "Hand-sorted to remove shorter strands. Same thickness from top to bottom.",
    features: [
      "Full, bouncy and luxurious volume.",
      "Looks thick even in 26–30 inch lengths.",
      "Best for premium bundles, wigs and salon clients who want full ends.",
      "Available in Double Drawn and Super Double Drawn.",
    ],
  },
];

const qualityPromises = [
  { title: "Single Donor Hair", icon: UserRound },
  { title: "Natural Cuticle Alignment", icon: Wind },
  { title: "No Synthetic Mixing", icon: ShieldCheck },
  { title: "Premium Hair Processing", icon: Droplets },
];

const reasons = [
  {
    title: "Factory Direct",
    description: "No middleman, best wholesale price.",
    icon: Factory,
  },
  {
    title: "Single Donor",
    description: "One bundle = one donor, no mixing.",
    icon: UserRound,
  },
  {
    title: "Bleach to 613",
    description: "True raw quality test.",
    icon: Sparkles,
  },
  {
    title: "Worldwide Shipping",
    description:
      "USA, UK, Nigeria, Senegal, Angola and Ghana in 3–5 days via DHL / FedEx.",
    icon: Globe,
  },
  {
    title: "Custom Orders",
    description:
      "Length 10–40 inches, any texture, any density and private labeling available.",
    icon: Ruler,
  },
  {
    title: "Wholesale Focus",
    description:
      "Designed for salons, wig makers, distributors and bulk buyers.",
    icon: PackageCheck,
  },
];

function HairFlow() {
  return (
    <svg
      viewBox="0 0 360 520"
      fill="none"
      className="pointer-events-none absolute inset-y-0 right-0 h-full w-64 text-silver/10 sm:w-80"
      aria-hidden="true"
    >
      <path
        d="M385 10C165 78 342 185 142 246C-22 296 216 361 54 512"
        stroke="currentColor"
        strokeWidth="26"
        strokeLinecap="round"
      />
      <path
        d="M412 75C204 132 348 221 176 274C35 318 243 390 88 526"
        stroke="currentColor"
        strokeWidth="8"
        strokeLinecap="round"
      />
      <path
        d="M-30 3C143 75 -5 166 171 224C298 267 119 342 287 501"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default async function AboutPage() {
  const { singleDrawn, doubleDrawn } = await getHomeCollections();
  const categories = [...singleDrawn, ...doubleDrawn];
  const categoryBySlug = new Map(categories.map((category) => [category.slug, category]));

  return (
    <main className="overflow-hidden bg-pearl">
      <section className="relative isolate overflow-hidden bg-navy text-white">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_35%,rgba(18,54,93,0.65),transparent_52%)]"
        />
        <HairFlow />
        <PageContainer className="relative grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:py-20">
          <div className={`${styles.reveal} relative z-10 lg:col-span-6`}>
            <p className="text-xs font-semibold tracking-[0.24em] text-silver uppercase">
              Indian Hair Vault
            </p>
            <h1 className="mt-4 max-w-2xl font-serif text-4xl leading-[1.08] font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Our Hair Types – 100% Raw Indian Temple Hair, Factory Direct
            </h1>
            <p className="mt-6 max-w-2xl text-sm leading-7 text-silver sm:text-base sm:leading-8">
              We source directly from South Indian temples and process in our
              own factory in Chennai. No synthetic mix, no chemical coating, no
              fake virgin. Just pure, single-donor raw hair that bleaches to
              613, holds curls, and lasts 3+ years with proper care.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/collections"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-navy transition-colors hover:bg-pearl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver"
              >
                Shop Wholesale
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <WhatsAppButton
                label="Get Price List on WhatsApp"
                message={wholesaleMessage}
                variant="outline"
                className="min-h-12 px-6"
              />
            </div>
          </div>

          <div
            className={`${styles.reveal} ${styles.delay1} relative lg:col-span-6`}
          >
            <div className="relative mx-auto aspect-[4/5] max-h-[620px] overflow-hidden rounded-[2rem] border border-silver/35 bg-deep-blue shadow-2xl shadow-black/25">
              <Image
                src="/brand/hero-hair-model.png"
                alt="Indian hair model with long, natural-looking hair"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/55 via-transparent to-navy/10" />
              <div className="absolute right-4 bottom-4 left-4 rounded-xl border border-white/25 bg-navy/60 px-4 py-3 text-xs tracking-[0.18em] text-white uppercase backdrop-blur-sm sm:right-6 sm:bottom-6 sm:left-6">
                Indian Hair Vault
              </div>
            </div>
            <div
              aria-hidden="true"
              className="absolute -right-4 -bottom-5 -z-10 h-40 w-40 rounded-full border border-silver/30 sm:-right-8 sm:-bottom-8 sm:h-56 sm:w-56"
            />
          </div>
        </PageContainer>
      </section>

      <section
        id="hair-types"
        aria-labelledby="hair-types-heading"
        className="py-16 sm:py-20 lg:py-24"
      >
        <PageContainer>
          <div
            className={`${styles.reveal} mx-auto mb-10 max-w-2xl text-center sm:mb-14`}
          >
            <p className="text-xs font-semibold tracking-[0.22em] text-deep-blue uppercase">
              The Collections
            </p>
            <h2
              id="hair-types-heading"
              className="mt-3 font-serif text-3xl font-semibold tracking-tight text-ink sm:text-4xl"
            >
              Discover Our Hair Collections
            </h2>
            <div className="mx-auto mt-5 h-px w-20 bg-silver" />
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
            {hairTypes.map((hairType, index) => {
              const imageUrl =
                categoryBySlug.get(hairType.imageSlug)?.image_url ||
                "/brand/hero-hair-model.png";

              return (
                <article
                  key={hairType.title}
                  className={`${styles.reveal} ${delayClasses[index]} group overflow-hidden rounded-2xl border border-silver/80 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-deep-blue/40 hover:shadow-xl hover:shadow-navy/5`}
                >
                  <div className="relative aspect-[16/8] overflow-hidden bg-navy">
                    <Image
                      src={imageUrl}
                      alt={hairType.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy/55 via-transparent to-transparent" />
                    {hairType.label && (
                      <span className="absolute top-4 left-4 rounded-full border border-white/35 bg-navy/75 px-3 py-1.5 text-[10px] font-semibold tracking-[0.16em] text-white uppercase backdrop-blur-sm">
                        {hairType.label}
                      </span>
                    )}
                  </div>

                  <div className="p-5 sm:p-7">
                    <h3 className="font-serif text-2xl font-semibold text-ink sm:text-3xl">
                      {hairType.title}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-ink/75">
                      {hairType.description}
                    </p>
                    <div className="my-5 h-px bg-silver/70" />
                    <ul className="space-y-3">
                      {hairType.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2.5 text-sm leading-6 text-ink/80"
                        >
                          <CircleCheck
                            className="mt-1 h-4 w-4 shrink-0 text-deep-blue"
                            aria-hidden="true"
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        </PageContainer>
      </section>

      <section
        aria-labelledby="quality-heading"
        className="border-y border-silver/70 bg-white py-16 sm:py-20"
      >
        <PageContainer>
          <div className={`${styles.reveal} mx-auto max-w-3xl text-center`}>
            <p className="text-xs font-semibold tracking-[0.22em] text-deep-blue uppercase">
              Our Quality Promise
            </p>
            <h2
              id="quality-heading"
              className="mt-3 font-serif text-3xl font-semibold tracking-tight text-ink sm:text-4xl"
            >
              Pure Quality. Natural Beauty. Lasting Confidence.
            </h2>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {qualityPromises.map((promise, index) => {
              const Icon = promise.icon;
              return (
                <div
                  key={promise.title}
                  className={`${styles.reveal} ${delayClasses[index]} flex min-h-36 flex-col items-center justify-center rounded-xl border border-silver/70 bg-pearl px-4 py-6 text-center transition-colors hover:border-deep-blue/50 hover:bg-white`}
                >
                  <span className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full border border-silver bg-white text-deep-blue">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-serif text-xl font-semibold text-ink">
                    {promise.title}
                  </h3>
                </div>
              );
            })}
          </div>
        </PageContainer>
      </section>

      <section
        aria-labelledby="why-heading"
        className="relative isolate overflow-hidden bg-navy py-16 text-white sm:py-20"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_15%_50%,rgba(18,54,93,0.7),transparent_55%)]"
        />
        <PageContainer className="relative">
          <div className={`${styles.reveal} mx-auto max-w-3xl text-center`}>
            <p className="text-xs font-semibold tracking-[0.22em] text-silver uppercase">
              Made for Hair Professionals
            </p>
            <h2
              id="why-heading"
              className="mt-3 font-serif text-3xl font-semibold tracking-tight text-white sm:text-4xl"
            >
              Why Choose Indian Hair Vault?
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {reasons.map((reason, index) => {
              const Icon = reason.icon;
              return (
                <article
                  key={reason.title}
                  className={`${styles.reveal} ${delayClasses[index]} rounded-xl border border-silver/25 bg-white/[0.04] p-5 transition-colors hover:border-silver/60 hover:bg-white/[0.08] sm:p-6`}
                >
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-silver/35 bg-deep-blue/70 text-silver">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="font-serif text-xl font-semibold text-white">
                      {reason.title}
                    </h3>
                  </div>
                  <p className="mt-4 text-sm leading-6 text-silver">
                    {reason.description}
                  </p>
                </article>
              );
            })}
          </div>
        </PageContainer>
      </section>

      <section
        id="wholesale-enquiry"
        aria-labelledby="wholesale-heading"
        className="py-16 sm:py-20"
      >
        <PageContainer>
          <div
            className={`${styles.reveal} relative isolate overflow-hidden rounded-3xl border border-silver bg-white px-6 py-10 shadow-sm sm:px-10 sm:py-14 lg:px-16`}
          >
            <div
              aria-hidden="true"
              className="absolute -top-20 -right-12 -z-10 h-64 w-64 rounded-full border-[24px] border-pearl"
            />
            <div
              aria-hidden="true"
              className="absolute -right-6 -bottom-24 -z-10 h-56 w-56 rounded-full border border-silver/60"
            />
            <div className="mx-auto max-w-3xl text-center">
              <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full border border-silver bg-pearl text-deep-blue">
                <Feather className="h-5 w-5" aria-hidden="true" />
              </span>
              <p className="mt-5 text-xs font-semibold tracking-[0.22em] text-deep-blue uppercase">
                Wholesale Enquiries
              </p>
              <h2
                id="wholesale-heading"
                className="mt-3 font-serif text-3xl font-semibold tracking-tight text-ink sm:text-4xl"
              >
                Build Your Hair Business With Indian Hair Vault
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-ink/75 sm:text-base">
                Wholesale buyers, connect with us for our latest price list and
                custom order options.
              </p>
              <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-silver bg-pearl px-4 py-2 text-sm font-semibold text-navy">
                <Sparkles className="h-4 w-4 text-deep-blue" aria-hidden="true" />
                Minimum order starts from 1kg.
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <WhatsAppButton
                  label="Get Wholesale Price List on WhatsApp"
                  message={wholesaleMessage}
                  variant="silver"
                  className="min-h-12 border-navy bg-navy px-6 text-white hover:bg-deep-blue hover:text-white"
                />
                <Link
                  href="/collections"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-silver px-6 py-3 text-sm font-semibold text-navy transition-colors hover:border-navy hover:bg-pearl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep-blue"
                >
                  Explore Collections
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </PageContainer>
      </section>

    </main>
  );
}
