import Link from "next/link";
import type { ReactNode } from "react";
import { allPages, excelPageFor, sectionsFor, type PageEntry } from "@/lib/pages";
import { UI, localePath, type Locale } from "@/lib/i18n";
import { articleJsonLd, breadcrumbJsonLd, faqJsonLd, jsonLdHtml, type Crumb, type Faq } from "@/lib/meta";
import { excelUrlFor } from "@/lib/site";

export type TocItem = { id: string; label: string };
export type Reference = { title: string; publisher: string; url: string; note?: string };

const fmtDate = (iso: string, locale: Locale) => {
  const [y, m, d] = iso.split("-");
  return locale === "ja"
    ? `${y}年${Number(m)}月${Number(d)}日`
    : new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
};

/** パンくずリスト(表示 + BreadcrumbList構造化データ) */
export function Breadcrumbs({ crumbs, locale = "ja" }: { crumbs: Crumb[]; locale?: Locale }) {
  return (
    <>
      <nav aria-label={UI[locale].breadcrumb} className="breadcrumbs">
        <ol>
          {crumbs.map((c, i) => (
            <li key={c.path}>
              {i < crumbs.length - 1 ? <Link href={c.path}>{c.name}</Link> : <span aria-current="page">{c.name}</span>}
            </li>
          ))}
        </ol>
      </nav>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(breadcrumbJsonLd(crumbs))} />
    </>
  );
}

/**
 * 記事ページの共通レイアウト。
 * パンくず・見出し・目次・本文・FAQ・参考資料・関連記事・構造化データ(Article / BreadcrumbList / FAQPage)を出力する。
 */
export function ArticleLayout({ page, lead, toc, faqs, references, children, badge }: {
  page: PageEntry; lead: ReactNode; toc: TocItem[]; faqs: Faq[]; references: Reference[]; children: ReactNode; badge?: ReactNode;
}) {
  const locale = page.locale;
  const u = UI[locale];
  const section = sectionsFor(locale)[page.section];
  const crumbs: Crumb[] = [{ name: u.home, path: localePath("/", locale) }, { name: section.name, path: section.path }, { name: page.shortTitle, path: page.path }];
  const fullToc = [...toc, { id: "faq", label: u.faqHeading }, { id: "references", label: u.referencesHeading }];
  // 同じセクションの記事を優先し、多くなりすぎないよう4件までに絞る
  const others = allPages(locale).filter((p) => p.path !== page.path);
  const related = [...others.filter((p) => p.section === page.section), ...others.filter((p) => p.section !== page.section)].slice(0, 4);
  return (
    <main className="article-wrap">
      <Breadcrumbs crumbs={crumbs} locale={locale} />
      <article className="article">
        <header className="article-head">
          <p className="eyebrow"><Link href={section.path}>{section.name}</Link>{badge}</p>
          <h1>{page.title}</h1>
          <p className="article-date">
            {u.published} <time dateTime={page.published}>{fmtDate(page.published, locale)}</time>
            {page.updated !== page.published && <> ・ {u.updated} <time dateTime={page.updated}>{fmtDate(page.updated, locale)}</time></>}
          </p>
          <div className="article-lead">{lead}</div>
          {page.section === "guide" ? (
            // 計算の解説記事は、読み始めてすぐ計算ツールに移れるようにする
            <p className="top-tool"><Link className="top-tool-btn" href={localePath("/", locale)}>{u.openTool}</Link><span>{u.openToolSub}</span></p>
          ) : (
            <p className="back-to-tool"><Link href={localePath("/", locale)}>{u.backToTool}</Link></p>
          )}
        </header>

        <nav className="toc" aria-labelledby="toc-title">
          <p id="toc-title" className="toc-title">{u.toc}</p>
          <ol>{fullToc.map((t) => <li key={t.id}><a href={`#${t.id}`}>{t.label}</a></li>)}</ol>
        </nav>

        <div className="article-body">{children}</div>

        <section aria-labelledby="faq" className="faq">
          <h2 id="faq">{u.faqHeading}</h2>
          {faqs.map((f) => (
            <div key={f.q} className="faq-item">
              <h3>{locale === "ja" ? "Q. " : "Q: "}{f.q}</h3>
              <p>{f.a}</p>
            </div>
          ))}
        </section>

        <section aria-labelledby="references" className="references">
          <h2 id="references">{u.referencesHeading}</h2>
          <ol>
            {references.map((r) => (
              <li key={r.url}>
                <a href={r.url} target="_blank" rel="noopener noreferrer">{r.title}</a>
                <span className="ref-pub">({r.publisher})</span>
                {r.note && <span className="ref-note">{r.note}</span>}
              </li>
            ))}
          </ol>
          <p className="hint">{u.referencesNote}</p>
        </section>

        <aside className="related" aria-label={u.related}>
          <p className="related-title">{u.related}</p>
          <ul>{related.map((p) => <li key={p.path}><Link href={p.path}>{p.shortTitle}</Link></li>)}</ul>
        </aside>
      </article>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(articleJsonLd(page))} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(faqJsonLd(faqs))} />
    </main>
  );
}

