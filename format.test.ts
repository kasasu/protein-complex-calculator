import { describe, it, expect } from "vitest";
import { formatAdaptive, formatScientific, formatNumber } from "./format";

describe("formatAdaptive", () => {
  it("通常値は従来どおり小数2桁", () => {
    expect(formatAdaptive(74)).toBe("74.00");
    expect(formatAdaptive(1.2345)).toBe("1.23");
    expect(formatNumber(250.4)).toBe("250.4"); // 従来表示(100以上は末尾0を省略)
  });
  it("0.1〜1 は3桁、0.001〜0.1 は4桁", () => {
    expect(formatAdaptive(0.4567)).toBe("0.457");
    expect(formatAdaptive(0.01234)).toBe("0.0123");
    expect(formatAdaptive(0.0012)).toBe("0.0012");
  });
  it("0.001未満は科学表記(0に丸めない)", () => {
    expect(formatAdaptive(0.00042)).toBe("4.20×10⁻⁴");
    expect(formatAdaptive(1.5e-7)).toBe("1.50×10⁻⁷");
    expect(formatScientific(0.000999)).toBe("9.99×10⁻⁴");
  });
  it("正の値が 0 / 0.00 / 0.0000 と表示されない", () => {
    for (const v of [0.4, 0.04, 0.004, 0.0004, 1e-9, 0.00099999]) {
      expect(formatAdaptive(v)).not.toMatch(/^0(\.0+)?$/);
    }
  });
  it("0 と非有限値", () => {
    expect(formatAdaptive(0)).toBe("0");
    expect(formatAdaptive(NaN)).toBe("—");
  });
});
