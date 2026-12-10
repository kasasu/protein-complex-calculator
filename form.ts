import type { AmountUnit, CalcInput, Errors, FieldKey, Side } from "./calc";
import { MW_WARN_HIGH_DA, MW_WARN_LOW_DA, toDa, type MwUnit } from "./molecularWeight";

/** 未入力(empty)と不正入力(invalid)を区別して解釈する */
export type ParsedNumber =
  | { status: "empty" }
  | { status: "invalid"; reason: "format" | "nonpositive" }
  | { status: "ok"; value: number };

const NUMBER_RE = /^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?$/;

export function parseNumberInput(s: string): ParsedNumber {
  const t = s.trim();
  if (t === "") return { status: "empty" };
  if (!NUMBER_RE.test(t)) return { status: "invalid", reason: "format" };
  const v = Number(t);
  if (!Number.isFinite(v)) return { status: "invalid", reason: "format" };
  if (v <= 0) return { status: "invalid", reason: "nonpositive" };
  return { status: "ok", value: v };
}

export interface RawForm {
  mwA: string; concA: string; mwB: string; concB: string;
  ratioA: string; ratioB: string; baseAmount: string; targetVolume: string;
  base: Side; unit: AmountUnit;
  /** 分子量の単位(省略時は kDa) */
  mwUnitA?: MwUnit; mwUnitB?: MwUnit;
}

export interface FormAnalysis {
  /** 不正入力のエラー(入力済みの欄のみ) */
  errors: Errors;
  /** 必須だが未入力の欄(エラーではない) */
  missing: FieldKey[];
  /** 入力は有効だが確認を促す注意(計算は止めない) */
  warnings: Errors;
  /** Da に換算した分子量(有効な入力のみ) */
  mwDa: { A?: number; B?: number };
  /** 全必須項目が正しく入力されているときのみ non-null */
  input: CalcInput | null;
}

const UNIT: Record<FieldKey, string> = {
  mwA: "", mwB: "", concA: "mg/mL", concB: "mg/mL", ratioA: "", ratioB: "",
  baseAmount: "", targetVolume: "µL", form: "",
};

export function analyzeForm(raw: RawForm): FormAnalysis {
  const errors: Errors = {};
  const missing: FieldKey[] = [];
  const warnings: Errors = {};
  const mwDa: { A?: number; B?: number } = {};
  const vals: Partial<Record<FieldKey, number>> = {};

  const read = (key: FieldKey, text: string, required: boolean) => {
    const p = parseNumberInput(text);
    if (p.status === "ok") vals[key] = p.value;
    else if (p.status === "empty") { if (required) missing.push(key); }
    else {
      const unit = key === "baseAmount" ? (raw.unit === "ug" ? "µg" : "pmol") : UNIT[key];
      errors[key] = p.reason === "format"
        ? "数値として読み取れません(例: 50 や 0.5)"
        : `0より大きい数値${unit ? `(${unit})` : ""}を入力してください`;
    }
  };
  // 分子量: 値と単位の組み合わせで検証し、Da に統一して保持する
  const readMw = (key: "mwA" | "mwB", text: string, unit: MwUnit) => {
    const side = key === "mwA" ? "A" : "B";
    const p = parseNumberInput(text);
    if (p.status === "empty") { missing.push(key); return; }
    if (p.status === "invalid") {
      errors[key] = p.reason === "format"
        ? "数値として読み取れません(例: 50 や 0.5)"
        : `0より大きい数値(${unit})を入力してください`;
      return;
    }
    const da = toDa(p.value, unit);
    if (!Number.isFinite(da) || da <= 0) { errors[key] = "値が大きすぎます。単位を確認してください"; return; }
    vals[key] = da; mwDa[side] = da;
    if (da < MW_WARN_LOW_DA) {
      warnings[key] = unit === "Da"
        ? `${da.toLocaleString("ja-JP")} Da は非常に小さい値です。kDaで測った値をDaで入力していませんか?`
        : `${da.toLocaleString("ja-JP", { maximumFractionDigits: 3 })} Da は非常に小さい値です。値と単位を確認してください`;
    } else if (da > MW_WARN_HIGH_DA) {
      warnings[key] = unit === "kDa"
        ? `${p.value.toLocaleString("ja-JP")} kDa は非常に大きい値です。Daで測った値をkDaで入力していませんか?`
        : `${da.toLocaleString("ja-JP")} Da は非常に大きい値です。値と単位を確認してください`;
    }
  };
  readMw("mwA", raw.mwA, raw.mwUnitA ?? "kDa"); read("concA", raw.concA, true);
  readMw("mwB", raw.mwB, raw.mwUnitB ?? "kDa"); read("concB", raw.concB, true);
  read("ratioA", raw.ratioA, true); read("ratioB", raw.ratioB, true);
  read("baseAmount", raw.baseAmount, true);
  read("targetVolume", raw.targetVolume, false); // 任意項目: 空ならエラーでも未入力でもない

  if (Object.keys(errors).length || missing.length) return { errors, missing, warnings, mwDa, input: null };
  return {
    errors, missing, warnings, mwDa,
    input: {
      a: { mwDa: vals.mwA!, concMgPerMl: vals.concA! },
      b: { mwDa: vals.mwB!, concMgPerMl: vals.concB! },
      ratioA: vals.ratioA!, ratioB: vals.ratioB!, base: raw.base,
      baseAmount: vals.baseAmount!, baseUnit: raw.unit, targetVolumeUl: vals.targetVolume,
    },
  };
}
