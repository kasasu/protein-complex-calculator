"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { UI, localeOf, localePath, stripLocale } from "@/lib/i18n";

/** サイト共通ヘッダー。スマートフォンではメニューが2列に折り返す(JS不要、横スクロールなし)。 */
export default function SiteHeader() {
  const pathname = usePathname() || "/";
  const locale = localeOf(pathname);
  const u = UI[locale];
  const nav = [
    { href: localePath("/", locale), label: u.nav.tool },
    { href: localePath("/guide", locale), label: u.nav.guide },
    { href: localePath("/tips", locale), label: u.nav.tips },
    { href: localePath("/excel", locale), label: u.nav.excel },
  ];
  const home = localePath("/", locale);
  const isCurrent = (href: string) => (href === home ? pathname === home : pathname === href || pathname.startsWith(href + "/"));
  // 同じ内容のもう一方の言語へ。英語ページなら日本語へ、日本語ページなら英語へ。
  const other = locale === "ja" ? localePath(pathname, "en") : stripLocale(pathname);
  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link href={home} className="site-logo" aria-label={u.navHome}>
          <span className="logo-chip a" aria-hidden="true">A</span>
          <span className="logo-chip b" aria-hidden="true">B</span>
          <span className="logo-text">Protein Complex Calculator</span>
        </Link>
        <nav aria-label={u.menu}>
          <ul className="site-nav">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} aria-current={isCurrent(n.href) ? "page" : undefined}>{n.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <Link className="lang-switch" href={other} hrefLang={locale === "ja" ? "en" : "ja"} aria-label={u.switchLabel}>
          {u.switchTo}
        </Link>
      </div>
    </header>
  );
}
