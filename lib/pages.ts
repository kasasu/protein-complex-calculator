/**
 * 記事・Tipsページの一覧(ナビ、一覧ページ、sitemap、構造化データで共通利用)。
 * ページを追加するときは、ここに1件追加してから app/ 以下にページを作成する。
 */

export type Section = "guide" | "tips";

export interface PageEntry {
  section: Section;
  /** サイト内パス(先頭スラッシュあり、末尾スラッシュなし) */
  path: string;
  /** <title> と記事の h1 に使う正式タイトル */
  title: string;
  /** 一覧ページやパンくずで使う短い名前 */
  shortTitle: string;
  description: string;
  /** ISO 8601 (YYYY-MM-DD) */
  published: string;
  updated: string;
}

export const SECTIONS: Record<Section, { path: string; name: string; title: string; description: string }> = {
  guide: {
    path: "/guide",
    name: "計算・実験ガイド",
    title: "計算・実験ガイド｜タンパク質のモル比・濃度・希釈の計算方法",
    description:
      "タンパク質複合体の調製に必要なモル比計算、A280吸光度からの濃度計算、微量分取を避ける事前希釈の方法を、計算例つきで解説します。",
  },
  tips: {
    path: "/tips",
    name: "実験Tips",
    title: "研究室で役立つ実験Tips｜タンパク質実験・SDS-PAGE・遠心操作の小技",
    description:
      "SDS-PAGEや遠心操作など、実験中に遭遇する困りごとを短く実践的に解決する小技集です。研究室での実践例と、メーカー資料に基づく手順を区別して紹介します。",
  },
};

export const PAGES: PageEntry[] = [
  {
    section: "guide",
    path: "/guide/molar-ratio",
    title: "タンパク質複合体のモル比と必要量の計算方法｜分子量から添加量・体積を求める",
    shortTitle: "モル比と必要量の計算方法",
    description:
      "タンパク質AとBを目的のモル比で混合するための計算方法を解説。DaとkDaの換算、質量と物質量の変換、モノマー同士の1:2と60量体粒子の計算例、よくある計算ミスまで紹介します。",
    published: "2026-12-11",
    updated: "2026-12-11",
  },
  {
    section: "guide",
    path: "/guide/a280-concentration",
    title: "A280吸光度からタンパク質濃度を求める方法｜モル吸光係数と分子量を使った計算",
    shortTitle: "A280からタンパク質濃度を求める方法",
    description:
      "ランベルト・ベールの法則を使い、A280吸光度・モル吸光係数・光路長・希釈倍率からモル濃度とmg/mLを求める方法を計算例つきで解説。ProtParamの使い方や測定時の注意点も紹介します。",
    published: "2026-12-11",
    updated: "2026-12-11",
  },
  {
    section: "guide",
    path: "/guide/pre-dilution",
    title: "タンパク質の微量分取を避ける事前希釈の方法｜1 µL未満のピペッティングと誤差対策",
    shortTitle: "微量分取を避ける事前希釈の方法",
    description:
      "必要量が1 µL未満になるときの事前希釈の計算方法を解説。4 mg/mLから0.4 mg/mLへの希釈例、調製量の余裕、タンパク質の吸着とLow retention器具、希釈Bufferの選び方、最終液量への影響まで紹介します。",
    published: "2026-12-11",
    updated: "2026-12-11",
  },
  {
    section: "tips",
    path: "/tips/sds-page-bubble",
    title: "SDS-PAGEのガラス板の間にできた気泡を取り除く方法｜ピペットチップを活用した実践Tips",
    shortTitle: "SDS-PAGEのガラス板間の気泡を取り除く",
    description:
      "泳動装置にゲルをセットした後、ゲルのない部分のガラス板間に残った気泡を、ピペットチップを重ねて吐出方向を調整し泳動バッファーで押し出す、研究室での実践例を紹介します。",
    published: "2026-12-11",
    updated: "2026-12-11",
  },
  {
    section: "tips",
    path: "/tips/pellet-recovery",
    title: "遠心後のペレットを見失わない方法｜チューブの向きと上清回収のコツ",
    shortTitle: "遠心後のペレットを見失わない方法",
    description:
      "遠心前にマイクロチューブのヒンジの向きをそろえてペレットの位置を予測し、ペレットの反対側から上清を回収するコツを紹介します。ローターやチューブによる違いなどの注意点も解説します。",
    published: "2026-12-11",
    updated: "2026-12-11",
  },
];

export const EXCEL_PAGE = {
  path: "/excel",
  title: "Excel版 Protein Complex Calculator ProMax について｜複数条件・粒子基準・A280・事前希釈",
  shortTitle: "Excel版について",
  description:
    "無料のWeb版は1条件のシンプルな計算ツールです。Excel版Protein Complex Calculator ProMaxでは、複数条件の比較、モノマー・粒子基準の切り替え、A280からの濃度算出、事前希釈の管理をまとめて行えます。",
};

export const pagesIn = (section: Section) => PAGES.filter((p) => p.section === section);

export function getPage(path: string): PageEntry {
  const p = PAGES.find((x) => x.path === path);
  if (!p) throw new Error(`unknown page: ${path}`);
  return p;
}
