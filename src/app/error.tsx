"use client";

import Link from "next/link";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="flex min-h-[60vh] items-center justify-center bg-pearl px-6 py-16">
      <section
        aria-labelledby="error-title"
        className="w-full max-w-lg rounded-2xl border border-silver bg-white p-8 text-center shadow-sm"
      >
        <h1 id="error-title" className="font-serif text-3xl font-semibold text-navy">
          Something went wrong
        </h1>
        <p className="mt-3 text-sm leading-6 text-ink/70">
          We could not load this page. Please try again, or return to our
          collections.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="rounded-full bg-navy px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-deep-blue"
          >
            Try again
          </button>
          <Link
            href="/collections"
            className="rounded-full border border-silver px-5 py-3 text-sm font-semibold text-navy transition-colors hover:border-deep-blue"
          >
            Browse collections
          </Link>
        </div>
      </section>
    </main>
  );
}