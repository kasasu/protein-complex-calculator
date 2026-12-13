import type { Metadata } from "next";
import BoothRelay from "@/components/BoothRelay";
import { excelUrlFor } from "@/lib/site";

/**
 * 販売ページへの中継ページ。Vercel Web Analytics(Hobbyプラン)ではカスタムイベントが使えないため、
 * 「/booth のページビュー数＝販売ページへのクリック数」として数える。
 * 販売ページ未公開(NEXT_PUBLIC_EXCEL_URL未設定)のときは /excel に戻す。検索には載せない。
 */
export const metadata: Metadata = { robots: { index: false, follow: false } };

export default function Page() {
  return <BoothRelay to={excelUrlFor("ja") || "/excel"} locale="ja" />;
}
