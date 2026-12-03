import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const cormorant = localFont({
  src: "./fonts/cormorant-garamond-latin.woff2",
  weight: "500 700",
  variable: "--font-cormorant",
  display: "swap",
});

const plusJakarta = localFont({
  src: "./fonts/plus-jakarta-sans-latin.woff2",
  weight: "400 700",
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Indian Hair Vault | Premium Raw Hair Collection",
  description:
    "Explore Indian Hair Vault's curated collection of natural, unprocessed Indian raw hair in Single Drawn and Double Drawn textures.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${plusJakarta.variable}`}
    >
      <body className="min-h-screen bg-pearl text-ink antialiased">
        {children}
      </body>
    </html>
  );
}
