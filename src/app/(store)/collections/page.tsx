import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getHomeCollections } from "@/features/catalog/services/category-service";
import { getProductsByCategoryId } from "@/features/catalog/services/product-service";
import { CollectionsView } from "@/features/catalog/components/category-grid/collections-view";
import {
  buildPageHref,
  parsePageNumber,
  PRODUCTS_PER_PAGE,
} from "@/lib/utils/pagination";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Collections | Indian Hair Vault",
  description:
    "Explore our Single Drawn and Double Drawn Indian raw hair collections.",
};

export default async function CollectionsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const query = await searchParams;
  const page = parsePageNumber(query.page);
  const { singleDrawn, doubleDrawn, error: categoriesError } =
    await getHomeCollections();

  const selectedCategory = singleDrawn[0] ?? doubleDrawn[0] ?? null;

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

  if (
    selectedCategory &&
    !productResult.error &&
    page > productResult.totalPages
  ) {
    const preservedQuery = Object.fromEntries(
      Object.entries(query).filter(
        ([key, value]) => key !== "page" && typeof value === "string"
      )
    ) as Record<string, string>;

    redirect(
      buildPageHref(
        "/collections",
        productResult.totalPages,
        preservedQuery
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
      paginationPath="/collections"
      paginationQuery={Object.fromEntries(
        Object.entries(query).filter(
          ([key, value]) => key !== "page" && typeof value === "string"
        )
      ) as Record<string, string>}
      categoriesError={categoriesError}
      productsError={productResult.error}
    />
  );
}
