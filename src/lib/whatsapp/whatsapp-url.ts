import { siteConfig } from "@/config/site";

export function getWhatsAppUrl(message?: string): string {
  const digits = siteConfig.whatsappNumber.replace(/\D/g, "");
  if (!digits) {
    return "#whatsapp-not-configured";
  }

  const base = `https://wa.me/${digits}`;
  if (!message) {
    return base;
  }

  return `${base}?text=${encodeURIComponent(message)}`;
}

export function formatWhatsAppDisplay(rawNumber: string): string {
  const digits = rawNumber.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    return `+91 ${digits.slice(2, 7)} ${digits.slice(7)}`;
  }
  return rawNumber ? `+${digits}` : "";
}
