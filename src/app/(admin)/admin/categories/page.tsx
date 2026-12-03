import { requireAdminSession } from "@/lib/auth/admin-guard";
import { AdminShell } from "@/features/admin/components/admin-shell";
import { CategoryManager } from "@/features/admin/components/category-manager/category-manager";
import { getAdminCategories } from "@/features/admin/services/admin-data-service";

export const dynamic = "force-dynamic";

export default async function AdminCategoriesPage() {
  const session = await requireAdminSession();
  const { categories, error } = await getAdminCategories();

  return (
    <AdminShell title="Categories" adminEmail={session.email}>
      {error && (
        <div
          role="alert"
          className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {error}
        </div>
      )}
      <CategoryManager categories={categories} />
    </AdminShell>
  );
}
