import { describe, it, expect } from "vitest";
import { resolveSiteUrl, SITE_TITLE, SITE_DESCRIPTION } from "./site";
import sitemap from "../app/sitemap";
import robots from "../app/robots";

describe("resolveSiteUrl", () => {
  it("NEXT_PUBLIC_SITE_URL を最優先し、末尾スラッシュを除く", () => {
    expect(resolveSiteUrl({ NEXT_PUBLIC_SITE_URL: "https://example.com/", VERCEL_PROJECT_PRODUCTION_URL: "x.vercel.app" })).toBe("https://example.com");
  });
  it("Vercelの本番ドメインにはプロトコルを補う", () => {
    expect(resolveSiteUrl({ VERCEL_PROJECT_PRODUCTION_URL: "pcc.vercel.app" })).toBe("https://pcc.vercel.app");
  });
  it("未設定ならローカル、空文字も未設定扱い", () => {
    expect(resolveSiteUrl({})).toBe("http://localhost:3000");
    expect(resolveSiteUrl({ NEXT_PUBLIC_SITE_URL: "  " })).toBe("http://localhost:3000");
  });
});
describe("SEO定義", () => {
  it("指定どおりのtitle/description", () => {
    expect(SITE_TITLE).toBe("Protein Complex Calculator | タンパク質複合体調製計算機");
    expect(SITE_DESCRIPTION).toBe("タンパク質AとBの分子量・濃度・目的のモル比から、複合体調製に必要な添加量と体積を計算できる無料ツールです。");
  });
  it("sitemap は絶対URLのトップページを含む", () => {
    const s = sitemap();
    expect(s[0].url).toMatch(/^https?:\/\/.+\/$/);
  });
  it("robots は全許可で sitemap.xml を指す", () => {
    const r = robots();
    expect(r.rules).toMatchObject({ userAgent: "*", allow: "/" });
    expect(r.sitemap).toMatch(/\/sitemap\.xml$/);
  });
});
