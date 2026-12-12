import { SITE_DESCRIPTION, SITE_KEYWORDS, SITE_TITLE } from "./site";

/**
 * 日本語版・英語版で共通して使う文言。
 * 日本語ページは / 以下、英語ページは /en 以下に置き、同じコンポーネントを locale で切り替える。
 */

export type Locale = "ja" | "en";

export const LOCALES: Locale[] = ["ja", "en"];

/** パスから言語を判定する(/en, /en/... は英語) */
export const localeOf = (pathname: string): Locale => (pathname === "/en" || pathname.startsWith("/en/") ? "en" : "ja");

/** 言語に応じたパスを作る。ja は接頭辞なし、en は /en 接頭辞。 */
export const localePath = (path: string, locale: Locale): string =>
  locale === "ja" ? path : path === "/" ? "/en" : `/en${path}`;

/** /en 付きのパスから日本語側のパスへ戻す */
export const stripLocale = (path: string): string => (path === "/en" ? "/" : path.startsWith("/en/") ? path.slice(3) : path);

export const HTML_LANG: Record<Locale, string> = { ja: "ja", en: "en" };
export const OG_LOCALE: Record<Locale, string> = { ja: "ja_JP", en: "en_US" };

/** サイト共通のUI文言 */
export const UI = {
  ja: {
    siteTagline: "タンパク質複合体調製計算機",
    nav: { tool: "計算ツール", guide: "計算・実験ガイド", tips: "実験Tips", excel: "Excel版について" },
    navHome: "Protein Complex Calculator トップ(計算ツール)",
    menu: "サイトメニュー",
    switchTo: "English",
    switchLabel: "Read this page in English",
    breadcrumb: "パンくずリスト",
    home: "ホーム",
    toc: "目次",
    faqHeading: "よくある質問",
    referencesHeading: "参考資料",
    referencesNote: "外部サイトの内容は各サイトの更新により変わることがあります。",
    related: "あわせて読みたい",
    published: "公開",
    updated: "更新",
    openTool: "無料の計算ツールを開く →",
    openToolSub: "登録不要・ブラウザだけで使えます",
    backToTool: "← 無料の計算ツールを開く",
    footerToolHead: "計算ツール(無料)",
    footerToolText: "分子量・濃度・モル比から、タンパク質複合体の調製に必要な添加量と体積を計算します。",
    footerNote: "計算結果と記事の内容は一般的な目安です。実際の実験では、使用する試料・機器の仕様やメーカーの取扱説明書を優先してください。",
    sourceLab: "研究室での実践例",
    sourceStandard: "メーカー資料などに基づく一般的な手順",
    table: "表",
    ctaToolTitle: "Protein Complex Calculator｜無料計算ツール",
    ctaToolBody: "分子量・濃度・目標モル比を入力するだけで、必要質量と添加体積を計算できます。登録不要、ブラウザだけで動作します。",
    ctaToolBtn: "無料で計算する",
    ctaExcelTitle: "Excel版 Protein Complex Prep Calculator",
    ctaExcelLink: "Excel版の機能を見る",
    ctaExcelBuy: "販売ページへ",
  },
  en: {
    siteTagline: "Protein complex preparation calculator",
    nav: { tool: "Calculator", guide: "Guides", tips: "Lab tips", excel: "Excel version" },
    navHome: "Protein Complex Calculator home (calculator)",
    menu: "Site menu",
    switchTo: "日本語",
    switchLabel: "このページを日本語で読む",
    breadcrumb: "Breadcrumb",
    home: "Home",
    toc: "Contents",
    faqHeading: "Frequently asked questions",
    referencesHeading: "References",
    referencesNote: "External pages may change after this article was written.",
    related: "Related articles",
    published: "Published",
    updated: "Updated",
    openTool: "Open the free calculator →",
    openToolSub: "No sign-up. Runs in your browser.",
    backToTool: "← Open the free calculator",
    footerToolHead: "Calculator (free)",
    footerToolText: "Work out the mass and volume of each protein you need from molecular weights, concentrations and a target molar ratio.",
    footerNote: "The calculated values and the articles are general guidance. Follow the specifications of your own samples and instruments, and the manufacturer's instructions.",
    sourceLab: "Practice from our lab",
    sourceStandard: "Based on manufacturer documentation",
    table: "Table",
    ctaToolTitle: "Protein Complex Calculator — free online tool",
    ctaToolBody: "Enter molecular weights, concentrations and the molar ratio you want. The calculator returns the mass and the volume to pipette. No sign-up, runs in your browser.",
    ctaToolBtn: "Calculate for free",
    ctaExcelTitle: "Protein Complex Prep Calculator (Excel)",
    ctaExcelLink: "See what the Excel version does",
    ctaExcelBuy: "Go to the store page",
  },
} as const;