/** 見出し(目次のアンカー付き) */
export const H2 = ({ id, children }: { id: string; children: ReactNode }) => <h2 id={id}>{children}</h2>;

/** 数式ブロック。横に長い式はブロック内で折り返す(ページ全体の横スクロールを発生させない) */
export const Eq = ({ children, label }: { children: ReactNode; label?: string }) => (
  <div className="eq" role="math" aria-label={label}>{children}</div>
);

/** 計算ステップ */
export function Steps({ steps }: { steps: { title: string; body?: ReactNode; eq?: ReactNode; result?: ReactNode }[] }) {
  return (
    <ol className="steps">
      {steps.map((s, i) => (
        <li key={i}>
          <p className="step-title"><span className="step-no">{i + 1}</span>{s.title}</p>
          {s.body}
          {s.eq && <Eq>{s.eq}</Eq>}
          {s.result && <p className="step-result">{s.result}</p>}
        </li>
      ))}
    </ol>
  );
}

/** 表。列が多い場合は表の中だけ横スクロールさせ、ページ全体ははみ出さない */
export function DataTable({ head, rows, caption }: { head: ReactNode[]; rows: ReactNode[][]; caption?: string }) {
  return (
    <div className="table-wrap" tabIndex={0} role="region" aria-label={caption ?? "Table"}>
      <table>
        {caption && <caption>{caption}</caption>}
        <thead><tr>{head.map((h, i) => <th key={i} scope="col">{h}</th>)}</tr></thead>
        <tbody>{rows.map((r, i) => <tr key={i}>{r.map((c, j) => (j === 0 ? <th key={j} scope="row">{c}</th> : <td key={j}>{c}</td>))}</tr>)}</tbody>
      </table>
    </div>
  );
}

/** 補足・注意ボックス */
export function Callout({ kind = "note", title, children }: { kind?: "note" | "warn" | "lab" | "standard"; title?: string; children: ReactNode }) {
  return (
    <div className={`callout ${kind}`}>
      {title && <p className="callout-title">{title}</p>}
      {children}
    </div>
  );
}

/** 情報の種類を示すラベル(研究室での実践例 / メーカー資料等に基づく手順) */
export const SourceBadge = ({ kind, locale = "ja" }: { kind: "lab" | "standard"; locale?: Locale }) => (
  <span className={`source-badge ${kind}`}>{kind === "lab" ? UI[locale].sourceLab : UI[locale].sourceStandard}</span>
);

/** 無料計算ツールへの導線 */
export function ToolCta({ children, locale = "ja" }: { children?: ReactNode; locale?: Locale }) {
  const u = UI[locale];
  return (
    <div className="cta tool">
      <p className="cta-title">{u.ctaToolTitle}</p>
      <p>{children ?? u.ctaToolBody}</p>
      <Link className="cta-btn" href={localePath("/", locale)}>{u.ctaToolBtn}</Link>
    </div>
  );
}

/** 有料Excel版への導線(控えめに1か所) */
export function ExcelCta({ children, locale = "ja" }: { children: ReactNode; locale?: Locale }) {
  const u = UI[locale];
  return (
    <div className="cta excel">
      <p className="cta-title">{u.ctaExcelTitle}</p>
      <p>{children}</p>
      <p className="cta-links">
        <Link href={excelPageFor(locale).path}>{u.ctaExcelLink}</Link>
        {excelUrlFor(locale) && <a className="cta-btn sub" href={locale === "en" ? "/en/booth" : "/booth"} target="_blank" rel="noopener noreferrer">{u.ctaExcelBuy}</a>}
      </p>
    </div>
  );
}
