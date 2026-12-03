import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";
import { requireAdminSession } from "@/lib/auth/admin-guard";
import { formatDate } from "@/lib/utils/format-date";
import { AdminShell } from "@/features/admin/components/admin-shell";
import { DashboardStats } from "@/features/admin/components/dashboard-stats/dashboard-stats";
import { getDashboardMetrics } from "@/features/admin/services/admin-data-service";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const session = await requireAdminSession();
  const metrics = await getDashboardMetrics();

  return (
    <AdminShell title="Dashboard" adminEmail={session.email}>
      <div className="space-y-6">
        {metrics.error && (
          <div
            role="alert"
            className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
          >
            {metrics.error}
          </div>
        )}

        <DashboardStats metrics={metrics} />

        {/* Quick Actions */}
        <div className="flex flex-wrap gap-3">
          <Link
            href="/admin/products/new"
            className="inline-flex items-center gap-2 rounded-full bg-navy px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-deep-blue"
          >
            <Plus className="h-4 w-4" />
            <span>Add Hair Sample</span>
          </Link>
          <Link
            href="/admin/categories"
            className="inline-flex items-center gap-2 rounded-full border border-silver bg-white px-5 py-2.5 text-xs font-semibold text-navy transition-colors hover:border-deep-blue"
          >
            <span>Manage Categories</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <Link
            href="/admin/products"
            className="inline-flex items-center gap-2 rounded-full border border-silver bg-white px-5 py-2.5 text-xs font-semibold text-navy transition-colors hover:border-deep-blue"
          >
            <span>Manage Hair Samples</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Recently Added Samples */}
        <section className="overflow-hidden rounded-2xl border border-silver/80 bg-white">
          <div className="flex items-center justify-between border-b border-silver/50 px-5 py-4">
            <h2 className="font-serif text-xl font-bold text-ink">
              Recently Added Hair Samples
            </h2>
            <Link
              href="/admin/products"
              className="text-xs font-semibold text-deep-blue hover:underline"
            >
              View All
            </Link>
          </div>

          {metrics.recentSamples.length === 0 ? (
            <div className="px-5 py-10 text-center text-sm text-ink/65">
              No hair samples added yet. Click &ldquo;Add Hair Sample&rdquo; to
              create your first sample.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-silver/50 bg-pearl text-xs font-semibold text-ink/70 uppercase">
                  <tr>
                    <th className="px-5 py-3">Sample Name</th>
                    <th className="px-5 py-3">Hair Group</th>
                    <th className="px-5 py-3">Category</th>
                    <th className="px-5 py-3">Added</th>
                    <th className="px-5 py-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-silver/40">
                  {metrics.recentSamples.map((sample) => (
                    <tr key={sample.id} className="hover:bg-pearl/50">
                      <td className="px-5 py-3.5 font-medium text-ink">
                        {sample.name}
                      </td>
                      <td className="px-5 py-3.5 text-xs text-ink/75">
                        {sample.hair_group === "single_drawn"
                          ? "Single Drawn"
                          : "Double Drawn"}
                      </td>
                      <td className="px-5 py-3.5 text-ink/80">
                        {sample.category_name}
                      </td>
                      <td className="px-5 py-3.5 text-xs text-ink/65">
                        {formatDate(sample.created_at)}
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <Link
                          href={`/admin/products/${sample.id}/edit`}
                          className="text-xs font-semibold text-deep-blue hover:underline"
                        >
                          Edit
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </AdminShell>
  );
}
