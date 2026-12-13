import type { Metadata } from "next";
import { Zen_Kaku_Gothic_New } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import { SITE_NAME } from "@/lib/site";

const font = Zen_Kaku_Gothic_New({ weight: ["400", "500", "700"], subsets: ["latin"], display: "swap" });

/**
 * ルートの 404 ページ。
 * 本サイトは app/(ja) と app/(en) にそれぞれルートレイアウトを持つが、このページは
 * どちらにも属さず、Next が自動生成するルートレイアウトの中で描画される。
 * そちらが <html>/<body> を出すため、ここで重ねて書くと入れ子になる。フォントは div に当てる。
 * 日本語・英語のどちらから来たか判定できないので、両言語を併記する。
 */
export const metadata: Metadata = {
  title: `ページが見つかりません | Page not found | ${SITE_NAME}`,
  description: "お探しのページは見つかりませんでした。/ The page you are looking for was not found.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className={font.className} lang="ja">
      <main className="wrap notfound">
        <p className="notfound-code">404</p>
        <h1>ページが見つかりません</h1>
        <p>お探しのページは移動または削除された可能性があります。</p>
        <p className="notfound-en" lang="en">
          <strong>Page not found.</strong> The page you are looking for may have been moved or removed.
        </p>
        <p className="notfound-links">
          <Link href="/">日本語トップへ</Link>
          <Link href="/en">English home</Link>
        </p>
      </main>
    </div>
  );
}
