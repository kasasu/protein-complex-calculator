"use client";

import { useEffect } from "react";

/**
 * 販売ページへの中継。サーバー側リダイレクトだとアクセス解析のスクリプトが動く前に
 * 遷移してしまいページビューが記録されないため、表示してから少し待って移動する。
 */
export default function BoothRelay({ to, locale }: { to: string; locale: "ja" | "en" }) {
  useEffect(() => {
    const t = setTimeout(() => { window.location.replace(to); }, 900);
    return () => clearTimeout(t);
  }, [to]);
  return (
    <main className="wrap">
      <p>{locale === "ja" ? "販売ページへ移動しています…" : "Redirecting to the store page…"}</p>
      <p><a href={to}>{locale === "ja" ? "移動しない場合はこちら" : "Click here if you are not redirected"}</a></p>
    </main>
  );
}
