import { redirect } from "next/navigation";
import { requireAdminSession } from "@/lib/auth/admin-guard";

export const dynamic = "force-dynamic";

export default async function AdminRootPage() {
  await requireAdminSession();
  redirect("/admin/dashboard");
}
