import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { CartDrawer } from "@/components/cart/cart-drawer";
import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { Footer } from "@/components/layout/footer";
import { SearchOverlay } from "@/components/layout/search-overlay";
import { SiteHeader } from "@/components/layout/site-header";
import { QuickView } from "@/components/product/quick-view";
import { Providers } from "@/components/providers";
import { ArchDefs } from "@/components/ui/arch";
import { JsonLd } from "@/components/ui/json-ld";
import { site } from "@/data/site";
import { getCollections, getProducts } from "@/lib/catalog";
import { pageMetadata } from "@/lib/seo";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600"],
});

const title = "AL MEHAR LIFE CARE | Ayurvedic Hair Care & Wellness";

export const metadata: Metadata = {
  ...pageMetadata({ title, description: site.description, path: "/" }),
  metadataBase: new URL(site.url),
  title: { default: title, template: "%s | AL MEHAR LIFE CARE" },
};

export const viewport: Viewport = { themeColor: "#102820" };

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const [products, collections] = await Promise.all([
    getProducts(),
    getCollections(),
  ]);

  return (
    <html
      lang="en-IN"
      className={`${inter.variable} ${cormorant.variable} antialiased`}
    >
      <body className="flex min-h-dvh flex-col">
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <a
          href="#main"
          className="fixed left-4 top-0 z-[70] -translate-y-full rounded-b-xl bg-forest px-5 py-3 text-ivory focus:translate-y-0"
        >
          Skip to content
        </a>
        <ArchDefs />
        <Providers products={products}>
          <AnnouncementBar />
          <SiteHeader collections={collections} />
          <main id="main" tabIndex={-1} className="flex-1 outline-none">
            {children}
          </main>
          <Footer />
          <CartDrawer />
          <SearchOverlay />
          <QuickView />
        </Providers>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Organization",
            name: site.name,
            url: site.url,
            logo: `${site.url}/images/brand/logo.png`,
            email: site.email,
            telephone: "+919811683243",
            address: {
              "@type": "PostalAddress",
              streetAddress: "E-10, Jawahar Park, Near Heera Sweets, Laxmi Nagar",
              addressLocality: "Delhi",
              addressCountry: "IN",
            },
            sameAs: site.social.map(({ href }) => href),
          }}
        />
      </body>
    </html>
  );
}
