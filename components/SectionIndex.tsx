import Link from "next/link";
import { Breadcrumbs, ToolCta } from "@/components/Article";
import { pagesIn, sectionsFor, type Section } from "@/lib/pages";
import { absUrl, jsonLdHtml } from "@/lib/meta";
import { UI, localePath, type Locale } from "@/lib/i18n";

/** /guide・/tips の一覧ページ(ItemList構造化データつき) */
export default function SectionIndex({ section, locale, intro }: { section: Section; locale: Locale; intro: React.ReactNode }) {
  const s = sectionsFor(locale)[section];
  const items = pagesIn(section, locale);
  const itemList = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: s.title,
    description: s.description,
    url: absUrl(s.path),
    inLanguage: locale,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: items.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: absUrl(p.path), name: p.title })),
    },
  };
  return (
    <main className="article-wrap">
      <Breadcrumbs locale={locale} crumbs={[{ name: UI[locale].home, path: localePath("/", locale) }, { name: s.name, path: s.path }]} />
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
        <ToolCta locale={locale} />
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(itemList)} />
    </main>
  );
}
