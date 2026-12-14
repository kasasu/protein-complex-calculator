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
 * Excel版(Protein Complex Prep Calculator)の販売・紹介ページURL。
 * 日本語版と英語版は販売先が異なるため、言語ごとに設定する。
 *  NEXT_PUBLIC_EXCEL_URL    … 日本語版の販売ページ
 *  NEXT_PUBLIC_EXCEL_URL_EN … 英語版の販売ページ
 * どちらかを設定すると /excel ページと記事内の案内に購入ボタンが表示される。未設定ならボタンは出さない。
 */
export const EXCEL_URL = process.env.NEXT_PUBLIC_EXCEL_URL?.trim() || "";
export const EXCEL_URL_EN = process.env.NEXT_PUBLIC_EXCEL_URL_EN?.trim() || "";

/**
 * 言語に対応する販売ページURLを選ぶ。言語をまたぐフォールバックはしない。
 * 日本語版と英語版は別の販売先・別の通貨・別の価格で売っているため、英語版が未設定のときに
 * 日本語の販売ページへ送ると、英語の購入者に別商品を売ることになる。未設定なら空文字を返し、
 * 「準備中」表示に任せる。
 * lib/i18n.ts が lib/site.ts を参照しているため、循環参照を避けて Locale 型はインラインで書く。
 */
export function pickExcelUrl(locale: "ja" | "en", ja: string, en: string): string {
  return locale === "en" ? en : ja;
}

export const excelUrlFor = (locale: "ja" | "en") => pickExcelUrl(locale, EXCEL_URL, EXCEL_URL_EN);
/**
 * 運営者名と連絡先。環境変数で設定する(Vercelの Settings > Environment Variables)。
 *  NEXT_PUBLIC_OPERATOR_NAME … 利用規約・プライバシーポリシーに表示する屋号(販売ページのショップ名)。
 *    「〇〇の名義で個人が運営しています」と表示されるため、戸籍上の氏名を入れないこと。
 *    氏名そのものは掲載せず、請求があったときに開示する運用を前提にしている。
 *  NEXT_PUBLIC_CONTACT_EMAIL … 問い合わせ先メールアドレス
 * 未設定の場合、連絡先の行は表示されない(誤った連絡先を載せないため)。
 */
export const OPERATOR_NAME = process.env.NEXT_PUBLIC_OPERATOR_NAME?.trim() || "";
export const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || "";

/**
 * 特定商取引法に基づく表記のURL(販売プラットフォーム側のページ)。
 * 本サイト自体は注文を受け付けないが、有料製品を案内しているため導線を置く。
 *  NEXT_PUBLIC_LEGAL_NOTICE_URL … 例: https://protein-complex.booth.pm/about
 */
export const LEGAL_NOTICE_URL = process.env.NEXT_PUBLIC_LEGAL_NOTICE_URL?.trim() || "";

/**
 * 運営者セクションに出せる情報が1つでもあるか。
 * すべて未設定のときは見出しごと省く(見出しだけ残って中身が空になるのを防ぐ)。
 */
export function hasOperatorInfoFrom(name: string, email: string, legal: string): boolean {
  return Boolean(name.trim() || email.trim() || legal.trim());
}

export const HAS_OPERATOR_INFO = hasOperatorInfoFrom(OPERATOR_NAME, CONTACT_EMAIL, LEGAL_NOTICE_URL);

/**
 * 開示を請求できる窓口(メールまたは特商法表記ページ)があるか。
 * 窓口が無いまま「請求があれば開示します」とだけ書くと、請求のしようがない案内になるため。
 */
export function hasDisclosureChannelFrom(email: string, legal: string): boolean {
  return Boolean(email.trim() || legal.trim());
}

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
