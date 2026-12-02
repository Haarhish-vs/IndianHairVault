import { Gem, Leaf, ShieldCheck, Waves } from "lucide-react";
import { PageContainer } from "@/components/layout/page-container/page-container";

const benefits = [
  {
    icon: Leaf,
    title: "100% Natural",
    description: "Pure and unprocessed hair",
  },
  {
    icon: Gem,
    title: "Premium Quality",
    description: "Soft, strong and long-lasting",
  },
  {
    icon: Waves,
    title: "Versatile Styling",
    description: "Multiple styling possibilities",
  },
  {
    icon: ShieldCheck,
    title: "Trusted Choice",
    description: "A premium hair collection experience",
  },
] as const;

export function BrandBenefits() {
  return (
    <section
      aria-label="Brand benefits"
      className="border-b border-silver/60 bg-white py-5"
    >
      <PageContainer>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-silver/70">
          {benefits.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex items-center gap-3.5 lg:justify-center lg:px-5"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-silver/60 bg-pearl text-deep-blue">
                  <Icon className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-sm font-semibold text-ink">
                    {item.title}
                  </h2>
                  <p className="text-xs text-ink/70">{item.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </PageContainer>
    </section>
  );
}
