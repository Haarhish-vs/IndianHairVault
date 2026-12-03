import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { getHomeCollections } from "@/features/catalog/services/category-service";
import { getProductsByCategoryId } from "@/features/catalog/services/product-service";
import { CollectionsView } from "@/features/catalog/components/category-grid/collections-view";
import {
  buildPageHref,
  parsePageNumber,
  PRODUCTS_PER_PAGE,
} from "@/lib/utils/pagination";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { singleDrawn, doubleDrawn } = await getHomeCollections();
  const category = [...singleDrawn, ...doubleDrawn].find(
    (c) => c.slug === slug
  );

  if (!category) {
    return {
      title: "Collection Not Found | Indian Hair Vault",
    };
  }

  return {
    title: `${category.name} | Indian Hair Vault`,
    description:
      category.description ||
      `Explore ${category.name} in our Indian Hair Vault collection.`,
  };
}

export default async function CollectionDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const [{ slug }, query] = await Promise.all([params, searchParams]);
  const page = parsePageNumber(query.page);
  const { singleDrawn, doubleDrawn, error: categoriesError } =
    await getHomeCollections();

  const allCategories = [...singleDrawn, ...doubleDrawn];
  const selectedCategory = allCategories.find((c) => c.slug === slug) ?? null;

  if (!categoriesError && !selectedCategory) {
    notFound();
  }

  const productResult = selectedCategory
    ? await getProductsByCategoryId(selectedCategory.id, page)
    : {
        products: [],
        totalCount: 0,
        page,
        pageSize: PRODUCTS_PER_PAGE,
        totalPages: 1,
        error: null,
      };

  const paginationQuery = Object.fromEntries(
    Object.entries(query).filter(
      ([key, value]) => key !== "page" && typeof value === "string"
    )
  ) as Record<string, string>;

  if (
    selectedCategory &&
    !productResult.error &&
    page > productResult.totalPages
  ) {
    redirect(
      buildPageHref(
        `/collections/${slug}`,
        productResult.totalPages,
        paginationQuery
      )
    );
  }

  return (
    <CollectionsView
      singleDrawn={singleDrawn}
      doubleDrawn={doubleDrawn}
      selectedCategory={selectedCategory}
      products={productResult.products}
      totalProducts={productResult.totalCount}
      page={productResult.page}
      pageSize={productResult.pageSize}
      paginationPath={`/collections/${slug}`}
      paginationQuery={paginationQuery}
      categoriesError={categoriesError}
      productsError={productResult.error}
    />
  );
}
