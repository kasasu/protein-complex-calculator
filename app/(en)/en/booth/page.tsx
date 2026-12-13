import type { Metadata } from "next";
import BoothRelay from "@/components/BoothRelay";
import { excelUrlFor } from "@/lib/site";

/**
 * 販売ページへの中継ページ。Vercel Web Analytics(Hobbyプラン)ではカスタムイベントが使えないため、
 * 「/en/booth のページビュー数＝販売ページへのクリック数」として数える。
 * 英語版はBOOTH上で別商品のため NEXT_PUBLIC_EXCEL_URL_EN を使う(未設定なら日本語版にフォールバック)。
 * どちらも未設定のときは /en/excel に戻す。検索には載せない。
 */
export const metadata: Metadata = { robots: { index: false, follow: false } };

export default function Page() {
  return <BoothRelay to={excelUrlFor("en") || "/en/excel"} locale="en" />;
}
