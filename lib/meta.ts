import type { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "./site";
import { sectionsFor, type PageEntry, type Section } from "./pages";
import { OG_LOCALE, localePath, type Locale } from "./i18n";

// 子ページで openGraph を上書きするとルートのOGP画像が引き継がれないため、既存の画像ルートを明示的に指定する
const OG_IMAGE = { url: "/opengraph-image", width: 1200, height: 630, alt: "Protein Complex Calculator" };
const TWITTER_IMAGE = { url: "/twitter-image", width: 1200, height: 630, alt: "Protein Complex Calculator" };

/**
 * 記事・一覧ページ用のメタデータ。
 * title はルートの SITE_TITLE を上書きし、canonical / OGP / Twitterカードをページごとに設定する。
 * OGP画像は app/opengraph-image.tsx・app/twitter-image.tsx を継承する。
 */
export function pageMetadata(opts: { title: string; description: string; path: string; type?: "article" | "website";
  published?: string; updated?: string; locale?: Locale; alt?: string }): Metadata {
  const { title, description, path, type = "website", locale = "ja" } = opts;
  // 同じ内容の日英ページを hreflang で結びつける
  const ja = locale === "ja" ? path : opts.alt;
  const en = locale === "en" ? path : opts.alt;
  const languages = ja && en ? { ja, en, "x-default": ja } : undefined;
  return {
    // 指示どおりのタイトルをそのまま使う(ルートの SITE_TITLE は継承しない)
    title: { absolute: title },
    description,
    alternates: { canonical: path, ...(languages ? { languages } : {}) },
    openGraph: {
      type, url: path, siteName: SITE_NAME, title, description, locale: OG_LOCALE[locale], images: [OG_IMAGE],
      ...(type === "article" && opts.published ? { publishedTime: opts.published, modifiedTime: opts.updated ?? opts.published } : {}),
    },
    twitter: { card: "summary_large_image", title, description, images: [TWITTER_IMAGE] },
  };
}

export const articleMetadata = (p: PageEntry): Metadata =>
  pageMetadata({ title: p.title, description: p.description, path: p.path, type: "article",
    published: p.published, updated: p.updated, locale: p.locale, alt: p.alt });

export const sectionMetadata = (s: Section, locale: Locale = "ja"): Metadata => {
  const sec = sectionsFor(locale)[s];
  return pageMetadata({ title: sec.title, description: sec.description, path: sec.path, locale,
    alt: locale === "ja" ? localePath(sec.path, "en") : sec.path.replace("/en", "") });
};

export const absUrl = (path: string) => `${SITE_URL}${path === "/" ? "/" : path}`;

export type Crumb = { name: string; path: string };

export function breadcrumbJsonLd(crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: absUrl(c.path) })),
  };
}

export function articleJsonLd(p: PageEntry) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: p.title,
    description: p.description,
    inLanguage: p.locale,
    datePublished: p.published,
    dateModified: p.updated,
    mainEntityOfPage: { "@type": "WebPage", "@id": absUrl(p.path) },
    url: absUrl(p.path),
    image: [absUrl("/opengraph-image")],
    author: { "@type": "Organization", name: SITE_NAME, url: absUrl("/") },
    publisher: { "@type": "Organization", name: SITE_NAME, url: absUrl("/") },
  };
}

export type Faq = { q: string; a: string };

export function faqJsonLd(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

/** <script type="application/ld+json"> 用。"<" をエスケープして埋め込みを安全にする(layout.tsx と同じ方式) */
export const jsonLdHtml = (data: unknown) => ({ __html: JSON.stringify(data).replace(/</g, "\\u003c") });
