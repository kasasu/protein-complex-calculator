import type { MetadataRoute } from "next";
import { SITE_URL } from "../lib/site";
import { EXCEL_PAGE, PAGES, SECTIONS } from "../lib/pages";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    // トップ(計算ツール)は従来どおり先頭・最優先
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: "monthly", priority: 1 },
    ...Object.values(SECTIONS).map((s) => ({ url: `${SITE_URL}${s.path}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.7 })),
    ...PAGES.map((p) => ({ url: `${SITE_URL}${p.path}`, lastModified: new Date(p.updated), changeFrequency: "monthly" as const, priority: 0.8 })),
    { url: `${SITE_URL}${EXCEL_PAGE.path}`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
  ];
}
