import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { createClient } from "@/lib/supabase/server";

const PRODUCT_BATCH_SIZE = 500;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = new URL(siteConfig.siteUrl).origin;
  const supabase = await createClient();
  const { data: categories, error: categoriesError } = await supabase
    .from("categories")
    .select("id, slug");

  if (categoriesError) {
    throw new Error(`Unable to generate sitemap categories: ${categoriesError.message}`);
  }

  const categorySlugs = new Map(
    (categories ?? []).map((category) => [category.id, category.slug])
  );
  const sitemapEntries: MetadataRoute.Sitemap = [
    { url: baseUrl, changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/collections`, changeFrequency: "daily", priority: 0.9 },
    { url: `${baseUrl}/about`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${baseUrl}/contact`, changeFrequency: "monthly", priority: 0.6 },
    ...(categories ?? []).map((category) => ({
      url: `${baseUrl}/collections/${category.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];

  for (let offset = 0; ; offset += PRODUCT_BATCH_SIZE) {
    const { data: products, error } = await supabase
      .from("products")
      .select("category_id, slug, created_at")
      .eq("is_published", true)
      .order("created_at", { ascending: false })
      .range(offset, offset + PRODUCT_BATCH_SIZE - 1);

    if (error) {
      throw new Error(`Unable to generate sitemap products: ${error.message}`);
    }

    for (const product of products ?? []) {
      const categorySlug = categorySlugs.get(product.category_id);
      if (categorySlug) {
        sitemapEntries.push({
          url: `${baseUrl}/collections/${categorySlug}/${product.slug}`,
          lastModified: product.created_at,
          changeFrequency: "monthly",
          priority: 0.7,
        });
      }
    }

    if (!products || products.length < PRODUCT_BATCH_SIZE) {
      break;
    }
  }

  return sitemapEntries;
}