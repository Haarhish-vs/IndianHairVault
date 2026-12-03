import { createAdminClient } from "@/lib/supabase/admin";
import {
  parsePageNumber,
  PRODUCTS_PER_PAGE,
} from "@/lib/utils/pagination";
import type { Category } from "@/types/category";
import type { Product } from "@/types/product";

export interface AdminCategoryRow extends Category {
  image_public_id?: string | null;
  productCount: number;
}

export type AdminCategoryOption = Pick<
  Category,
  "id" | "name" | "hair_group"
>;

export interface AdminProductRow extends Product {
  image_public_id?: string | null;
  category_name?: string;
  category_slug?: string;
  hair_group?: "single_drawn" | "double_drawn";
}

export interface AdminProductListRow {
  id: string;
  category_id: string;
  name: string;
  image_url: string | null;
  is_published?: boolean;
  created_at: string;
  category_name?: string;
  category_slug?: string;
  hair_group?: "single_drawn" | "double_drawn";
}

export interface RecentAdminSample {
  id: string;
  category_id: string;
  name: string;
  created_at: string;
  category_name?: string;
  hair_group?: "single_drawn" | "double_drawn";
}

export interface DashboardMetrics {
  totalCategories: number;
  totalSamples: number;
  singleDrawnSamples: number;
  doubleDrawnSamples: number;
  recentSamples: RecentAdminSample[];
  error: string | null;
}

const CATEGORY_SELECT =
  "id, name, slug, description, image_url, image_public_id, hair_group, created_at";

const PRODUCT_SELECT =
  "id, category_id, name, slug, description, image_url, image_public_id, is_published, created_at";

const ADMIN_LIST_SELECT =
  "id, category_id, name, image_url, is_published, created_at";

export async function getAdminCategories(): Promise<{
  categories: AdminCategoryRow[];
  error: string | null;
}> {
  try {
    const supabase = createAdminClient();
    const { data: categories, error: catError } = await supabase
      .from("categories")
      .select(CATEGORY_SELECT)
      .order("hair_group", { ascending: true })
      .order("created_at", { ascending: true });

    if (catError) {
      return { categories: [], error: catError.message };
    }

    const categoryRows = (categories ?? []) as AdminCategoryRow[];
    const countResults = await Promise.all(
      categoryRows.map((category) =>
        supabase
          .from("products")
          .select("id", { count: "exact", head: true })
          .eq("category_id", category.id)
      )
    );

    const countError = countResults.find((result) => result.error)?.error;
    if (countError) {
      return { categories: [], error: countError.message };
    }

    const rows: AdminCategoryRow[] = categoryRows.map((cat, index) => ({
      ...cat,
      productCount: countResults[index].count ?? 0,
    }));

    return { categories: rows, error: null };
  } catch (err) {
    return {
      categories: [],
      error:
        err instanceof Error ? err.message : "Failed to load categories.",
    };
  }
}

export async function getAdminCategoryOptions(): Promise<{
  categories: AdminCategoryOption[];
  error: string | null;
}> {
  try {
    const supabase = createAdminClient();
    const { data, error } = await supabase
      .from("categories")
      .select("id, name, hair_group")
      .order("hair_group", { ascending: true })
      .order("name", { ascending: true });

    if (error) {
      return { categories: [], error: error.message };
    }

    return {
      categories: (data ?? []) as AdminCategoryOption[],
      error: null,
    };
  } catch (err) {
    return {
      categories: [],
      error:
        err instanceof Error ? err.message : "Failed to load categories.",
    };
  }
}

export async function getAdminCategoryById(id: string): Promise<{
  category: AdminCategoryRow | null;
  error: string | null;
}> {
  try {
    const supabase = createAdminClient();
    const { data, error } = await supabase
      .from("categories")
      .select(CATEGORY_SELECT)
      .eq("id", id)
      .maybeSingle();

    if (error) {
      return { category: null, error: error.message };
    }

    if (!data) {
      return { category: null, error: null };
    }

    return { category: data as AdminCategoryRow, error: null };
  } catch (err) {
    return {
      category: null,
      error: err instanceof Error ? err.message : "Failed to load category.",
    };
  }
}

