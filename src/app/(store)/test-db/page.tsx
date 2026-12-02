import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function TestDbPage() {
  let connectionOk = false;
  let errorMessage: string | null = null;
  let categories: unknown[] = [];
  let productsWithCategory: unknown[] = [];
  let productsWithImages: unknown[] = [];

  try {
    const supabase = await createClient();

    const [categoriesRes, productsCatRes, productsImgRes] = await Promise.all([
      supabase.from("categories").select("*"),
      supabase.from("products").select("*, categories(*)"),
      supabase.from("products").select("*, product_images(*)"),
    ]);

    const firstError =
      categoriesRes.error ?? productsCatRes.error ?? productsImgRes.error;

    if (firstError) {
      errorMessage = `${firstError.code ? `[${firstError.code}] ` : ""}${firstError.message}`;
    } else {
      connectionOk = true;
      categories = categoriesRes.data ?? [];
      productsWithCategory = productsCatRes.data ?? [];
      productsWithImages = productsImgRes.data ?? [];
    }
  } catch (err) {
    errorMessage =
      err instanceof Error ? err.message : "Unknown database connection error";
  }

  return (
    <main className="mx-auto max-w-4xl p-6 font-mono text-sm">
      <h1 className="mb-4 text-xl font-bold">Supabase Connection Test</h1>
      <p className="mb-4">
        Status:{" "}
        <span className={connectionOk ? "text-green-600" : "text-red-600"}>
          {connectionOk ? "Connected" : "Error"}
        </span>
      </p>

      {errorMessage && (
        <pre className="mb-6 rounded border border-red-300 bg-red-50 p-4 text-red-800 whitespace-pre-wrap">
          {errorMessage}
        </pre>
      )}

      <section className="mb-6">
        <h2 className="mb-2 font-semibold">
          Categories ({categories.length})
        </h2>
        <pre className="overflow-auto rounded border p-3">
          {JSON.stringify(categories, null, 2)}
        </pre>
      </section>

      <section className="mb-6">
        <h2 className="mb-2 font-semibold">
          Products with Category ({productsWithCategory.length})
        </h2>
        <pre className="overflow-auto rounded border p-3">
          {JSON.stringify(productsWithCategory, null, 2)}
        </pre>
      </section>

      <section>
        <h2 className="mb-2 font-semibold">
          Products with Images ({productsWithImages.length})
        </h2>
        <pre className="overflow-auto rounded border p-3">
          {JSON.stringify(productsWithImages, null, 2)}
        </pre>
      </section>
    </main>
  );
}
