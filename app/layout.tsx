import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://pondledger.com"),
  title: {
    default: "PondLedger | Smarter Catfish Farming",
    template: "%s | PondLedger",
  },
  description:
    "Practical catfish farming knowledge for Nigeria. Learn pond management, fish nutrition, water quality, feeding, production costs and profitable harvesting.",
  keywords: [
    "catfish farming in Nigeria",
    "catfish feed formulation",
    "fish pond management",
    "aquaculture business",
    "catfish farming guide",
  ],
  openGraph: {
    type: "website",
    locale: "en_NG",
    siteName: "PondLedger",
    title: "PondLedger | Smarter Catfish Farming",
    description:
      "Real numbers, water science, and profitable harvests for modern catfish farmers.",
    url: "https://pondledger.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-NG">
      <body>{children}</body>
    </html>
  );
}