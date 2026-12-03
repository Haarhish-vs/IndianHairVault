import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { requireAdminSession } from "@/lib/auth/admin-guard";
import { AdminShell } from "@/features/admin/components/admin-shell";
import { ProductForm } from "@/features/admin/components/product-form/product-form";
import { getAdminProductById } from "@/features/admin/services/admin-data-service";

export const dynamic = "force-dynamic";

export default async function AdminEditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const session = await requireAdminSession();
  const { id } = await params;
  const { product, categories, error } = await getAdminProductById(id);

  if (!error && !product) {
    notFound();
  }

  return (
    <AdminShell title="Edit Hair Sample" adminEmail={session.email}>
      <div className="mb-4">
        <Link
          href="/admin/products"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-deep-blue hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Hair Samples</span>
        </Link>
      </div>

      {error ? (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {error}
        </div>
      ) : (
        <div className="max-w-2xl rounded-2xl border border-silver/80 bg-white p-5 sm:p-6">
          <ProductForm categories={categories} product={product} />
        </div>
      )}
    </AdminShell>
  );
}
