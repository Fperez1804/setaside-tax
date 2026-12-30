import type { Metadata } from "next";
import { JetBrains_Mono, Public_Sans } from "next/font/google";
import Script from "next/script";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { SITE_NAME, SITE_URL, TAX_YEAR } from "@/lib/site-config";
import "./globals.css";

const body = Public_Sans({ variable: "--font-body", subsets: ["latin"] });
const money = JetBrains_Mono({ variable: "--font-money", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${SITE_NAME}: ${TAX_YEAR} 1099 Tax Calculators for Freelancers`, template: `%s | ${SITE_NAME}` },
  description: `Free ${TAX_YEAR} 1099 tax, quarterly estimate and freelance rate calculators for US freelancers and side hustlers.`,
};

const adClient = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-US" className={`${body.variable} ${money.variable} antialiased`}>
      <body className="flex min-h-screen flex-col font-sans">
        <a href="#main" className="sr-only focus:not-sr-only focus:p-3">Skip to content</a>
        <Navbar />
        <main id="main" className="mx-auto w-full max-w-6xl flex-1 px-6 py-8">{children}</main>
        <Footer />
        {adClient && (
          <Script src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adClient}`} crossOrigin="anonymous" />
        )}
      </body>
    </html>
  );
}
