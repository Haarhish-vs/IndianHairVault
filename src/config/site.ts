export const siteConfig = {
  name: process.env.NEXT_PUBLIC_SITE_NAME || "Indian Hair Vault",
  tagline: "Raw Hairs",
  description:
    "A curated destination for natural, unprocessed Indian raw hair collections.",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "",
  // Placeholder until official business email is provided
  contactEmailPlaceholder: "contact@indianhairvault.placeholder",
  copyrightYear: 2026,
} as const;
