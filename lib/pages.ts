/**
 * 記事・Tipsページの一覧(ナビ、一覧ページ、sitemap、構造化データで共通利用)。
 * ページを追加するときは、ここに1件追加してから app/ 以下にページを作成する。
 */

import type { Locale } from "./i18n";

export type Section = "guide" | "tips";

export interface PageEntry {
  section: Section;
  /** このページの言語 */
  locale: Locale;
  /** もう一方の言語の同じ記事へのパス(hreflang と言語切り替えに使う) */
  alt: string;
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

export const SECTIONS_EN: Record<Section, { path: string; name: string; title: string; description: string }> = {
  guide: {
    path: "/en/guide",
    name: "Guides",
    title: "Calculation guides | molar ratio, A280 concentration and pre-dilution",
    description:
      "How to work out molar ratios for protein complexes, how to get a concentration from an A280 reading, and how to avoid pipetting sub-microlitre volumes. With worked examples.",
  },
  tips: {
    path: "/en/tips",
    name: "Lab tips",
    title: "Practical lab tips | SDS-PAGE, centrifugation, pipetting and cloning",
    description:
      "Short, practical fixes for problems that come up at the bench. Practice from our own lab is labelled separately from procedures backed by manufacturer documentation.",
  },
};

export const sectionsFor = (locale: Locale) => (locale === "ja" ? SECTIONS : SECTIONS_EN);

export const PAGES: PageEntry[] = [
  {
    locale: "ja",
    alt: "/en/guide/molar-ratio",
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
    locale: "ja",
    alt: "/en/guide/a280-concentration",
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
    locale: "ja",
    alt: "/en/guide/pre-dilution",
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
    locale: "ja",
    alt: "/en/guide/wavelength-table",
    section: "guide",
    path: "/guide/wavelength-table",
    title: "実験でよく使う測定波長の早見表｜タンパク質定量・蛍光・ELISA",
    shortTitle: "測定波長の早見表",
    description:
      "A280・BCA・Bradford・Lowry・Pierce 660 nm法の吸光波長、Qubitなど蛍光法とGFP・mCherryなど蛍光タンパク質の励起/蛍光、ELISA基質(TMB・ABTS・OPD・pNPP)の波長を一覧に。メーカー・出典で値が違う例も出典つきで整理します。",
    published: "2026-12-12",
    updated: "2026-12-12",
  },
  {
    locale: "ja",
    alt: "/en/tips/sds-page-bubble",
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
    locale: "ja",
    alt: "/en/tips/pellet-recovery",
    section: "tips",
    path: "/tips/pellet-recovery",
    title: "遠心後のペレットを見失わない方法｜チューブの向きと上清回収のコツ",
    shortTitle: "遠心後のペレットを見失わない方法",
    description:
      "遠心前にマイクロチューブのヒンジの向きをそろえてペレットの位置を予測し、ペレットの反対側から上清を回収するコツを紹介します。ローターやチューブによる違いなどの注意点も解説します。",
    published: "2026-12-11",
    updated: "2026-12-11",
  },
  {
    locale: "ja",
    alt: "/en/tips/pcr-restriction-site",
    section: "tips",
    path: "/tips/pcr-restriction-site",
    title: "PCRプライマーに制限酵素サイトを追加する方法｜目的の配列に認識部位がない場合のクローニング",
    shortTitle: "PCRプライマーに制限酵素サイトを追加する",
    description:
      "目的のDNA断片に制限酵素認識配列がない場合に、PCRプライマーの5′側へ認識配列と付加塩基を加えて制限酵素サイトを導入する方法を解説。プライマーの構成、設計時の注意点、シームレスクローニングとの違いも紹介します。",
    published: "2026-12-11",
    updated: "2026-12-11",
  },
  {
    locale: "ja",
    alt: "/en/tips/iodoacetamide",
    section: "tips",
    path: "/tips/iodoacetamide",
    title: "ヨードアセトアミドでシステインをアルキル化する意義と原理｜還元後に加える理由と遮光する理由",
    shortTitle: "ヨードアセトアミドでシステインをアルキル化する",
    description:
      "DTTやTCEPで還元したあとヨードアセトアミド(IAA)を加える理由を、カルバミドメチル化の原理から解説。遮光と用時調製が必要な理由、過剰アルキル化でメチオニンやリジンが修飾される条件、クロロアセトアミドとの比較、反応停止の考え方まで、一次資料に基づいて整理します。",
    published: "2026-12-13",
    updated: "2026-12-13",
  },
  {
    locale: "ja",
    alt: "/en/tips/ligation-high-transformation",
    section: "tips",
    path: "/tips/ligation-high-transformation",
    title: "Ligation highを使ったクローニングの実践例｜ライゲーション後の形質転換と濃縮工程",
    shortTitle: "Ligation highでのクローニング実践例",
    description:
      "TOYOBO Ligation highを使ったクローニングについて、メーカーの公開情報と研究室での実践例を紹介。ベクター50 ng・モル比1：3の条件と、化学的形質転換後の回復培養液を遠心濃縮せずに塗布した例をまとめます。",
    published: "2026-12-11",
    updated: "2026-12-11",
  },
  {
    locale: "ja",
    alt: "/en/tips/bca-pipette-tips",
    section: "tips",
    path: "/tips/bca-pipette-tips",
    title: "ピペットのチップ交換を減らす小技｜低濃度から高濃度へ順番に分注する",
    shortTitle: "チップ交換を減らす分注の順番",
    description:
      "BCAアッセイなどで複数のタンパク質サンプルを分注するとき、低濃度から高濃度の順に扱うことでチップ交換を減らせる場合があります。考え方と、交換を省略してはいけない場面を解説します。",
    published: "2026-12-11",
    updated: "2026-12-11",
  },
];

export const PAGES_EN: PageEntry[] = [
  {
    section: "guide", locale: "en", alt: "/guide/molar-ratio",
    path: "/en/guide/molar-ratio",
    title: "How to calculate molar ratios and amounts for a protein complex",
    shortTitle: "Molar ratios and amounts",
    description:
      "Mixing two proteins at a set molar ratio means matching moles, not mass. How to convert between Da and kDa, mass and moles, and volume — with worked examples for two monomers and for a 60-mer particle.",
    published: "2026-12-12", updated: "2026-12-12",
  },
  {
    section: "guide", locale: "en", alt: "/guide/a280-concentration",
    path: "/en/guide/a280-concentration",
    title: "How to get protein concentration from A280",
    shortTitle: "Protein concentration from A280",
    description:
      "Use the Beer-Lambert law to turn an A280 reading, an extinction coefficient, a path length and a dilution factor into molar concentration and mg/mL. With a worked example and the measurement pitfalls to watch for.",
    published: "2026-12-12", updated: "2026-12-12",
  },
  {
    section: "guide", locale: "en", alt: "/guide/pre-dilution",
    path: "/en/guide/pre-dilution",
    title: "Pre-diluting protein stocks to avoid pipetting under 1 µL",
    shortTitle: "Pre-dilution for small volumes",
    description:
      "When the volume you need drops below a microlitre, dilute the stock first. How to work out the dilution, how much to make, and what low-concentration protein does to tubes and tips.",
    published: "2026-12-12", updated: "2026-12-12",
  },
  {
    section: "guide", locale: "en", alt: "/guide/wavelength-table",
    path: "/en/guide/wavelength-table",
    title: "Measurement wavelengths at a glance: protein assays, fluorescence and ELISA",
    shortTitle: "Wavelength quick reference",
    description:
      "Absorbance wavelengths for A280, BCA, Bradford, Lowry and the Pierce 660 nm assay, excitation/emission for fluorescence assays, dyes and fluorescent proteins such as GFP and mCherry, and ELISA substrate wavelengths for TMB, ABTS, OPD and pNPP, with the vendor-to-vendor differences spelled out.",
    published: "2026-12-12", updated: "2026-12-12",
  },
  {
    section: "tips", locale: "en", alt: "/tips/sds-page-bubble",
    path: "/en/tips/sds-page-bubble",
    title: "Removing air bubbles between the glass plates in SDS-PAGE",
    shortTitle: "Air bubbles between the glass plates",
    description:
      "A bubble trapped between the plates below the gel, once the cassette is in the tank. Stacking a medium tip inside a large one and bending the end lets you aim running buffer at it. Practice from our lab.",
    published: "2026-12-12", updated: "2026-12-12",
  },
  {
    section: "tips", locale: "en", alt: "/tips/pellet-recovery",
    path: "/en/tips/pellet-recovery",
    title: "Keeping track of the pellet when you remove the supernatant",
    shortTitle: "Finding the pellet after a spin",
    description:
      "Line the hinges up the same way before you spin and you can predict where the pellet forms, then draw the supernatant off the opposite wall. What changes with rotor type.",
    published: "2026-12-12", updated: "2026-12-12",
  },
  {
    section: "tips", locale: "en", alt: "/tips/pcr-restriction-site",
    path: "/en/tips/pcr-restriction-site",
    title: "Adding a restriction site to a PCR primer",
    shortTitle: "Adding a restriction site to a primer",
    description:
      "When your insert has no usable restriction site, put one on the 5' end of the primer. Primer anatomy, how many extra bases to add, and what to check before ordering.",
    published: "2026-12-12", updated: "2026-12-12",
  },
  {
    section: "tips", locale: "en", alt: "/tips/iodoacetamide",
    path: "/en/tips/iodoacetamide",
    title: "Why iodoacetamide is added after reduction, and why it is kept in the dark",
    shortTitle: "Alkylating cysteines with iodoacetamide",
    description:
      "What carbamidomethylation actually does, why alkylation follows DTT or TCEP, why the reagent is made fresh and kept dark, when over-alkylation hits methionine and lysine, how chloroacetamide compares, and how excess reagent is quenched.",
    published: "2026-12-13", updated: "2026-12-13",
  },
  {
    section: "tips", locale: "en", alt: "/tips/ligation-high-transformation",
    path: "/en/tips/ligation-high-transformation",
    title: "Cloning with Ligation high: transformation and whether to concentrate",
    shortTitle: "Ligation high and transformation",
    description:
      "What the Ligation high manual specifies, and one set of conditions that worked in our lab: 50 ng vector at 1:3, DH5a, and plating a tenth of the outgrowth without spinning it down.",
    published: "2026-12-12", updated: "2026-12-12",
  },
  {
    section: "tips", locale: "en", alt: "/tips/bca-pipette-tips",
    path: "/en/tips/bca-pipette-tips",
    title: "Pipetting from low to high concentration to change tips less often",
    shortTitle: "Dispensing order and carryover",
    description:
      "Going from dilute to concentrated keeps carryover small relative to the next sample, so you can sometimes reuse a tip. Where that reasoning stops holding.",
    published: "2026-12-12", updated: "2026-12-12",
  },
];

export const EXCEL_PAGE = {
  path: "/excel",
  title: "Excel版 Protein Complex Prep Calculator について｜最大12条件・粒子基準・A280・事前希釈",
  shortTitle: "Excel版について",
  description:
    "無料のWeb版は1条件のシンプルな計算ツールです。Excel版Protein Complex Prep Calculatorでは、最大12条件の比較、モノマー・オリゴマー・粒子基準の切り替え、A280からの濃度算出、事前希釈の管理をまとめて行えます。",
};

export const EXCEL_PAGE_EN = {
  path: "/en/excel",
  title: "About Protein Complex Prep Calculator (Excel)",
  shortTitle: "Excel version",
  description:
    "The free web calculator handles one condition at a time. The Excel version screens up to 12 conditions at once, switches between monomer, oligomer and particle basis, works out concentration from A280, and manages pre-dilutions.",
};

export const excelPageFor = (locale: Locale) => (locale === "ja" ? EXCEL_PAGE : EXCEL_PAGE_EN);

/** 利用規約・プライバシーポリシー。記事ではないので一覧・関連記事には出さず、フッターとsitemapにだけ載せる。 */
export interface LegalPage { path: string; alt: string; title: string; shortTitle: string; description: string; updated: string }

export const LEGAL_PAGES: Record<Locale, { terms: LegalPage; privacy: LegalPage }> = {
  ja: {
    terms: {
      path: "/terms", alt: "/en/terms",
      title: "利用規約・免責事項｜Protein Complex Calculator",
      shortTitle: "利用規約・免責事項",
      description:
        "Protein Complex Calculatorの利用規約と免責事項。計算結果と記事内容の位置づけ、研究用途に限ること、著作権と商標の取り扱い、外部リンクについて定めています。",
      updated: "2026-12-12",
    },
    privacy: {
      path: "/privacy", alt: "/en/privacy",
      title: "プライバシーポリシー｜Protein Complex Calculator",
      shortTitle: "プライバシーポリシー",
      description:
        "Protein Complex Calculatorのプライバシーポリシー。入力値はブラウザ内だけで処理し送信しないこと、Cookieと解析ツールの利用状況、連絡先について記載しています。",
      updated: "2026-12-12",
    },
  },
  en: {
    terms: {
      path: "/en/terms", alt: "/terms",
      title: "Terms of use and disclaimer | Protein Complex Calculator",
      shortTitle: "Terms and disclaimer",
      description:
        "Terms of use and disclaimer for Protein Complex Calculator: what the calculated values and articles are, research use only, copyright and trademarks, and external links.",
      updated: "2026-12-12",
    },
    privacy: {
      path: "/en/privacy", alt: "/privacy",
      title: "Privacy policy | Protein Complex Calculator",
      shortTitle: "Privacy policy",
      description:
        "Privacy policy for Protein Complex Calculator: what you type stays in your browser and is never sent to a server, which cookies and analytics are in use, and how to get in touch.",
      updated: "2026-12-12",
    },
  },
};

export const legalPagesFor = (locale: Locale) => LEGAL_PAGES[locale];
export const legalList = (locale: Locale): LegalPage[] => [LEGAL_PAGES[locale].terms, LEGAL_PAGES[locale].privacy];


export const allPages = (locale: Locale) => (locale === "ja" ? PAGES : PAGES_EN);

export const pagesIn = (section: Section, locale: Locale = "ja") =>
  allPages(locale).filter((p) => p.section === section);

export function getPage(path: string): PageEntry {
  const p = [...PAGES, ...PAGES_EN].find((x) => x.path === path);
  if (!p) throw new Error(`unknown page: ${path}`);
  return p;
}
