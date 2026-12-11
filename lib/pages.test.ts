import { describe, it, expect } from "vitest";
import { PAGES, SECTIONS, EXCEL_PAGE } from "./pages";
import { calculate } from "./calc";
import sitemap from "../app/sitemap";
import robots from "../app/robots";

describe("記事・Tipsページの定義", () => {
  it("指定どおりのURLとタイトル", () => {
    const byPath = Object.fromEntries(PAGES.map((p) => [p.path, p.title]));
    expect(byPath["/guide/molar-ratio"]).toBe("タンパク質複合体のモル比と必要量の計算方法｜分子量から添加量・体積を求める");
    expect(byPath["/guide/a280-concentration"]).toBe("A280吸光度からタンパク質濃度を求める方法｜モル吸光係数と分子量を使った計算");
    expect(byPath["/guide/pre-dilution"]).toBe("タンパク質の微量分取を避ける事前希釈の方法｜1 µL未満のピペッティングと誤差対策");
    expect(byPath["/tips/sds-page-bubble"]).toBe("SDS-PAGEのガラス板の間にできた気泡を取り除く方法｜ピペットチップを活用した実践Tips");
    expect(byPath["/tips/pellet-recovery"]).toBe("遠心後のペレットを見失わない方法｜チューブの向きと上清回収のコツ");
    expect(byPath["/tips/pcr-restriction-site"]).toBe("PCRプライマーに制限酵素サイトを追加する方法｜目的の配列に認識部位がない場合のクローニング");
    expect(byPath["/tips/ligation-high-transformation"]).toBe("Ligation highを使ったクローニングの実践例｜ライゲーション後の形質転換と濃縮工程");
    expect(byPath["/tips/bca-pipette-tips"]).toBe("ピペットのチップ交換を減らす小技｜低濃度から高濃度へ順番に分注する");
    expect(SECTIONS.tips.title).toBe("研究室で役立つ実験Tips｜タンパク質実験・SDS-PAGE・遠心操作の小技");
  });
  it("タイトルも重複しない", () => expect(new Set(PAGES.map((p) => p.title)).size).toBe(PAGES.length));
  it("パスとdescriptionが重複しない", () => {
    expect(new Set(PAGES.map((p) => p.path)).size).toBe(PAGES.length);
    expect(new Set(PAGES.map((p) => p.description)).size).toBe(PAGES.length);
  });
});

describe("sitemap / robots(既存設定を維持しつつ新規ページを追加)", () => {
  const urls = sitemap().map((e) => e.url);
  it("先頭は従来どおりトップページ", () => expect(urls[0]).toMatch(/^https?:\/\/.+\/$/));
  it("新規ページがすべて含まれる", () => {
    for (const path of [...PAGES.map((p) => p.path), SECTIONS.guide.path, SECTIONS.tips.path, EXCEL_PAGE.path]) {
      expect(urls.some((u) => u.endsWith(path))).toBe(true);
    }
  });
  it("URLの重複がない", () => expect(new Set(urls).size).toBe(urls.length));
  it("robots は変更なし", () => expect(robots().rules).toMatchObject({ userAgent: "*", allow: "/" }));
});

describe("記事の計算例を既存の計算ロジックで検算", () => {
  it("モル比 計算例①: A 38 kDa 2.0 mg/mL 10 µg、B 80 kDa 4.0 mg/mL、1:2", () => {
    const r = calculate({ a: { mwDa: 38000, concMgPerMl: 2 }, b: { mwDa: 80000, concMgPerMl: 4 }, ratioA: 1, ratioB: 2, base: "A", baseAmount: 10, baseUnit: "ug" });
    if (!r.ok) throw new Error("should be ok");
    expect(r.result.a.pmol / 1000).toBeCloseTo(0.263, 3);   // nmol
    expect(r.result.b.pmol / 1000).toBeCloseTo(0.526, 3);
    expect(r.result.b.massUg).toBeCloseTo(42.1, 1);
    expect(r.result.a.volumeUl).toBeCloseTo(5.0, 5);
    expect(r.result.b.volumeUl).toBeCloseTo(10.5, 1);
    expect(r.result.totalVolumeUl).toBeCloseTo(15.5, 1);
  });
  it("モル比 計算例②: 60量体粒子(25 kDa×60) 15 µg と 50 kDa モノマー、1:30", () => {
    const r = calculate({ a: { mwDa: 25000 * 60, concMgPerMl: 1.5 }, b: { mwDa: 50000, concMgPerMl: 2.5 }, ratioA: 1, ratioB: 30, base: "A", baseAmount: 15, baseUnit: "ug" });
    if (!r.ok) throw new Error("should be ok");
    expect(r.result.a.pmol / 1000).toBeCloseTo(0.010, 6);
    expect(r.result.b.pmol / 1000).toBeCloseTo(0.300, 6);
    expect(r.result.b.massUg).toBeCloseTo(15, 6);
    expect(r.result.a.volumeUl).toBeCloseTo(10.0, 6);
    expect(r.result.b.volumeUl).toBeCloseTo(6.0, 6);
  });
  it("A280 計算例: A=0.5、希釈2倍、ε=50,000、l=1 cm、50,000 Da → 2.0×10⁻⁵ M、1.0 mg/mL; 20 µM×50,000 Da=1.0 mg/mL", () => {
    const c = (0.5 * 2) / (50000 * 1);
    expect(c).toBeCloseTo(2.0e-5, 12);
    expect(c * 50000).toBeCloseTo(1.0, 10);
    expect(20e-6 * 50000).toBeCloseTo(1.0, 10);
    expect(c * 50 * 1000).toBeCloseTo(1.0, 10); // kDa 入力時は ×1000
  });
  it("事前希釈 計算例: 4 mg/mL から 1 µg、10倍希釈", () => {
    expect(1 / 4.0).toBeCloseTo(0.25, 10);
    expect(4.0 / 10).toBeCloseTo(0.4, 10);
    expect(1 / (4 / 10)).toBeCloseTo(2.5, 10);
    expect(2.5 / 10).toBeCloseTo(0.25, 10);       // 原液
    expect(2.5 - 2.5 / 10).toBeCloseTo(2.25, 10); // 希釈Buffer
  });
});
