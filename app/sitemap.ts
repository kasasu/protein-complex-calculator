import type { MetadataRoute } from "next";
import { SITE_URL } from "../lib/site";
import { EXCEL_PAGE, EXCEL_PAGE_EN, PAGES, PAGES_EN, SECTIONS, SECTIONS_EN, legalList } from "../lib/pages";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const article = (p: { path: string; updated: string }) => ({
    url: `${SITE_URL}${p.path}`, lastModified: new Date(p.updated), changeFrequency: "monthly" as const, priority: 0.8,
  });
  const section = (s: { path: string }) => ({
    url: `${SITE_URL}${s.path}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.7,
  });
  const legal = (p: { path: string; updated: string }) => ({
    url: `${SITE_URL}${p.path}`, lastModified: new Date(p.updated), changeFrequency: "yearly" as const, priority: 0.2,
  });
  return [
    // トップ(計算ツール)は従来どおり先頭・最優先
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: "monthly", priority: 1 },
    ...Object.values(SECTIONS).map(section),
    ...PAGES.map(article),
    { url: `${SITE_URL}${EXCEL_PAGE.path}`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    ...legalList("ja").map(legal),
    // 英語版
    { url: `${SITE_URL}/en`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    ...Object.values(SECTIONS_EN).map(section),
    ...PAGES_EN.map(article),
    { url: `${SITE_URL}${EXCEL_PAGE_EN.path}`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    ...legalList("en").map(legal),
  ];
}
