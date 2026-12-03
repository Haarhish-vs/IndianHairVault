"use client";

import Link from "next/link";
import { ChevronDown, SlidersHorizontal } from "lucide-react";
import { useState } from "react";
import type { Category } from "@/types/category";
import { cn } from "@/lib/utils/cn";

interface HairTypeLinkProps {
  category: Category;
  isActive: boolean;
  onSelect?: () => void;
}

export function HairTypeLink({
  category,
  isActive,
  onSelect,
}: HairTypeLinkProps) {
  return (
    <Link
      href={`/collections/${category.slug}`}
      onClick={onSelect}
      aria-current={isActive ? "page" : undefined}
      className={cn(
        "flex items-center justify-between rounded-lg px-3 py-2 text-sm transition-colors",
        isActive
          ? "bg-navy font-semibold text-white"
          : "text-ink/80 hover:bg-pearl hover:text-navy"
      )}
    >
      <span>{category.name}</span>
      {isActive && (
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 rounded-full bg-silver"
        />
      )}
    </Link>
  );
}

interface HairGroupAccordionProps {
  title: string;
  categories: Category[];
  selectedSlug: string | null;
  defaultOpen?: boolean;
  onSelect?: () => void;
}

export function HairGroupAccordion({
  title,
  categories,
  selectedSlug,
  defaultOpen = true,
  onSelect,
}: HairGroupAccordionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="border-b border-silver/50 last:border-b-0">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between px-4 py-3.5 text-left transition-colors hover:bg-pearl/60"
      >
        <span className="text-xs font-bold tracking-[0.16em] text-navy uppercase">
          {title}
        </span>
        <ChevronDown
          className={cn(
            "h-4 w-4 text-deep-blue transition-transform",
            isOpen && "rotate-180"
          )}
          aria-hidden="true"
        />
      </button>

      {isOpen && (
        <div className="space-y-1 px-2.5 pb-3.5">
          {categories.length > 0 ? (
            categories.map((category) => (
              <HairTypeLink
                key={category.id}
                category={category}
                isActive={category.slug === selectedSlug}
                onSelect={onSelect}
              />
            ))
          ) : (
            <p className="px-3 py-2 text-xs text-ink/55">
              No categories available
            </p>
          )}
        </div>
      )}
    </div>
  );
}

interface CollectionSidebarProps {
  singleDrawn: Category[];
  doubleDrawn: Category[];
  selectedCategory: Category | null;
}

export function CollectionSidebar({
  singleDrawn,
  doubleDrawn,
  selectedCategory,
}: CollectionSidebarProps) {
  const [mobileExpanded, setMobileExpanded] = useState(false);

  return (
    <aside aria-label="Hair Collection Categories" className="w-full">
      {/* Mobile collapsible toggle */}
      <div className="mb-3 lg:hidden">
        <button
          type="button"
          onClick={() => setMobileExpanded((prev) => !prev)}
          aria-expanded={mobileExpanded}
          className="flex w-full items-center justify-between rounded-xl border border-silver bg-white px-4 py-3 text-sm font-semibold text-navy"
        >
          <span className="inline-flex items-center gap-2">
            <SlidersHorizontal className="h-4 w-4 text-deep-blue" />
            <span>
              {selectedCategory
                ? `Category: ${selectedCategory.name}`
                : "Browse Categories"}
            </span>
          </span>
          <ChevronDown
            className={cn(
              "h-4 w-4 text-deep-blue transition-transform",
              mobileExpanded && "rotate-180"
            )}
          />
        </button>
      </div>

      {/* Sidebar panel */}
      <div
        className={cn(
          "overflow-hidden rounded-2xl border border-silver bg-white",
          mobileExpanded ? "block" : "hidden lg:block"
        )}
      >
        <div className="border-b border-silver/60 bg-navy px-4 py-3.5 text-white">
          <h2 className="font-serif text-lg font-semibold tracking-wide">
            Hair Categories
          </h2>
        </div>

        <HairGroupAccordion
          title="Single Drawn Hair"
          categories={singleDrawn}
          selectedSlug={selectedCategory?.slug ?? null}
          defaultOpen
          onSelect={() => setMobileExpanded(false)}
        />

        <HairGroupAccordion
          title="Double Drawn Hair"
          categories={doubleDrawn}
          selectedSlug={selectedCategory?.slug ?? null}
          defaultOpen
          onSelect={() => setMobileExpanded(false)}
        />
      </div>
    </aside>
  );
}
