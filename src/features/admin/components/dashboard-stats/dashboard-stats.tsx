import { FolderTree, Layers, Package, Sparkles } from "lucide-react";
import type { DashboardMetrics } from "@/features/admin/services/admin-data-service";

export function DashboardStats({ metrics }: { metrics: DashboardMetrics }) {
  const cards = [
    {
      label: "Total Categories",
      value: metrics.totalCategories,
      icon: FolderTree,
    },
    {
      label: "Total Hair Samples",
      value: metrics.totalSamples,
      icon: Package,
    },
    {
      label: "Single Drawn Samples",
      value: metrics.singleDrawnSamples,
      icon: Layers,
    },
    {
      label: "Double Drawn Samples",
      value: metrics.doubleDrawnSamples,
      icon: Sparkles,
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.label}
            className="rounded-2xl border border-silver/80 bg-white p-5"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold tracking-wide text-ink/65 uppercase">
                {card.label}
              </span>
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-silver/60 bg-pearl text-deep-blue">
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
            <p className="mt-3 font-serif text-3xl font-bold text-navy">
              {card.value}
            </p>
          </div>
        );
      })}
    </div>
  );
}
