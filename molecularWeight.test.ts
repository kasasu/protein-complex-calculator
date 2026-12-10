import { describe, it, expect } from "vitest";
import { toDa, daToKDa, MW_WARN_LOW_DA } from "./molecularWeight";
import { calculate, proteinMwDa, type CalcInput, type CalcResult } from "./calc";
import { analyzeForm, type RawForm } from "./form";

const rel = (x: number, y: number) => expect(Math.abs(x - y) / Math.abs(y)).toBeLessThan(1e-12);
const same = (x: CalcResult, y: CalcResult) => {
  for (const k of ["a", "b"] as const) for (const f of ["massUg", "pmol", "volumeUl"] as const) rel(x[k][f], y[k][f]);
  rel(x.totalVolumeUl, y.totalVolumeUl); rel(x.proteinVolumeUl, y.proteinVolumeUl);
};
const ok = (i: CalcInput) => { const r = calculate(i); if (!r.ok) throw new Error(JSON.stringify(r.errors)); return r.result; };

describe("単位変換", () => {
  it("kDa は ×1000、Da はそのまま", () => {
    expect(toDa(50, "kDa")).toBe(50000);
    expect(toDa(50000, "Da")).toBe(50000);
    expect(toDa(0.5, "kDa")).toBe(500);
    expect(daToKDa(66500)).toBe(66.5);
  });
  it("proteinMwDa は mwDa / mwKDa のどちらの指定でも Da を返す", () => {
    expect(proteinMwDa({ mwDa: 30000, concMgPerMl: 1 })).toBe(30000);
    expect(proteinMwDa({ mwKDa: 30, concMgPerMl: 1 })).toBe(30000);
  });
});

describe("Da入力とkDa入力の一致(calculate)", () => {
  const mk = (a: object, b: object): CalcInput => ({ a: { ...a, concMgPerMl: 2 } as never, b: { ...b, concMgPerMl: 5 } as never,
    ratioA: 1, ratioB: 2, base: "A", baseAmount: 100, baseUnit: "ug", targetVolumeUl: 1e6 });
  it("50 kDa = 50000 Da で完全一致(厳密)", () => {
    expect(ok(mk({ mwKDa: 50 }, { mwKDa: 30 }))).toEqual(ok(mk({ mwDa: 50000 }, { mwDa: 30000 })));
  });
  it("小数を含む分子量でも一致(相対誤差 1e-12 未満)", () => {
    for (const kda of [12.345, 66.5, 0.5, 149.9, 1234.567]) {
      same(ok(mk({ mwKDa: kda }, { mwKDa: 30 })), ok(mk({ mwDa: kda * 1000 }, { mwDa: 30000 })));
    }
  });
  it("A基準・B基準・pmol入力でも一致", () => {
    for (const extra of [{ base: "B" as const }, { baseAmount: 500, baseUnit: "pmol" as const }]) {
      same(ok({ ...mk({ mwKDa: 42.5 }, { mwKDa: 17 }), ...extra }), ok({ ...mk({ mwDa: 42500 }, { mwDa: 17000 }), ...extra }));
    }
  });
  it("既存の期待値(50 kDa / 100 µg = 2000 pmol)が Da でも成り立つ", () => {
    const r = ok(mk({ mwDa: 50000 }, { mwDa: 30000 }));
    expect(r.a.pmol).toBeCloseTo(2000); expect(r.b.massUg).toBeCloseTo(120); expect(r.totalVolumeUl).toBe(1e6);
  });
});

const base: RawForm = { mwA: "", concA: "2", mwB: "", concB: "5", ratioA: "1", ratioB: "2", baseAmount: "100", targetVolume: "", base: "A", unit: "ug" };
const run = (r: RawForm) => { const a = analyzeForm(r); if (!a.input) throw new Error(JSON.stringify(a)); return ok(a.input); };

describe("フォーム経由: 単位選択と一致", () => {
  it("kDa入力とDa入力で同じ結果", () => {
    same(run({ ...base, mwA: "50", mwUnitA: "kDa", mwB: "30", mwUnitB: "kDa" }),
         run({ ...base, mwA: "50000", mwUnitA: "Da", mwB: "30000", mwUnitB: "Da" }));
  });
  it("単位省略は kDa(従来動作)", () => {
    same(run({ ...base, mwA: "50", mwB: "30" }), run({ ...base, mwA: "50000", mwUnitA: "Da", mwB: "30", mwUnitB: "kDa" }));
  });
  it("AとBで単位が違っても正しい(A=Da, B=kDa)", () => {
    const a = analyzeForm({ ...base, mwA: "50000", mwUnitA: "Da", mwB: "30", mwUnitB: "kDa" });
    expect(a.mwDa).toEqual({ A: 50000, B: 30000 });
    expect(ok(a.input!).b.massUg).toBeCloseTo(120);
  });
});

describe("フォーム経由: 値と単位の組み合わせのバリデーション", () => {
  it("0・負数・文字列はエラー(単位名が文言に出る)", () => {
    expect(analyzeForm({ ...base, mwA: "0", mwUnitA: "kDa" }).errors.mwA).toContain("kDa");
    expect(analyzeForm({ ...base, mwA: "-5", mwUnitA: "Da" }).errors.mwA).toContain("Da");
    expect(analyzeForm({ ...base, mwA: "abc", mwUnitA: "Da" }).errors.mwA).toBeTruthy();
  });
  it("kDa換算でオーバーフローする値はエラー", () => {
    expect(analyzeForm({ ...base, mwA: "1e306", mwUnitA: "kDa" }).errors.mwA).toBeTruthy();
    expect(analyzeForm({ ...base, mwA: "1e306", mwUnitA: "Da" }).errors.mwA).toBeUndefined();
  });
  it("Daで小さすぎる値は警告(エラーではなく計算は可能)", () => {
    const a = analyzeForm({ ...base, mwA: "50", mwUnitA: "Da", mwB: "30", mwUnitB: "kDa" });
    expect(a.errors.mwA).toBeUndefined();
    expect(a.warnings.mwA).toContain("kDa");
    expect(a.input).not.toBeNull();
  });
  it("kDaで大きすぎる値は警告(Daの入力ミスを示唆)", () => {
    const a = analyzeForm({ ...base, mwA: "50000", mwUnitA: "kDa", mwB: "30", mwUnitB: "kDa" });
    expect(a.warnings.mwA).toContain("Da");
    expect(a.input).not.toBeNull();
  });
  it("同じ分子量でも単位の組み合わせで警告が変わる: 50 kDa は警告なし、50 Da は警告", () => {
    expect(analyzeForm({ ...base, mwA: "50", mwUnitA: "kDa" }).warnings.mwA).toBeUndefined();
    expect(analyzeForm({ ...base, mwA: "50", mwUnitA: "Da" }).warnings.mwA).toBeDefined();
    expect(MW_WARN_LOW_DA).toBe(500);
  });
  it("空欄はエラーでなく未入力", () => {
    const a = analyzeForm({ ...base, mwA: "", mwUnitA: "Da" });
    expect(a.errors.mwA).toBeUndefined(); expect(a.missing).toContain("mwA");
  });
});
