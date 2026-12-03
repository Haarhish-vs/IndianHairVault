export const PRODUCTS_PER_PAGE = 12;

export function parsePageNumber(value?: string | string[]): number {
  const rawValue = Array.isArray(value) ? value[0] : value;
  const page = Number(rawValue);

  return Number.isSafeInteger(page) && page > 0 ? page : 1;
}

export function getQueryStringValue(value?: string | string[]): string {
  const firstValue = Array.isArray(value) ? value[0] : value;
  return firstValue ?? "";
}

export function buildPageHref(
  pathname: string,
  page: number,
  query: Record<string, string> = {}
): string {
  const params = new URLSearchParams();

  for (const [key, value] of Object.entries(query)) {
    if (value) {
      params.set(key, value);
    }
  }

  params.set("page", String(page));
  return `${pathname}?${params.toString()}`;
}
