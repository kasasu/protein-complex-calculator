/** 分子量の単位とDa換算。内部計算はすべて Da に統一する。 */
export type MwUnit = "Da" | "kDa";

/** 入力値を Da に変換する。kDa は ×1000、Da はそのまま(丸めない)。 */
export const toDa = (value: number, unit: MwUnit): number => (unit === "kDa" ? value * 1000 : value);
export const daToKDa = (da: number): number => da / 1000;

/** 一般的なタンパク質・複合体として想定外になりやすい範囲(警告のみ。計算は止めない) */
export const MW_WARN_LOW_DA = 500;
export const MW_WARN_HIGH_DA = 5_000_000;
