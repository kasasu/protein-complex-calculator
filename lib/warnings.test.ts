import { describe, it, expect } from "vitest";
import { pipetteLevel, pipetteWarnings } from "./warnings";
import { calculate } from "./calc";

describe("微量分注の警告", () => {
  it("境界値: 1 µL以上は警告なし、1未満は warn、0.2未満は strong", () => {
    expect(pipetteLevel(5)).toBe("none");
    expect(pipetteLevel(1)).toBe("none");
    expect(pipetteLevel(0.999)).toBe("warn");
    expect(pipetteLevel(0.2)).toBe("warn");
    expect(pipetteLevel(0.199)).toBe("strong");
    expect(pipetteLevel(0.001)).toBe("strong");
  });
  it("A・Bそれぞれ個別に判定する", () => {
    const w = pipetteWarnings({ a: { volumeUl: 0.5 }, b: { volumeUl: 0.05 } });
    expect(w).toEqual([
      { protein: "A", level: "warn", volumeUl: 0.5 },
      { protein: "B", level: "strong", volumeUl: 0.05 },
    ]);
    expect(pipetteWarnings({ a: { volumeUl: 3 }, b: { volumeUl: 2 } })).toEqual([]);
  });
  it("calculate の結果(丸め前の値)で判定できる", () => {
    const r = calculate({ a: { mwKDa: 50, concMgPerMl: 100 }, b: { mwKDa: 30, concMgPerMl: 5 },
      ratioA: 1, ratioB: 1, base: "A", baseAmount: 10, baseUnit: "ug" });
    if (!r.ok) throw new Error();
    expect(r.result.a.volumeUl).toBeCloseTo(0.1, 10); // 内部は丸められていない
    expect(pipetteWarnings(r.result)[0]).toMatchObject({ protein: "A", level: "strong" });
  });
});
