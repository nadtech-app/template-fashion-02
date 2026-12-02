import Script from "next/script";
import type { Metadata } from "next";
import "./globals.css";
import { products, site } from "@/lib/data";
import { CartProvider } from "@/components/sites/buffbag/cart";
import { Header } from "@/components/sites/buffbag/Header";
import { Footer } from "@/components/sites/buffbag/Footer";
import { BackTop } from "@/components/sites/buffbag/BackTop";


export const metadata: Metadata = {
  title: site.metaTitle,
  description: site.metaDescription,
  icons: { icon: site.favicon },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const search = products.map(({ slug, name, image, price }) => ({ slug, name, image, price }));
  return (
    <html lang="vi">
      <head>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css" /><link rel="stylesheet" href="/fa-icon-size.css" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@300;400;500;600;700&display=swap" />
      </head>
      <body className="flex min-h-screen flex-col font-sans antialiased">
        <script src="/demo-form.js" async />
        <CartProvider>
          <Header nav={site.nav} logo={site.logo} logoWhite={site.logoWhite} search={search} />
          <main className="pt-[60px] xl:pt-[70px]">{children}</main>
          <Footer />
          <BackTop />
        </CartProvider>
        <Script src="/gsap-fx.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
