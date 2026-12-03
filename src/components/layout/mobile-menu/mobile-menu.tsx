"use client";

import Link from "next/link";
import { ChevronDown, User, X } from "lucide-react";
import { InstagramIcon } from "@/components/shared/social-links/instagram-icon";
import { navigationConfig } from "@/config/navigation";
import { socialConfig } from "@/config/social";
import { WhatsAppButton } from "@/components/shared/whatsapp-button/whatsapp-button";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation"
    >
      <div
        className="fixed inset-0 bg-navy/70 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="fixed inset-y-0 right-0 flex w-full max-w-xs flex-col border-l border-silver/20 bg-navy p-6 text-white">
        <div className="flex items-center justify-between border-b border-silver/20 pb-4">
          <span className="font-serif text-lg font-semibold tracking-wide text-white">
            Menu
          </span>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-silver/30 p-2 text-silver transition-colors hover:border-white hover:text-white"
            aria-label="Close navigation menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="mt-6 flex flex-1 flex-col gap-2" aria-label="Mobile">
          {navigationConfig.main.map((item) => (
            <div key={item.label} className="border-b border-silver/10 pb-2">
              <Link
                href={item.href}
                onClick={onClose}
                className="flex items-center justify-between py-2 text-base font-medium text-white/90 hover:text-white"
              >
                <span>{item.label}</span>
                {item.hasDropdown && (
                  <ChevronDown className="h-4 w-4 text-silver" />
                )}
              </Link>
              {item.children && (
                <div className="mt-1 ml-3 flex flex-col gap-1.5 border-l border-silver/20 pl-3">
                  {item.children.map((child) => (
                    <Link
                      key={child.label}
                      href={child.href}
                      onClick={onClose}
                      className="py-1 text-sm text-silver hover:text-white"
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        <div className="mt-6 flex flex-col gap-3 border-t border-silver/20 pt-5">
          <a
            href={socialConfig.instagram.href}
            aria-label="Instagram (Placeholder)"
            title="Instagram link placeholder"
            onClick={onClose}
            className="inline-flex items-center gap-2.5 text-sm font-medium text-silver hover:text-white"
          >
            <InstagramIcon className="h-4 w-4" />
            <span>Instagram</span>
          </a>
          <Link
            href="/admin/login"
            onClick={onClose}
            className="inline-flex items-center gap-2.5 text-sm font-medium text-silver hover:text-white"
          >
            <User className="h-4 w-4" />
            <span>Admin Login</span>
          </Link>
          <WhatsAppButton variant="silver" className="w-full" />
        </div>
      </div>
    </div>
  );
}
