import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs, DataTable } from "@/components/Article";
import { EXCEL_PAGE } from "@/lib/pages";
import { pageMetadata } from "@/lib/meta";
import { LEGAL_NOTICE_URL, excelUrlFor } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: EXCEL_PAGE.title, description: EXCEL_PAGE.description, path: EXCEL_PAGE.path,
  locale: "ja", alt: "/en/excel",
});

const yes = "○";
const no = "—";

export default function Page() {
  return (
    <main className="article-wrap">
      <Breadcrumbs crumbs={[{ name: "ホーム", path: "/" }, { name: EXCEL_PAGE.shortTitle, path: EXCEL_PAGE.path }]} />
      <div className="article">
        <h1>{EXCEL_PAGE.title}</h1>
        <div className="article-lead">
          <p>このサイトの<Link href="/">無料計算ツール</Link>は、1つの条件について、タンパク質AとBの必要量と添加体積をすばやく計算するシンプルなツールです。</p>
          <p>Excel版 Protein Complex Prep Calculator は、最大12条件をまとめて検討したい場合や、濃度の算出・事前希釈まで一続きで管理したい場合のための高機能版です。</p>
        </div>

        <h2>無料のWeb版とExcel版の違い</h2>
        <DataTable caption="機能の比較" head={["機能", "無料Web版", "Excel版"]} rows={[
          ["分子量・濃度・モル比からの必要量と添加体積の計算", yes, yes],
          ["計算できる条件の数", "1条件", "最大12条件を同時に比較"],
          ["モノマー・オリゴマー・粒子基準の切り替え", no, yes],
          ["A280吸光度・モル吸光係数・希釈倍率・光路長からの濃度算出", no, yes],
          ["事前希釈倍率の管理(原液分取量・希釈Buffer量・最終混合液への添加量)", no, yes],
          ["添加体積が微量になる場合の警告", yes, yes],
          ["利用環境", "ブラウザ(登録不要)", "Microsoft Excel"],
        ]} />
        <p className="hint">無料Web版では、オリゴマー・粒子を扱う場合は粒子全体の分子量を入力することで計算できます(<Link href="/guide/molar-ratio">モル比の計算方法</Link>を参照)。</p>

        <h2>こんな方に</h2>
        <ul>
          <li>複数のモル比や使用量の条件を、最大12条件まで並べて比較したい方</li>
          <li>多量体粒子とモノマーを混合する実験で、粒子基準とサブユニット基準を切り替えて確認したい方</li>
          <li>A280の測定値から濃度を求め、そのままモル比計算に使いたい方</li>
          <li>微量分取を避けるための事前希釈を、分取量・Buffer量まで含めて管理したい方</li>
        </ul>

        {excelUrlFor("ja") ? (
          <div className="cta tool">
            <p className="cta-title">Excel版 Protein Complex Prep Calculator</p>
            <p>詳しい機能や価格は販売ページをご確認ください。</p>
            <a className="cta-btn" href="/booth" target="_blank" rel="noopener noreferrer">販売ページを見る</a>
          </div>
        ) : (
          <div className="cta excel">
            <p className="cta-title">販売ページについて</p>
            <p>販売ページは準備中です。</p>
          </div>
        )}

        {LEGAL_NOTICE_URL ? (
          <p className="cta-note">
            <a href={LEGAL_NOTICE_URL} target="_blank" rel="noopener noreferrer">特定商取引法に基づく表記</a>
          </p>
        ) : null}

        <h2>関連する解説記事</h2>
        <ul>
          <li><Link href="/guide/molar-ratio">タンパク質複合体のモル比と必要量の計算方法</Link></li>
          <li><Link href="/guide/a280-concentration">A280吸光度からタンパク質濃度を求める方法</Link></li>
          <li><Link href="/guide/pre-dilution">タンパク質の微量分取を避ける事前希釈の方法</Link></li>
        </ul>
        <p><Link href="/">← 無料の計算ツールに戻る</Link></p>
      </div>
    </main>
  );
}
