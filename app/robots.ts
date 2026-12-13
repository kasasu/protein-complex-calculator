import type { MetadataRoute } from "next";
import { SITE_URL } from "../lib/site";

export default function robots(): MetadataRoute.Robots {
  // /booth と /en/booth は各ページで noindex を返している。
  // Disallow を併用するとクローラがページ自体を取得できず noindex を読めないため、
  // どちらか一方(ここでは noindex)に寄せる。
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${SITE_URL}/sitemap.xml` };
}
