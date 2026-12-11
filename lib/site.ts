/** サイト全体で共通のSEO設定。公開URLは環境変数で後から設定できる。 */

/**
 * 公開URLの解決順:
 *  1. NEXT_PUBLIC_SITE_URL(独自ドメイン等。例: https://example.com)
 *  2. VERCEL_PROJECT_PRODUCTION_URL(Vercelが自動で設定する本番ドメイン)
 *  3. http://localhost:3000(ローカル開発)
 * 末尾のスラッシュは除去し、プロトコルが無ければ https:// を補う。
 */
export function resolveSiteUrl(env: Record<string, string | undefined> = process.env): string {
  const raw = env.NEXT_PUBLIC_SITE_URL?.trim() || env.VERCEL_PROJECT_PRODUCTION_URL?.trim() || "http://localhost:3000";
  const withProtocol = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
  return withProtocol.replace(/\/+$/, "");
}

export const SITE_URL = resolveSiteUrl();

/**
 * Excel版(Protein Complex Calculator ProMax)の販売・紹介ページURL。
 * NEXT_PUBLIC_EXCEL_URL を設定すると /excel ページと記事内の案内に購入ボタンが表示される。未設定ならボタンは出さない。
 */
export const EXCEL_URL = process.env.NEXT_PUBLIC_EXCEL_URL?.trim() || "";
export const SITE_NAME = "Protein Complex Calculator";
export const SITE_TITLE = "Protein Complex Calculator | タンパク質複合体調製計算機";
export const SITE_DESCRIPTION =
  "タンパク質AとBの分子量・濃度・目的のモル比から、複合体調製に必要な添加量と体積を計算できる無料ツールです。";
export const SITE_KEYWORDS = [
  "タンパク質", "モル比", "複合体", "タンパク質複合体", "複合体調製", "モル比計算", "分子量", "添加量", "添加体積",
  "希釈計算", "計算ツール", "研究者", "大学院生", "実験計算",
  "protein complex", "molar ratio calculator", "protein mixing calculator", "protein complex calculator",
  "stoichiometry", "molecular weight", "Da kDa converter", "protein concentration", "biochemistry tool",
];
