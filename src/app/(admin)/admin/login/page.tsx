import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth/admin-guard";
import { Logo } from "@/components/shared/logo/logo";
import { LoginForm } from "@/features/admin/components/login-form";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin Login | Indian Hair Vault",
};

export default async function AdminLoginPage() {
  const session = await getAdminSession();
  if (session) {
    redirect("/admin/dashboard");
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-navy px-4 py-12">
      <div className="w-full max-w-md overflow-hidden rounded-2xl border border-silver/30 bg-white shadow-xl">
        <div className="border-b border-silver/40 bg-navy px-6 py-7 text-center text-white">
          <div className="mb-3 flex justify-center">
            <Logo size="md" />
          </div>
          <p className="text-[11px] font-semibold tracking-[0.22em] text-silver uppercase">
            Indian Hair Vault
          </p>
          <h1 className="mt-1 font-serif text-2xl font-bold text-white">
            Admin Portal
          </h1>
          <p className="mt-1 text-xs text-silver/90">
            Sign in to manage hair categories and samples.
          </p>
        </div>

        <div className="p-6 sm:p-8">
          <LoginForm />
        </div>
      </div>
    </main>
  );
}
