import { describe, it, expect } from "vitest";
import { parseNumberInput, analyzeForm, type RawForm } from "./form";
import { calculate } from "./calc";

const empty: RawForm = { mwA: "", concA: "", mwB: "", concB: "", ratioA: "1", ratioB: "1",
  baseAmount: "", targetVolume: "", base: "A", unit: "ug" };
const full: RawForm = { ...empty, mwA: "50", concA: "2", mwB: "30", concB: "5", ratioA: "1", ratioB: "2", baseAmount: "100" };

describe("parseNumberInput", () => {
  it("空は empty、空白のみも empty", () => {
    expect(parseNumberInput("")).toEqual({ status: "empty" });
    expect(parseNumberInput("  ")).toEqual({ status: "empty" });
  });
  it("正の数・小数・指数表記は ok", () => {
    expect(parseNumberInput("50")).toEqual({ status: "ok", value: 50 });
    expect(parseNumberInput("0.5")).toEqual({ status: "ok", value: 0.5 });
    expect(parseNumberInput("1e-3")).toEqual({ status: "ok", value: 0.001 });
  });
  it("文字列・記号は format エラー、0・負数は nonpositive", () => {
    for (const s of ["abc", "-", "1.2.3", "0x10", "1,5", "Infinity"]) {
      expect(parseNumberInput(s)).toEqual({ status: "invalid", reason: "format" });
    }
    expect(parseNumberInput("0")).toEqual({ status: "invalid", reason: "nonpositive" });
    expect(parseNumberInput("-5")).toEqual({ status: "invalid", reason: "nonpositive" });
  });
});

describe("analyzeForm", () => {
  it("何も入力していなくてもエラーは出ず、必須項目は missing になる", () => {
    const a = analyzeForm(empty);
    expect(a.errors).toEqual({});
    expect(a.missing).toEqual(["mwA", "concA", "mwB", "concB", "baseAmount"]);
    expect(a.input).toBeNull();
  });
  it("目標液量だけ入力: 正しければエラーなし(他は未入力扱い)", () => {
    const a = analyzeForm({ ...empty, targetVolume: "100" });
    expect(a.errors).toEqual({});
    expect(a.missing.length).toBeGreaterThan(0);
  });
  it("目標液量だけ入力: 不正ならその欄だけエラー(他の欄にエラーは出ない)", () => {
    const a = analyzeForm({ ...empty, targetVolume: "abc" });
    expect(Object.keys(a.errors)).toEqual(["targetVolume"]);
    const b = analyzeForm({ ...empty, targetVolume: "-3" });
    expect(b.errors.targetVolume).toContain("0より大きい");
  });
  it("入力途中: 入力済みの不正欄のみエラー、未入力欄はエラーにしない", () => {
    const a = analyzeForm({ ...empty, mwA: "5x" });
    expect(Object.keys(a.errors)).toEqual(["mwA"]);
    expect(a.missing).not.toContain("mwA");
  });
  it("全項目が正しければ CalcInput を返し、calculate と整合する", () => {
    const a = analyzeForm({ ...full, targetVolume: "100" });
    expect(a.input).not.toBeNull();
    const r = calculate(a.input!);
    expect(r.ok && r.result.b.massUg).toBeCloseTo(120);
    expect(r.ok && r.result.bufferUl).toBeCloseTo(26);
  });
  it("目標液量が空なら targetVolumeUl は undefined(任意項目)", () => {
    expect(analyzeForm(full).input?.targetVolumeUl).toBeUndefined();
  });
  it("pmol 単位のエラー文言に単位が出る", () => {
    expect(analyzeForm({ ...full, baseAmount: "0", unit: "pmol" }).errors.baseAmount).toContain("pmol");
  });
});
