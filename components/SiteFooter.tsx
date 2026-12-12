import Link from "next/link";
import { excelPageFor, legalList, pagesIn, sectionsFor } from "@/lib/pages";
import { UI, localePath, type Locale } from "@/lib/i18n";

/** サイト共通フッター。全記事への内部リンクを置き、どのページからも計算ツールへ戻れるようにする。 */
export default function SiteFooter({ locale }: { locale: Locale }) {
  const u = UI[locale];
  const sections = sectionsFor(locale);
  const excel = excelPageFor(locale);
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div>
          <p className="footer-head"><Link href={localePath("/", locale)}>{u.footerToolHead}</Link></p>
          <p className="footer-text">{u.footerToolText}</p>
          <p className="footer-head"><Link href={excel.path}>{excel.shortTitle}</Link></p>
        </div>
        {(["guide", "tips"] as const).map((s) => (
          <div key={s}>
            <p className="footer-head"><Link href={sections[s].path}>{sections[s].name}</Link></p>
            <ul>
              {pagesIn(s, locale).map((p) => <li key={p.path}><Link href={p.path}>{p.shortTitle}</Link></li>)}
            </ul>
          </div>
        ))}
      </div>
      <p className="footer-legal">
        {legalList(locale).map((p) => <Link key={p.path} href={p.path}>{p.shortTitle}</Link>)}
      </p>
      <p className="footer-note">{u.footerNote}</p>
    </footer>
  );
}
