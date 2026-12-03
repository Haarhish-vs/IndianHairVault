import { cache } from "react";
import { createClient } from "@/lib/supabase/server";
import {
  parsePageNumber,
  PRODUCTS_PER_PAGE,
} from "@/lib/utils/pagination";
import type { Category } from "@/types/category";
import type { Product } from "@/types/product";

export interface ProductsResult {
  products: Product[];
  totalCount: number;
  page: number;
  pageSize: number;
  totalPages: number;
  error: string | null;
}

export async function getProductsByCategoryId(
  categoryId: string,
  requestedPage = 1
): Promise<ProductsResult> {
  const page = parsePageNumber(String(requestedPage));
  const from = (page - 1) * PRODUCTS_PER_PAGE;

  try {
    const supabase = await createClient();
    const { data, error, count } = await supabase
      .from("products")
      .select(
        "id, category_id, name, slug, description, image_url, is_published, created_at",
        { count: "exact" }
      )
      .eq("category_id", categoryId)
      .eq("is_published", true)
      .order("created_at", { ascending: false })
      .order("id", { ascending: false })
      .range(from, from + PRODUCTS_PER_PAGE - 1);

    if (error) {
      const { count: fallbackCount, error: countError } = await supabase
        .from("products")
        .select("id", { count: "exact", head: true })
        .eq("category_id", categoryId)
        .eq("is_published", true);
      const totalCount = countError ? 0 : (fallbackCount ?? 0);
      const totalPages = Math.max(
        1,
        Math.ceil(totalCount / PRODUCTS_PER_PAGE)
      );

      if (!countError && page > totalPages) {
        return {
          products: [],
          totalCount,
          page,
          pageSize: PRODUCTS_PER_PAGE,
          totalPages,
          error: null,
        };
      }

      return {
        products: [],
        totalCount,
        page,
        pageSize: PRODUCTS_PER_PAGE,
        totalPages,
        error: "Unable to load products for this collection at the moment.",
      };
    }

    const totalCount = count ?? 0;
    return {
      products: (data ?? []) as Product[],
      totalCount,
      page,
      pageSize: PRODUCTS_PER_PAGE,
      totalPages: Math.max(1, Math.ceil(totalCount / PRODUCTS_PER_PAGE)),
      error: null,
    };
  } catch {
    return {
      products: [],
      totalCount: 0,
      page,
      pageSize: PRODUCTS_PER_PAGE,
      totalPages: 1,
      error: "Unable to connect to the products service.",
    };
  }
}

export interface ProductDetailResult {
  category: Category | null;
  product: Product | null;
  error: string | null;
}

export const getPublishedProductBySlugs = cache(
  async function getPublishedProductBySlugs(
    categorySlug: string,
    productSlug: string
  ): Promise<ProductDetailResult> {
    try {
      const supabase = await createClient();
      const { data: category, error: catError } = await supabase
        .from("categories")
        .select("id, name, slug, description, image_url, hair_group, created_at")
        .eq("slug", categorySlug)
        .maybeSingle();

      if (catError) {
        return { category: null, product: null, error: catError.message };
      }

      if (!category) {
        return { category: null, product: null, error: null };
      }

      const primaryProdRes = await supabase
        .from("products")
        .select(
          "id, category_id, name, slug, description, image_url, is_published, created_at"
        )
        .eq("slug", productSlug)
        .eq("category_id", category.id)
        .eq("is_published", true)
        .maybeSingle();

      const product = (primaryProdRes.data as Product | null) ?? null;
      if (primaryProdRes.error) {
        return {
          category: category as Category,
          product: null,
          error: primaryProdRes.error.message,
        };
      }

      return {
        category: category as Category,
        product,
        error: null,
      };
    } catch {
      return {
        category: null,
        product: null,
        error: "Unable to load hair sample details.",
      };
    }
  }
);
