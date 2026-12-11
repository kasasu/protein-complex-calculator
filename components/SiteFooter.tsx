import Link from "next/link";
import { EXCEL_PAGE, SECTIONS, pagesIn } from "@/lib/pages";

/** サイト共通フッター。全記事への内部リンクを置き、どのページからも計算ツールへ戻れるようにする。 */
export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div>
          <p className="footer-head"><Link href="/">計算ツール(無料)</Link></p>
          <p className="footer-text">分子量・濃度・モル比から、タンパク質複合体の調製に必要な添加量と体積を計算します。</p>
          <p className="footer-head"><Link href={EXCEL_PAGE.path}>{EXCEL_PAGE.shortTitle}</Link></p>
        </div>
        {(["guide", "tips"] as const).map((s) => (
          <div key={s}>
            <p className="footer-head"><Link href={SECTIONS[s].path}>{SECTIONS[s].name}</Link></p>
            <ul>
              {pagesIn(s).map((p) => <li key={p.path}><Link href={p.path}>{p.shortTitle}</Link></li>)}
            </ul>
          </div>
        ))}
      </div>
      <p className="footer-note">計算結果と記事の内容は一般的な目安です。実際の実験では、使用する試料・機器の仕様やメーカーの取扱説明書を優先してください。</p>
    </footer>
  );
}
