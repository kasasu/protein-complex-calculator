import { describe, it, expect } from "vitest";
import { calculate, massUgToPmol, pmolToMassUg, massToVolumeUl, type CalcInput } from "./calc";

const base: CalcInput = {
  a: { mwKDa: 50, concMgPerMl: 2 }, b: { mwKDa: 30, concMgPerMl: 5 },
  ratioA: 1, ratioB: 2, base: "A", baseAmount: 100, baseUnit: "ug",
};

describe("単位変換", () => {
  it("100 µg / 50 kDa = 2000 pmol", () => expect(massUgToPmol(100, 50)).toBeCloseTo(2000));
  it("pmol↔µg が往復で一致", () => expect(pmolToMassUg(massUgToPmol(37, 42.5), 42.5)).toBeCloseTo(37));
  it("20 µg / 2 mg/mL = 10 µL", () => expect(massToVolumeUl(20, 2)).toBeCloseTo(10));
});

describe("calculate", () => {
  it("A基準 1:2 — Aが100 µgなら Bは 2000×2=4000 pmol = 120 µg", () => {
    const r = calculate(base);
    if (!r.ok) throw new Error("should be ok");
    expect(r.result.a.pmol).toBeCloseTo(2000);
    expect(r.result.b.pmol).toBeCloseTo(4000);
    expect(r.result.b.massUg).toBeCloseTo(120);
    expect(r.result.a.volumeUl).toBeCloseTo(50);
    expect(r.result.b.volumeUl).toBeCloseTo(24);
    expect(r.result.totalVolumeUl).toBeCloseTo(74);
  });
  it("B基準: B=60 µg(2000 pmol) 比1:2 → A=1000 pmol=50 µg", () => {
    const r = calculate({ ...base, base: "B", baseAmount: 60 });
    if (!r.ok) throw new Error();
    expect(r.result.b.pmol).toBeCloseTo(2000);
    expect(r.result.a.pmol).toBeCloseTo(1000);
    expect(r.result.a.massUg).toBeCloseTo(50);
  });
  it("基準を pmol で入力できる", () => {
    const r = calculate({ ...base, baseAmount: 500, baseUnit: "pmol" });
    if (!r.ok) throw new Error();
    expect(r.result.a.massUg).toBeCloseTo(25);
    expect(r.result.b.pmol).toBeCloseTo(1000);
  });
  it("比が 2:3 でも基準側が入力値と一致", () => {
    const r = calculate({ ...base, ratioA: 2, ratioB: 3, baseAmount: 400, baseUnit: "pmol" });
    if (!r.ok) throw new Error();
    expect(r.result.a.pmol).toBeCloseTo(400);
    expect(r.result.b.pmol).toBeCloseTo(600);
  });
  it("目標液量があればバッファー量を返す", () => {
    const r = calculate({ ...base, targetVolumeUl: 100 });
    if (!r.ok) throw new Error();
    expect(r.result.bufferUl).toBeCloseTo(26);
    expect(r.result.totalVolumeUl).toBe(100);
  });
  it("目標液量が足りなければエラー", () => {
    const r = calculate({ ...base, targetVolumeUl: 50 });
    expect(r.ok).toBe(false);
  });
  it("0・負数・NaNはエラー", () => {
    for (const bad of [0, -1, NaN]) {
      const r = calculate({ ...base, a: { mwKDa: bad, concMgPerMl: 2 } });
      expect(r.ok).toBe(false);
      if (!r.ok) expect(r.errors.mwA).toBeTruthy();
    }
  });
});
