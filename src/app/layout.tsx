import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";

import "./globals.css";
import { AppProviders } from "@/providers/app-providers";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { CartDrawer } from "@/components/shop/cart-drawer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const space = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "Tsena+ — La boutique en ligne de Madagascar", template: "%s — Tsena+" },
  description:
    "Tsena+ — marketplace moderne : mode, tech, maison et épicerie fine, livrés à Antananarivo. Paiement Mobile Money, livraison rapide.",
  keywords: ["boutique", "e-commerce", "Madagascar", "Antananarivo", "Mobile Money", "livraison"],
  openGraph: {
    title: "Tsena+",
    description: "La boutique en ligne de Madagascar — mode, tech, maison, épicerie fine.",
    type: "website",
    locale: "fr_FR",
  },
};

export const viewport: Viewport = {
  themeColor: "#1B2A6B",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body className={`${inter.variable} ${space.variable} antialiased`}>
        <AppProviders>
          <a
            href="#contenu"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-100 focus:rounded-full focus:bg-encre focus:px-5 focus:py-2 focus:text-sm focus:text-white"
          >
            Aller au contenu
          </a>
          <Navbar />
          <CartDrawer />
          <main id="contenu" className="min-h-screen">
            {children}
          </main>
          <Footer />
        </AppProviders>
      </body>
    </html>
  );
}
