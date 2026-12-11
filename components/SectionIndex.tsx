import Link from "next/link";
import { Breadcrumbs, ToolCta } from "@/components/Article";
import { SECTIONS, pagesIn, type Section } from "@/lib/pages";
import { absUrl, jsonLdHtml } from "@/lib/meta";

/** /guide・/tips の一覧ページ(ItemList構造化データつき) */
export default function SectionIndex({ section, intro }: { section: Section; intro: React.ReactNode }) {
  const s = SECTIONS[section];
  const items = pagesIn(section);
  const itemList = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: s.title,
    description: s.description,
    url: absUrl(s.path),
    inLanguage: "ja",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: items.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: absUrl(p.path), name: p.title })),
    },
  };
  return (
    <main className="article-wrap">
      <Breadcrumbs crumbs={[{ name: "ホーム", path: "/" }, { name: s.name, path: s.path }]} />
      <div className="article">
        <h1>{s.title}</h1>
        <div className="article-lead">{intro}</div>
        <ul className="index-list">
          {items.map((p) => (
            <li key={p.path}>
              <Link className="index-card" href={p.path}>
                <h2>{p.title}</h2>
                <p>{p.description}</p>
              </Link>
            </li>
          ))}
        </ul>
        <ToolCta />
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(itemList)} />
    </main>
  );
}
