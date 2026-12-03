import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-[60vh] items-center justify-center bg-pearl px-6 py-16">
      <section
        aria-labelledby="not-found-title"
        className="w-full max-w-lg rounded-2xl border border-silver bg-white p-8 text-center shadow-sm"
      >
        <p className="text-xs font-semibold tracking-[0.2em] text-deep-blue uppercase">
          404
        </p>
        <h1
          id="not-found-title"
          className="mt-2 font-serif text-3xl font-semibold text-navy"
        >
          Page not found
        </h1>
        <p className="mt-3 text-sm leading-6 text-ink/70">
          The page or hair sample may have moved or is no longer available.
        </p>
        <Link
          href="/collections"
          className="mt-6 inline-flex rounded-full bg-navy px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-deep-blue"
        >
          Explore collections
        </Link>
      </section>
    </main>
  );
}