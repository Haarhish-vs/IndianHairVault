import { cache } from "react";
import { createClient } from "@/lib/supabase/server";
import type { Category } from "@/types/category";

const SINGLE_DRAWN_ORDER = [
  "single-drawn-straight",
  "single-drawn-wavy",
  "single-drawn-curly",
];

const DOUBLE_DRAWN_ORDER = [
  "double-drawn-straight",
  "double-drawn-wavy",
  "double-drawn-curly",
  "double-drawn-bouncy",
  "double-drawn-deep-curly",
  "double-drawn-bulk",
];

function sortBySlugOrder(items: Category[], order: string[]): Category[] {
  return [...items].sort((a, b) => {
    const indexA = order.indexOf(a.slug);
    const indexB = order.indexOf(b.slug);
    const rankA = indexA === -1 ? Number.MAX_SAFE_INTEGER : indexA;
    const rankB = indexB === -1 ? Number.MAX_SAFE_INTEGER : indexB;
    if (rankA !== rankB) return rankA - rankB;
    return a.name.localeCompare(b.name);
  });
}

export interface CategorizedCollections {
  singleDrawn: Category[];
  doubleDrawn: Category[];
  error: string | null;
}

export const getHomeCollections = cache(
  async function getHomeCollections(): Promise<CategorizedCollections> {
    try {
      const supabase = await createClient();
      const { data, error } = await supabase
        .from("categories")
        .select("id, name, slug, description, image_url, hair_group, created_at");

      if (error) {
        return {
          singleDrawn: [],
          doubleDrawn: [],
          error: "Unable to load hair collections at the moment.",
        };
      }

      const categories = (data ?? []) as Category[];
      const singleDrawn = sortBySlugOrder(
        categories.filter((category) => category.hair_group === "single_drawn"),
        SINGLE_DRAWN_ORDER
      );
      const doubleDrawn = sortBySlugOrder(
        categories.filter((category) => category.hair_group === "double_drawn"),
        DOUBLE_DRAWN_ORDER
      );

      return {
        singleDrawn,
        doubleDrawn,
        error: null,
      };
    } catch {
      return {
        singleDrawn: [],
        doubleDrawn: [],
        error: "Unable to connect to the collections service.",
      };
    }
  }
);
