import { AdminHeader } from "@/features/admin/components/admin-header/admin-header";
import { AdminSidebar } from "@/features/admin/components/admin-sidebar/admin-sidebar";

interface AdminShellProps {
  title: string;
  adminEmail: string;
  children: React.ReactNode;
}

export function AdminShell({ title, adminEmail, children }: AdminShellProps) {
  return (
    <div className="flex min-h-screen bg-pearl">
      <aside className="hidden w-64 shrink-0 border-r border-silver/20 lg:block">
        <AdminSidebar />
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <AdminHeader title={title} adminEmail={adminEmail} />
        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