/** 計算ツール画面の文言 */
export const CALC = {
  ja: {
    lead: "タンパク質AとBを指定のモル比で混ぜるための、必要量と添加体積を計算します。",
    inputLabel: "入力", resultLabel: "計算結果",
    proteinInfo: "タンパク質の情報",
    mwNote: "分子量は Da または kDa で入力できます(内部ではDaに統一して計算)。モル比の基準にする単位に合わせてください(モノマー1分子分か、複合体・オリゴマー1粒子分か)。",
    basisSummary: "モノマー基準と粒子基準の違い",
    basisP1: "例: 25 kDaのモノマーが二量体(50 kDa)として働くとします。",
    basisP2a: "・モノマー基準でモル比を決める場合 → 25 kDa(25,000 Da)を入力",
    basisP2b: "・二量体1粒子を基準にする場合 → 50 kDa(50,000 Da)を入力",
    basisP3: "同じ質量でもモル数が2倍違うため、必要量は変わります。この簡易版は入力した分子量をそのまま使い、オリゴマー数の自動換算は行いません。",
    proteinA: "タンパク質 A", proteinB: "タンパク質 B",
    mw: "分子量(Molecular Weight)", conc: "濃度",
    mwUnitAria: (p: string) => `タンパク質${p}の分子量の単位`,
    fillExample: "入力例を入れる",
    mixing: "混合条件",
    molarRatio: "モル比 (A : B)",
    ratioHint: "例: Aに対してBを2倍モル混ぜるなら 1 : 2",
    baseProtein: "基準にするタンパク質", baseAria: "基準タンパク質",
    baseA: "A基準", baseB: "B基準",
    amountOf: (s: string) => `${s} の使用量`,
    amountUnit: "使用量の単位",
    unitMass: "µg(質量)", unitMol: "pmol(物質量)",
    advanced: "詳細設定",
    targetVolume: "目標の最終液量(任意)",
    targetVolumeHint: "入力すると、不足分のバッファー量も表示します",
    resultsHeading: "必要な添加量",
    addA: "A を加える量", addB: "B を加える量",
    buffer: "バッファー", total: "最終混合液量",
    totalHint: "A + B の合計です(バッファー別)。",
    warnStrong: "強い注意", warnNormal: "注意",
    warnBody: (p: string, v: string, lim: number) => `${p} の添加体積が ${v} µL と微量です(${lim} µL未満)`,
    warnNote: "これは一般的な目安です。正確に分注できる最小量は使用するピペットの性能・校正状態に依存します。必要に応じて原液を希釈するか、使用量を増やしてください。",
    errSummary: "入力に誤りがあります。赤字の項目を確認してください。",
    emptyHint: "左の項目を入力すると、ここに結果が表示されます。「入力例を入れる」で試せます。",
    missing: "未入力",
    formulaSummary: "計算式と単位",
    formula: [
      "分子量 (Da) = 入力値(Daの場合)、または 入力値 × 1000(kDaの場合)",
      "物質量 (pmol) = 質量 (µg) ÷ 分子量 (Da) × 10⁶",
      "質量 (µg) = 物質量 (pmol) × 分子量 (Da) ÷ 10⁶",
      "添加体積 (µL) = 質量 (µg) ÷ 濃度 (mg/mL)",
      "基準側の物質量 ÷ 基準の比 × 相手の比 = 相手の物質量",
      "最終混合液量 = A の体積 + B の体積(+ バッファー)",
    ],
    formulaUnits: "、",
    formulaTail: [
      "分子量は、モル比の基準(モノマー or 粒子)に合わせた値をそのまま使用します。",
      "表示は桁数を丸めますが、内部の計算は丸めずに行います。",
    ],
    missingLabel: { mwA: "Aの分子量", concA: "Aの濃度", mwB: "Bの分子量", concB: "Bの濃度", ratioA: "モル比(A)", ratioB: "モル比(B)", baseAmount: "基準の使用量" },
    exHint: (v: string) => `例: ${v}`,
    mwHintEmpty: (u: string) => (u === "kDa" ? "例: 50(= 50,000 Da)" : "例: 50000(= 50 kDa)"),
    numLocale: "ja-JP",
  },
  en: {
    lead: "Work out how much of protein A and protein B to pipette to mix them at a given molar ratio.",
    inputLabel: "Inputs", resultLabel: "Results",
    proteinInfo: "Your proteins",
    mwNote: "Enter molecular weights in Da or kDa (the calculation converts everything to Da). Use the value that matches what you are counting as one molecule: a single monomer, or one whole complex or particle.",
    basisSummary: "Counting monomers vs. counting particles",
    basisP1: "Say a 25 kDa monomer works as a dimer (50 kDa).",
    basisP2a: "· Ratio based on monomers → enter 25 kDa (25,000 Da)",
    basisP2b: "· Ratio based on whole dimers → enter 50 kDa (50,000 Da)",
    basisP3: "The same mass contains twice as many moles in the first case, so the amount you need changes. This calculator uses the molecular weight exactly as you enter it; it does not multiply by a subunit count for you.",
    proteinA: "Protein A", proteinB: "Protein B",
    mw: "Molecular weight", conc: "Concentration",
    mwUnitAria: (p: string) => `Molecular weight unit for protein ${p}`,
    fillExample: "Fill in an example",
    mixing: "Mixing conditions",
    molarRatio: "Molar ratio (A : B)",
    ratioHint: "For twice as many moles of B as A, enter 1 : 2",
    baseProtein: "Which protein to fix", baseAria: "Reference protein",
    baseA: "Fix A", baseB: "Fix B",
    amountOf: (s: string) => `Amount of ${s}`,
    amountUnit: "Unit of amount",
    unitMass: "µg (mass)", unitMol: "pmol (moles)",
    advanced: "More options",
    targetVolume: "Target final volume (optional)",
    targetVolumeHint: "Enter a volume and the buffer needed to reach it is shown as well",
    resultsHeading: "How much to add",
    addA: "Add this much A", addB: "Add this much B",
    buffer: "Buffer", total: "Final volume",
    totalHint: "A + B only (buffer not included).",
    warnStrong: "Strong caution", warnNormal: "Caution",
    warnBody: (p: string, v: string, lim: number) => `the volume of ${p} is only ${v} µL (below ${lim} µL)`,
    warnNote: "This is a general guide. The smallest volume you can pipette accurately depends on your pipette and its calibration. Consider diluting the stock, or using more material.",
    errSummary: "Something in the input is not valid. Check the fields marked in red.",
    emptyHint: "Fill in the fields on the left and the results appear here. \"Fill in an example\" gives you something to try.",
    missing: "Still needed",
    formulaSummary: "Formulas and units",
    formula: [
      "Molecular weight (Da) = the value you enter (Da), or the value × 1000 (kDa)",
      "Amount (pmol) = mass (µg) ÷ molecular weight (Da) × 10⁶",
      "Mass (µg) = amount (pmol) × molecular weight (Da) ÷ 10⁶",
      "Volume (µL) = mass (µg) ÷ concentration (mg/mL)",
      "Amount of the other protein = fixed amount ÷ its ratio × the other ratio",
      "Final volume = volume of A + volume of B (+ buffer)",
    ],
    formulaUnits: ", ",
    formulaTail: [
      "The molecular weight is used exactly as entered, so it must match what you are counting as one molecule (a monomer or a whole particle).",
      "Displayed values are rounded; the calculation itself is not.",
    ],
    missingLabel: { mwA: "molecular weight of A", concA: "concentration of A", mwB: "molecular weight of B", concB: "concentration of B", ratioA: "ratio (A)", ratioB: "ratio (B)", baseAmount: "amount of the fixed protein" },
    exHint: (v: string) => `e.g. ${v}`,
    mwHintEmpty: (u: string) => (u === "kDa" ? "e.g. 50 (= 50,000 Da)" : "e.g. 50000 (= 50 kDa)"),
    numLocale: "en-US",
  },
} as const;

/** <title> や説明文など、サイト全体のメタ情報。日本語は既存の値(lib/site.ts)をそのまま使う。 */
export const SITE = {
  ja: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    keywords: SITE_KEYWORDS,
    appDesc: SITE_DESCRIPTION,
  },
  en: {
    title: "Protein Complex Calculator | molar ratio, mass and volume",
    description:
      "Work out the mass (µg/pmol) and the volume (µL) of two proteins to mix at a target molar ratio. Enter molecular weights in Da or kDa; small-volume pipetting is flagged.",
    keywords: ["protein complex calculator", "molar ratio calculator", "protein stoichiometry", "molecular weight", "Da kDa converter", "pmol", "protein concentration", "biochemistry tool"],
    appDesc: "A free calculator for the amounts and volumes needed to prepare a protein complex",
  },
} as const;
