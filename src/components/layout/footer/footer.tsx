import Link from "next/link";
import { Mail } from "lucide-react";
import { InstagramIcon } from "@/components/shared/social-links/instagram-icon";
import { navigationConfig } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { socialConfig } from "@/config/social";
import {
  formatWhatsAppDisplay,
  getWhatsAppUrl,
} from "@/lib/whatsapp/whatsapp-url";
import { PageContainer } from "@/components/layout/page-container/page-container";
import { Logo } from "@/components/shared/logo/logo";
import { WhatsAppIcon } from "@/components/shared/whatsapp-button/whatsapp-button";

export function Footer() {
  const whatsappDisplay = formatWhatsAppDisplay(siteConfig.whatsappNumber);
  const whatsappUrl = getWhatsAppUrl(
    "Hello Indian Hair Vault, I would like to connect with you."
  );

  return (
    <footer className="border-t border-silver/20 bg-navy text-white">
      <PageContainer className="py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-12 lg:gap-6">
          <div className="flex items-start gap-4 lg:col-span-4 lg:border-r lg:border-silver/15 lg:pr-6">
            <Logo size="lg" />
            <div>
              <h2 className="font-serif text-lg font-semibold text-white">
                {siteConfig.name}
              </h2>
              <p className="mt-1.5 max-w-xs text-sm leading-relaxed text-silver">
                {siteConfig.description}
              </p>
            </div>
          </div>

          <div className="lg:col-span-2 lg:border-r lg:border-silver/15 lg:px-4">
            <h3 className="text-sm font-semibold tracking-wide text-white">
              Quick Links
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-silver">
              {navigationConfig.quickLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 lg:border-r lg:border-silver/15 lg:px-4">
            <h3 className="text-sm font-semibold tracking-wide text-white">
              Connect With Us
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm text-silver">
              <li>
                <a
                  href={socialConfig.instagram.href}
                  title="Instagram link placeholder"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <InstagramIcon className="h-4 w-4 text-silver" />
                  <span>Instagram</span>
                </a>
              </li>
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <WhatsAppIcon className="h-4 w-4 text-silver" />
                  <span>WhatsApp</span>
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 lg:pl-4">
            <h3 className="text-sm font-semibold tracking-wide text-white">
              Get in Touch
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm text-silver">
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-silver" />
                <span title="Email placeholder until official address is provided">
                  {siteConfig.contactEmailPlaceholder}
                </span>
              </li>
              {whatsappDisplay && (
                <li>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 transition-colors hover:text-white"
                  >
                    <WhatsAppIcon className="h-4 w-4 shrink-0 text-silver" />
                    <span>{whatsappDisplay}</span>
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-silver/15 pt-6 text-center text-xs text-silver/80">
          © {siteConfig.copyrightYear} {siteConfig.name}. All Rights Reserved.
        </div>
      </PageContainer>
    </footer>
  );
}
