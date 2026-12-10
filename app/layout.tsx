import type { Metadata, Viewport } from "next";
import { Zen_Kaku_Gothic_New } from "next/font/google";
import "./globals.css";

const font = Zen_Kaku_Gothic_New({ weight: ["400", "500", "700"], subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: "Protein Complex Calculator | タンパク質モル比混合計算",
  description: "タンパク質AとBを任意のモル比で混合するときの必要量と添加体積を計算します。",
};
export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="ja"><body className={font.className}>{children}</body></html>);
}
