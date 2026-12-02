import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Indian Hair Vault",
  description: "Indian Hair Vault",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}