/** 微量分注の警告。あくまで一般的な目安で、実際の可否は使用するピペットの性能に依存する。 */
export const WARN_BELOW_UL = 1;
export const STRONG_WARN_BELOW_UL = 0.2;

export type PipetteLevel = "none" | "warn" | "strong";
export interface PipetteWarning { protein: "A" | "B"; level: Exclude<PipetteLevel, "none">; volumeUl: number }

export function pipetteLevel(volumeUl: number): PipetteLevel {
  if (!Number.isFinite(volumeUl)) return "none";
  if (volumeUl < STRONG_WARN_BELOW_UL) return "strong";
  if (volumeUl < WARN_BELOW_UL) return "warn";
  return "none";
}

export function pipetteWarnings(r: { a: { volumeUl: number }; b: { volumeUl: number } }): PipetteWarning[] {
  const out: PipetteWarning[] = [];
  for (const [protein, v] of [["A", r.a.volumeUl], ["B", r.b.volumeUl]] as const) {
    const level = pipetteLevel(v);
    if (level !== "none") out.push({ protein, level, volumeUl: v });
  }
  return out;
}
