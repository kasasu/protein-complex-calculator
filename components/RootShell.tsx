import type { Metadata, Viewport } from "next";
import { Zen_Kaku_Gothic_New } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "../app/globals.css";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { HTML_LANG, OG_LOCALE, SITE, localePath, type Locale } from "@/lib/i18n";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

const font = Zen_Kaku_Gothic_New({ weight: ["400", "500", "700"], subsets: ["latin"], display: "swap" });

/** 日本語版・英語版それぞれのルートレイアウトが使う共通メタデータ */
export function buildRootMetadata(locale: Locale): Metadata {
  const s = SITE[locale];
  const home = localePath("/", locale);
  return {
    metadataBase: new URL(SITE_URL),
    title: s.title,
    description: s.description,
    verification: { google: "fTTYbxRpj4pVcEKyhIDCKQ8nPXb774Int_tHrvoXQmQ" },
    keywords: [...s.keywords],
    applicationName: SITE_NAME,
    alternates: { canonical: home, languages: { ja: "/", en: "/en", "x-default": "/" } },
    robots: { index: true, follow: true },
    openGraph: {
      type: "website", url: home, siteName: SITE_NAME, title: s.title, description: s.description,
      locale: OG_LOCALE[locale], alternateLocale: [OG_LOCALE[locale === "ja" ? "en" : "ja"]],
    },
    twitter: { card: "summary_large_image", title: s.title, description: s.description },
  };
}

export const rootViewport: Viewport = { width: "device-width", initialScale: 1 };

const appJsonLd = (locale: Locale) => ({
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: SITE_NAME,
  url: SITE_URL + (locale === "en" ? "/en" : "/"),
  description: SITE[locale].appDesc,
  applicationCategory: "EducationalApplication",
  operatingSystem: "Any",
  inLanguage: locale,
  offers: { "@type": "Offer", price: "0", priceCurrency: locale === "ja" ? "JPY" : "USD" },
});

export default function RootShell({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return (
    <html lang={HTML_LANG[locale]}>
      <body className={font.className}>
        <script type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(appJsonLd(locale)).replace(/</g, "\\u003c") }} />
        <SiteHeader />
        {children}
        <SiteFooter locale={locale} />
        <Analytics />
      </body>
    </html>
  );
}
