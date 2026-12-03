import type { Metadata } from "next";
import { MapPin } from "lucide-react";
import { PageContainer } from "@/components/layout/page-container/page-container";
import { WhatsAppIcon } from "@/components/shared/whatsapp-button/whatsapp-button";
import { siteConfig } from "@/config/site";
import {
  formatWhatsAppDisplay,
  getWhatsAppUrl,
} from "@/lib/whatsapp/whatsapp-url";

export const metadata: Metadata = {
  title: "Contact | Indian Hair Vault",
  description: "Contact Indian Hair Vault on WhatsApp or visit us in Chennai.",
};

export default function ContactPage() {
  const whatsappDisplay = formatWhatsAppDisplay(siteConfig.whatsappNumber);
  const whatsappUrl = getWhatsAppUrl(
    "Hello Indian Hair Vault, I would like to get in touch."
  );

  return (
    <main className="bg-pearl py-14 sm:py-20">
      <PageContainer>
        <section className="mx-auto max-w-3xl rounded-3xl border border-silver/80 bg-white p-6 shadow-sm sm:p-10">
          <p className="text-xs font-semibold tracking-[0.2em] text-deep-blue uppercase">
            Indian Hair Vault
          </p>
          <h1 className="mt-2 font-serif text-3xl font-bold text-ink sm:text-4xl">
            Contact Us
          </h1>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {whatsappDisplay && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Contact us on WhatsApp at ${whatsappDisplay}`}
                className="flex items-center gap-4 rounded-2xl border border-silver/70 bg-pearl/60 p-5 transition-colors hover:border-deep-blue"
              >
                <WhatsAppIcon className="h-6 w-6 text-deep-blue" />
                <div>
                  <p className="text-xs font-semibold tracking-wide text-ink/60 uppercase">
                    WhatsApp
                  </p>
                  <p className="mt-1 text-base font-semibold text-navy">
                    {whatsappDisplay}
                  </p>
                </div>
              </a>
            )}

            <div className="flex items-center gap-4 rounded-2xl border border-silver/70 bg-pearl/60 p-5">
              <MapPin
                className="h-6 w-6 shrink-0 text-deep-blue"
                aria-hidden="true"
              />
              <div>
                <p className="text-xs font-semibold tracking-wide text-ink/60 uppercase">
                  Location
                </p>
                <p className="mt-1 text-base font-semibold text-navy">
                  Chennai, Kodambakkam
                </p>
              </div>
            </div>
          </div>
        </section>
      </PageContainer>
    </main>
  );
}