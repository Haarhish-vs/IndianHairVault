import { getHomeCollections } from "@/features/catalog/services/category-service";
import { BrandIntroduction } from "@/features/home/components/brand-introduction/brand-introduction";
import { FeaturedCollections } from "@/features/home/components/featured-collections/featured-collections";
import { BrandBenefits } from "@/features/home/components/hero-section/brand-benefits";
import { HeroSection } from "@/features/home/components/hero-section/hero-section";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const { singleDrawn, doubleDrawn, error } = await getHomeCollections();

  return (
    <main>
      <HeroSection />
      <BrandBenefits />
      <FeaturedCollections
        singleDrawn={singleDrawn}
        doubleDrawn={doubleDrawn}
        error={error}
      />
      <BrandIntroduction />
    </main>
  );
}
