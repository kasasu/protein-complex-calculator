/**
 * Protein Complex Calculator - 計算ロジック(UI非依存の純粋関数)
 *
 * 単位の関係:
 *   1 Da = 1 g/mol、1 kDa = 1000 Da(内部計算は Da に統一)
 *   1 µg ÷ 1 Da = 1e6 pmol  (1e-6 g ÷ 1 g/mol = 1e-6 mol)
 *   1 µg ÷ 1 mg/mL = 1 µL   (mg/mL = µg/µL)
 */

export type Side = "A" | "B";
export type AmountUnit = "ug" | "pmol";

/**
 * 分子量は Da(mwDa)で指定するのが基本。後方互換のため kDa(mwKDa)でも指定できる。
 * 内部計算は常に Da に統一される(proteinMwDa)。
 */
export type ProteinInput = { concMgPerMl: number } & (
  | { mwDa: number; mwKDa?: never }
  | { mwKDa: number; mwDa?: never }
);

/** ProteinInput の分子量を Da で返す(kDa 指定なら ×1000) */
export function proteinMwDa(p: ProteinInput): number {
  return p.mwDa !== undefined ? p.mwDa : (p.mwKDa as number) * 1000;
}

export interface CalcInput {
  a: ProteinInput;
  b: ProteinInput;
  /** モル比 A : B */
  ratioA: number;
  ratioB: number;
  base: Side;
  baseAmount: number;
  baseUnit: AmountUnit;
  /** 任意: 目標最終液量(µL) */
  targetVolumeUl?: number;
}

export interface ProteinResult { massUg: number; pmol: number; volumeUl: number }
export interface CalcResult {
  a: ProteinResult;
  b: ProteinResult;
  proteinVolumeUl: number;
  bufferUl: number | null;
  totalVolumeUl: number;
}

export type FieldKey =
  | "mwA" | "concA" | "mwB" | "concB" | "ratioA" | "ratioB" | "baseAmount" | "targetVolume" | "form";
export type Errors = Partial<Record<FieldKey, string>>;

/** µg と Da から pmol。 1 µg ÷ 1 Da = 1e6 pmol */
export const massUgToPmolDa = (massUg: number, mwDa: number) => (massUg / mwDa) * 1e6;
export const pmolToMassUgDa = (pmol: number, mwDa: number) => (pmol * mwDa) / 1e6;
/** kDa 版(既存API・後方互換)。 µg/kDa = nmol */
export const massUgToPmol = (massUg: number, mwKDa: number) => massUgToPmolDa(massUg, mwKDa * 1000);
export const pmolToMassUg = (pmol: number, mwKDa: number) => pmolToMassUgDa(pmol, mwKDa * 1000);
/** 添加体積(µL) = 質量(µg) ÷ 濃度(mg/mL) */
export const massToVolumeUl = (massUg: number, concMgPerMl: number) => massUg / concMgPerMl;

const isPositive = (v: number) => Number.isFinite(v) && v > 0;

export function validate(i: CalcInput): Errors {
  const e: Errors = {};
  const need = (ok: boolean, key: FieldKey, msg: string) => { if (!ok && !e[key]) e[key] = msg; };
  need(isPositive(proteinMwDa(i.a)), "mwA", "分子量は0より大きい数値で入力してください");
  need(isPositive(i.a.concMgPerMl), "concA", "濃度は0より大きい数値(mg/mL)で入力してください");
  need(isPositive(proteinMwDa(i.b)), "mwB", "分子量は0より大きい数値で入力してください");
  need(isPositive(i.b.concMgPerMl), "concB", "濃度は0より大きい数値(mg/mL)で入力してください");
  need(isPositive(i.ratioA), "ratioA", "モル比は0より大きい数値で入力してください");
  need(isPositive(i.ratioB), "ratioB", "モル比は0より大きい数値で入力してください");
  need(isPositive(i.baseAmount), "baseAmount", `使用量は0より大きい数値(${i.baseUnit === "ug" ? "µg" : "pmol"})で入力してください`);
  if (i.targetVolumeUl !== undefined && !(Number.isFinite(i.targetVolumeUl) && i.targetVolumeUl > 0)) {
    e.targetVolume = "目標液量は0より大きい数値(µL)で入力してください";
  }
  return e;
}

export function calculate(i: CalcInput): { ok: true; result: CalcResult } | { ok: false; errors: Errors } {
  const errors = validate(i);
  if (Object.keys(errors).length) return { ok: false, errors };

  const baseP = i.base === "A" ? i.a : i.b;
  const basePmol = i.baseUnit === "ug" ? massUgToPmolDa(i.baseAmount, proteinMwDa(baseP)) : i.baseAmount;

  // 基準側を比の値で割り、もう一方に相手側の比を掛ける
  const unitPmol = basePmol / (i.base === "A" ? i.ratioA : i.ratioB);
  const pmolA = unitPmol * i.ratioA;
  const pmolB = unitPmol * i.ratioB;

  const build = (pmol: number, p: ProteinInput): ProteinResult => {
    const massUg = pmolToMassUgDa(pmol, proteinMwDa(p));
    return { massUg, pmol, volumeUl: massToVolumeUl(massUg, p.concMgPerMl) };
  };
  const a = build(pmolA, i.a);
  const b = build(pmolB, i.b);
  const proteinVolumeUl = a.volumeUl + b.volumeUl;

  let bufferUl: number | null = null;
  let totalVolumeUl = proteinVolumeUl;
  if (i.targetVolumeUl !== undefined) {
    bufferUl = i.targetVolumeUl - proteinVolumeUl;
    if (bufferUl < 0) {
      return { ok: false, errors: { targetVolume:
        `タンパク質の添加体積だけで ${proteinVolumeUl.toFixed(2)} µL となり、目標液量を超えます。濃度の高い原液を使うか、使用量を減らしてください` } };
    }
    totalVolumeUl = i.targetVolumeUl;
  }
  return { ok: true, result: { a, b, proteinVolumeUl, bufferUl, totalVolumeUl } };
}
