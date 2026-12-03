"use client";

import Link from "next/link";
import { ChevronDown, Menu, User } from "lucide-react";
import { InstagramIcon } from "@/components/shared/social-links/instagram-icon";
import { useState } from "react";
import { navigationConfig } from "@/config/navigation";
import { socialConfig } from "@/config/social";
import { PageContainer } from "@/components/layout/page-container/page-container";
import { MobileMenu } from "@/components/layout/mobile-menu/mobile-menu";
import { Logo } from "@/components/shared/logo/logo";
import { WhatsAppButton } from "@/components/shared/whatsapp-button/whatsapp-button";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-silver/15 bg-navy text-white">
      <PageContainer>
        <div className="flex h-20 items-center justify-between gap-4">
          <Link href="/" className="shrink-0" aria-label="Indian Hair Vault Home">
            <Logo size="sm" showWordmark />
          </Link>

          <nav
            className="hidden items-center gap-8 lg:flex"
            aria-label="Primary Navigation"
          >
            {navigationConfig.main.map((item) =>
              item.hasDropdown && item.children ? (
                <div key={item.label} className="group relative">
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1.5 py-2 text-sm font-medium text-white/90 transition-colors hover:text-white"
                  >
                    <span>{item.label}</span>
                    <ChevronDown className="h-3.5 w-3.5 text-silver transition-transform group-hover:rotate-180" />
                  </Link>
                  <div className="invisible absolute top-full left-0 z-50 w-52 pt-2 opacity-0 transition-all group-hover:visible group-hover:opacity-100">
                    <div className="rounded-lg border border-silver/25 bg-navy p-2 shadow-lg">
                      {item.children.map((child) => (
                        <Link
                          key={child.label}
                          href={child.href}
                          className="block rounded-md px-3 py-2 text-sm text-silver transition-colors hover:bg-deep-blue hover:text-white"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  className={
                    item.href === "/"
                      ? "border-b border-silver pb-1 text-sm font-medium text-white"
                      : "py-2 text-sm font-medium text-white/85 transition-colors hover:text-white"
                  }
                >
                  {item.label}
                </Link>
              )
            )}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={socialConfig.instagram.href}
              aria-label="Instagram (Placeholder)"
              title="Instagram link placeholder"
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-silver/30 text-silver transition-colors hover:border-white hover:text-white"
            >
              <InstagramIcon className="h-4 w-4" />
            </a>
            <Link
              href="/admin/login"
              aria-label="Admin Login"
              title="Admin Login"
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-silver/30 text-silver transition-colors hover:border-white hover:text-white"
            >
              <User className="h-4 w-4" />
            </Link>
            <WhatsAppButton variant="silver" className="px-4 py-2 text-xs" />
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="inline-flex items-center justify-center rounded-md border border-silver/30 p-2 text-white transition-colors hover:border-white lg:hidden"
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </PageContainer>

      <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </header>
  );
}
