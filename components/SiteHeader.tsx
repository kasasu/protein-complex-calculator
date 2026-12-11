"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV = [
  { href: "/", label: "計算ツール" },
  { href: "/guide", label: "計算・実験ガイド" },
  { href: "/tips", label: "実験Tips" },
  { href: "/excel", label: "Excel版について" },
];

/** サイト共通ヘッダー。スマートフォンではメニューが折り返して表示される(JS不要、横スクロールなし)。 */
export default function SiteHeader() {
  const pathname = usePathname() || "/";
  const isCurrent = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/"));
  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link href="/" className="site-logo" aria-label="Protein Complex Calculator トップ(計算ツール)">
          <span className="logo-chip a" aria-hidden="true">A</span>
          <span className="logo-chip b" aria-hidden="true">B</span>
          <span className="logo-text">Protein Complex Calculator</span>
        </Link>
        <nav aria-label="サイトメニュー">
          <ul className="site-nav">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href} aria-current={isCurrent(n.href) ? "page" : undefined}>{n.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
