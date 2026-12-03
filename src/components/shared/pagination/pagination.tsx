import Link from "next/link";
import { buildPageHref } from "@/lib/utils/pagination";

interface PaginationProps {
  pathname: string;
  totalCount: number;
  currentPage: number;
  pageSize: number;
  query?: Record<string, string>;
  itemLabel?: string;
}

export function Pagination({
  pathname,
  totalCount,
  currentPage,
  pageSize,
  query,
  itemLabel = "samples",
}: PaginationProps) {
  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));
  const firstItem = totalCount === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const lastItem = Math.min(currentPage * pageSize, totalCount);
  const startPage = Math.max(1, Math.min(currentPage - 2, totalPages - 4));
  const endPage = Math.min(totalPages, startPage + 4);
  const pages = Array.from(
    { length: endPage - startPage + 1 },
    (_, index) => startPage + index
  );
  const linkClass =
    "inline-flex h-9 min-w-9 items-center justify-center rounded-lg border border-silver px-3 text-sm font-medium text-navy transition-colors hover:border-deep-blue hover:bg-pearl";
  const disabledClass =
    "inline-flex h-9 min-w-9 items-center justify-center rounded-lg border border-silver/60 px-3 text-sm font-medium text-ink/35";

  return (
    <div className="mt-6 flex flex-col items-center justify-between gap-4 sm:flex-row">
      <p className="text-sm text-ink/65">
        Showing {firstItem}-{lastItem} of {totalCount} {itemLabel} · Page{" "}
        {currentPage} of {totalPages}
      </p>

      {totalPages > 1 && (
        <nav
          aria-label="Pagination"
          className="flex flex-wrap items-center justify-center gap-1.5"
        >
          {currentPage > 1 ? (
            <Link
              href={buildPageHref(pathname, currentPage - 1, query)}
              className={linkClass}
              rel="prev"
            >
              Previous
            </Link>
          ) : (
            <span aria-disabled="true" className={disabledClass}>
              Previous
            </span>
          )}

          {startPage > 1 && (
            <>
              <Link
                href={buildPageHref(pathname, 1, query)}
                className={linkClass}
                aria-label="Page 1"
              >
                1
              </Link>
              {startPage > 2 && (
                <span aria-hidden="true" className="px-1 text-ink/50">
                  ...
                </span>
              )}
            </>
          )}

          {pages.map((page) => (
            <Link
              key={page}
              href={buildPageHref(pathname, page, query)}
              className={
                page === currentPage
                  ? `${linkClass} border-navy bg-navy text-white hover:bg-deep-blue`
                  : linkClass
              }
              aria-current={page === currentPage ? "page" : undefined}
            >
              {page}
            </Link>
          ))}

          {endPage < totalPages && (
            <>
              {endPage < totalPages - 1 && (
                <span aria-hidden="true" className="px-1 text-ink/50">
                  ...
                </span>
              )}
              <Link
                href={buildPageHref(pathname, totalPages, query)}
                className={linkClass}
                aria-label={`Page ${totalPages}`}
              >
                {totalPages}
              </Link>
            </>
          )}

          {currentPage < totalPages ? (
            <Link
              href={buildPageHref(pathname, currentPage + 1, query)}
              className={linkClass}
              rel="next"
            >
              Next
            </Link>
          ) : (
            <span aria-disabled="true" className={disabledClass}>
              Next
            </span>
          )}
        </nav>
      )}
    </div>
  );
}
