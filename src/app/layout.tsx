import type { Metadata } from "next";
import { Suspense } from "react";
import { Fraunces, Karla, Poppins } from "next/font/google";
import { BasketDrawer } from "@/components/Basket";
import { Footer, Header } from "@/components/Chrome";
import { Dock } from "@/components/Dock";
import { QuickView } from "@/components/QuickView";
import { Reviews } from "@/components/Reviews";
import { site, siteUrl } from "@/lib/site";
import "./globals.css";

const body = Karla({ variable: "--font-body", subsets: ["latin"] });
const price = Fraunces({ variable: "--font-rupee", subsets: ["latin", "latin-ext"], weight: "600" });
const display = Poppins({ variable: "--font-heading", subsets: ["latin"], weight: ["500", "600"] });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  openGraph: { siteName: site.name, type: "website", locale: "en_IN", images: ["/products/paisley-maroon-set.jpg"] },
  twitter: { card: "summary_large_image" },
  // Keep sample prices out of Google until launch
  robots: site.preview ? { index: false } : undefined,
  title: { default: "Krithi Handmade", template: "%s | Krithi Handmade" },
  description: "Journals, bookmarks, cards and planners, handmade in ten designs. Choose your design and order on WhatsApp.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${body.variable} ${display.variable} ${price.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col">
        <a href="#main" className="sr-only focus:not-sr-only focus:p-3">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <BasketDrawer />
        <QuickView />
        <Reviews />
        <Suspense><Dock /></Suspense>
      </body>
    </html>
  );
}