export interface AdminProductsPage {
  products: AdminProductListRow[];
  categories: AdminCategoryRow[];
  totalCount: number;
  page: number;
  pageSize: number;
  totalPages: number;
  search: string;
  hairGroup: "all" | "single_drawn" | "double_drawn";
  categoryId: string;
  error: string | null;
}

export async function getAdminProductsPage(options: {
  page?: number;
  search?: string;
  hairGroup?: string;
  categoryId?: string;
}): Promise<AdminProductsPage> {
  const page = parsePageNumber(String(options.page ?? 1));
  const from = (page - 1) * PRODUCTS_PER_PAGE;
  const search = (options.search ?? "").trim().slice(0, 100);
  const searchTerm = search.replace(/[%,_()\\'""]/g, " ").trim();
  const hairGroup =
    options.hairGroup === "single_drawn" ||
    options.hairGroup === "double_drawn"
      ? options.hairGroup
      : "all";

  const emptyResult = (
    categories: AdminCategoryRow[],
    categoryId: string,
    error: string | null = null
  ): AdminProductsPage => ({
    products: [],
    categories,
    totalCount: 0,
    page,
    pageSize: PRODUCTS_PER_PAGE,
    totalPages: 1,
    search,
    hairGroup,
    categoryId,
    error,
  });

  try {
    const supabase = createAdminClient();
    const { data: categoryData, error: catError } = await supabase
      .from("categories")
      .select(CATEGORY_SELECT)
      .order("hair_group", { ascending: true })
      .order("name", { ascending: true });

    if (catError) {
      return emptyResult([], "all", catError.message);
    }

    const categories = (categoryData ?? []) as AdminCategoryRow[];
    const selectedCategory = categories.find(
      (category) => category.id === options.categoryId
    );
    const categoryId =
      selectedCategory &&
      (hairGroup === "all" || selectedCategory.hair_group === hairGroup)
        ? selectedCategory.id
        : "all";
    const categoryMap = new Map(
      categories.map((category) => [category.id, category])
    );
    const groupCategoryIds =
      hairGroup === "all"
        ? []
        : categories
            .filter((category) => category.hair_group === hairGroup)
            .map((category) => category.id);
    const categoryMatches = categories
      .filter((category) =>
        category.name.toLowerCase().includes(searchTerm.toLowerCase())
      )
      .map((category) => category.id);
    const searchFilters = searchTerm
      ? [
          `name.ilike.%${searchTerm}%`,
          `description.ilike.%${searchTerm}%`,
          ...(categoryMatches.length > 0
            ? [`category_id.in.(${categoryMatches.join(",")})`]
            : []),
        ]
      : [];

    if (
      categoryId === "all" &&
      hairGroup !== "all" &&
      groupCategoryIds.length === 0
    ) {
      return emptyResult(categories, categoryId);
    }

    let query = supabase
      .from("products")
      .select(ADMIN_LIST_SELECT, { count: "exact" })
      .order("created_at", { ascending: false })
      .order("id", { ascending: false })
      .range(from, from + PRODUCTS_PER_PAGE - 1);

    if (categoryId !== "all") {
      query = query.eq("category_id", categoryId);
    } else if (hairGroup !== "all") {
      query = query.in("category_id", groupCategoryIds);
    }

    if (searchFilters.length > 0) {
      query = query.or(searchFilters.join(","));
    }

    const { data, error, count } = await query;
    if (error) {
      let countQuery = supabase
        .from("products")
        .select("id", { count: "exact", head: true });
      if (categoryId !== "all") {
        countQuery = countQuery.eq("category_id", categoryId);
      } else if (hairGroup !== "all") {
        countQuery = countQuery.in("category_id", groupCategoryIds);
      }
      if (searchFilters.length > 0) {
        countQuery = countQuery.or(searchFilters.join(","));
      }

      const { count: fallbackCount, error: countError } = await countQuery;
      const totalCount = countError ? 0 : (fallbackCount ?? 0);
      const totalPages = Math.max(
        1,
        Math.ceil(totalCount / PRODUCTS_PER_PAGE)
      );
      if (!countError && page > totalPages) {
        return {
          products: [],
          categories,
          totalCount,
          page,
          pageSize: PRODUCTS_PER_PAGE,
          totalPages,
          search,
          hairGroup,
          categoryId,
          error: null,
        };
      }

      return emptyResult(categories, categoryId, error.message);
    }

    const rows: AdminProductListRow[] = (
      (data ?? []) as AdminProductListRow[]
    ).map((product) => {
        const category = categoryMap.get(product.category_id);
        return {
          ...product,
          category_name: category?.name ?? "Uncategorized",
          category_slug: category?.slug,
          hair_group: category?.hair_group,
        };
      }
    );
    const totalCount = count ?? 0;

    return {
      products: rows,
      categories,
      totalCount,
      page,
      pageSize: PRODUCTS_PER_PAGE,
      totalPages: Math.max(1, Math.ceil(totalCount / PRODUCTS_PER_PAGE)),
      search,
      hairGroup,
      categoryId,
      error: null,
    };
  } catch (err) {
    return emptyResult(
      [],
      "all",
      err instanceof Error ? err.message : "Failed to load hair samples."
    );
  }
}

export async function getAdminProductById(id: string): Promise<{
  product: AdminProductRow | null;
  categories: AdminCategoryRow[];
  error: string | null;
}> {
  try {
    const supabase = createAdminClient();
    const [{ data: categories, error: catError }, { data: product, error: prodError }] =
      await Promise.all([
        supabase
          .from("categories")
          .select(CATEGORY_SELECT)
          .order("hair_group", { ascending: true })
          .order("name", { ascending: true }),
        supabase
          .from("products")
          .select(PRODUCT_SELECT)
          .eq("id", id)
          .maybeSingle(),
      ]);

    if (catError) {
      return { product: null, categories: [], error: catError.message };
    }
    if (prodError) {
      return { product: null, categories: [], error: prodError.message };
    }

    return {
      product: (product as AdminProductRow | null) ?? null,
      categories: (categories ?? []) as AdminCategoryRow[],
      error: null,
    };
  } catch (err) {
    return {
      product: null,
      categories: [],
      error: err instanceof Error ? err.message : "Failed to load hair sample.",
    };
  }
}

export async function getDashboardMetrics(): Promise<DashboardMetrics> {
  const failedMetrics = (error: string): DashboardMetrics => ({
    totalCategories: 0,
    totalSamples: 0,
    singleDrawnSamples: 0,
    doubleDrawnSamples: 0,
    recentSamples: [],
    error,
  });

  try {
    const supabase = createAdminClient();
    const { data: categoryData, error: categoryError } = await supabase
      .from("categories")
      .select("id, name, hair_group");

    if (categoryError) {
      return failedMetrics(categoryError.message);
    }

    const categories = categoryData ?? [];
    const singleCategoryIds = categories
      .filter((category) => category.hair_group === "single_drawn")
      .map((category) => category.id);
    const doubleCategoryIds = categories
      .filter((category) => category.hair_group === "double_drawn")
      .map((category) => category.id);
    const countForCategories = (categoryIds: string[]) =>
      categoryIds.length === 0
        ? Promise.resolve({ count: 0, error: null })
        : supabase
            .from("products")
            .select("id", { count: "exact", head: true })
            .in("category_id", categoryIds);

    const [totalResult, singleResult, doubleResult, recentResult] =
      await Promise.all([
        supabase
          .from("products")
          .select("id", { count: "exact", head: true }),
        countForCategories(singleCategoryIds),
        countForCategories(doubleCategoryIds),
        supabase
          .from("products")
          .select("id, category_id, name, created_at")
          .order("created_at", { ascending: false })
          .order("id", { ascending: false })
          .limit(5),
      ]);

    const queryError =
      totalResult.error ??
      singleResult.error ??
      doubleResult.error ??
      recentResult.error;
    if (queryError) {
      return failedMetrics(queryError.message);
    }

    const categoryMap = new Map(
      categories.map((category) => [category.id, category])
    );
    const recentSamples: RecentAdminSample[] = (
      recentResult.data ?? []
    ).map((sample) => {
      const category = categoryMap.get(sample.category_id);
      return {
        ...sample,
        category_name: category?.name ?? "Uncategorized",
        hair_group: category?.hair_group,
      };
    });

    return {
      totalCategories: categories.length,
      totalSamples: totalResult.count ?? 0,
      singleDrawnSamples: singleResult.count ?? 0,
      doubleDrawnSamples: doubleResult.count ?? 0,
      recentSamples,
      error: null,
    };
  } catch (err) {
    return failedMetrics(
      err instanceof Error ? err.message : "Failed to load dashboard metrics."
    );
  }
}
