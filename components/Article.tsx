import Link from "next/link";
import type { ReactNode } from "react";
import { EXCEL_PAGE, PAGES, SECTIONS, type PageEntry } from "@/lib/pages";
import { articleJsonLd, breadcrumbJsonLd, faqJsonLd, jsonLdHtml, type Crumb, type Faq } from "@/lib/meta";
import { EXCEL_URL } from "@/lib/site";

export type TocItem = { id: string; label: string };
export type Reference = { title: string; publisher: string; url: string; note?: string };

const fmtDate = (iso: string) => { const [y, m, d] = iso.split("-"); return `${y}年${Number(m)}月${Number(d)}日`; };

/** パンくずリスト(表示 + BreadcrumbList構造化データ) */
export function Breadcrumbs({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <>
      <nav aria-label="パンくずリスト" className="breadcrumbs">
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
  const section = SECTIONS[page.section];
  const crumbs: Crumb[] = [{ name: "ホーム", path: "/" }, { name: section.name, path: section.path }, { name: page.shortTitle, path: page.path }];
  const fullToc = [...toc, { id: "faq", label: "よくある質問" }, { id: "references", label: "参考資料" }];
  // 同じセクションの記事を優先し、多くなりすぎないよう4件までに絞る
  const others = PAGES.filter((p) => p.path !== page.path);
  const related = [...others.filter((p) => p.section === page.section), ...others.filter((p) => p.section !== page.section)].slice(0, 4);
  return (
    <main className="article-wrap">
      <Breadcrumbs crumbs={crumbs} />
      <article className="article">
        <header className="article-head">
          <p className="eyebrow"><Link href={section.path}>{section.name}</Link>{badge}</p>
          <h1>{page.title}</h1>
          <p className="article-date">
            公開 <time dateTime={page.published}>{fmtDate(page.published)}</time>
            {page.updated !== page.published && <> ・ 更新 <time dateTime={page.updated}>{fmtDate(page.updated)}</time></>}
          </p>
          <div className="article-lead">{lead}</div>
          <p className="back-to-tool"><Link href="/">← 無料の計算ツールを開く</Link></p>
        </header>

        <nav className="toc" aria-labelledby="toc-title">
          <p id="toc-title" className="toc-title">目次</p>
          <ol>{fullToc.map((t) => <li key={t.id}><a href={`#${t.id}`}>{t.label}</a></li>)}</ol>
        </nav>

        <div className="article-body">{children}</div>

        <section aria-labelledby="faq" className="faq">
          <h2 id="faq">よくある質問</h2>
          {faqs.map((f) => (
            <div key={f.q} className="faq-item">
              <h3>Q. {f.q}</h3>
              <p>{f.a}</p>
            </div>
          ))}
        </section>

        <section aria-labelledby="references" className="references">
          <h2 id="references">参考資料</h2>
          <ol>
            {references.map((r) => (
              <li key={r.url}>
                <a href={r.url} target="_blank" rel="noopener noreferrer">{r.title}</a>
                <span className="ref-pub">({r.publisher})</span>
                {r.note && <span className="ref-note">{r.note}</span>}
              </li>
            ))}
          </ol>
          <p className="hint">外部サイトの内容は各サイトの更新により変わることがあります。</p>
        </section>

        <aside className="related" aria-label="関連ページ">
          <p className="related-title">あわせて読みたい</p>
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
    <div className="table-wrap" tabIndex={0} role="region" aria-label={caption ?? "表"}>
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
export const SourceBadge = ({ kind }: { kind: "lab" | "standard" }) => (
  <span className={`source-badge ${kind}`}>{kind === "lab" ? "研究室での実践例" : "メーカー資料などに基づく一般的な手順"}</span>
);

/** 無料計算ツールへの導線 */
export function ToolCta({ children }: { children?: ReactNode }) {
  return (
    <div className="cta tool">
      <p className="cta-title">Protein Complex Calculator｜無料計算ツール</p>
      <p>{children ?? "分子量・濃度・目標モル比を入力するだけで、必要質量と添加体積を計算できます。登録不要、ブラウザだけで動作します。"}</p>
      <Link className="cta-btn" href="/">無料で計算する</Link>
    </div>
  );
}

/** 有料Excel版への導線(控えめに1か所) */
export function ExcelCta({ children }: { children: ReactNode }) {
  return (
    <div className="cta excel">
      <p className="cta-title">Excel版 Protein Complex Calculator ProMax</p>
      <p>{children}</p>
      <p className="cta-links">
        <Link href={EXCEL_PAGE.path}>Excel版の機能を見る</Link>
        {EXCEL_URL && <a className="cta-btn sub" href={EXCEL_URL} target="_blank" rel="noopener noreferrer">販売ページへ</a>}
      </p>
    </div>
  );
}
