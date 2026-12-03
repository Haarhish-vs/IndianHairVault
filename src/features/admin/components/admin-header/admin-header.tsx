"use client";

import { Menu, X } from "lucide-react";
import { useState } from "react";
import { AdminSidebar } from "@/features/admin/components/admin-sidebar/admin-sidebar";

interface AdminHeaderProps {
  title: string;
  adminEmail: string;
}

export function AdminHeader({ title, adminEmail }: AdminHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header className="flex h-16 items-center justify-between border-b border-silver/60 bg-white px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="inline-flex items-center justify-center rounded-lg border border-silver p-2 text-navy lg:hidden"
            aria-label="Open admin menu"
          >
            <Menu className="h-5 w-5" />
          </button>
          <h1 className="font-serif text-xl font-bold text-ink sm:text-2xl">
            {title}
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <span className="hidden rounded-full border border-silver bg-pearl px-3 py-1 text-xs font-medium text-navy sm:inline-block">
            {adminEmail}
          </span>
        </div>
      </header>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true">
          <div
            className="fixed inset-0 bg-navy/70"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <div className="fixed inset-y-0 left-0 w-64">
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="absolute top-4 right-4 z-10 rounded-full border border-silver/30 p-1.5 text-silver hover:text-white"
              aria-label="Close admin menu"
            >
              <X className="h-4 w-4" />
            </button>
            <AdminSidebar onNavigate={() => setMobileOpen(false)} />
          </div>
        </div>
      )}
    </>
  );
}
