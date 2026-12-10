/** 表示専用のフォーマット関数。計算内部の値は一切変更しない(文字列を返すだけ)。 */

/** 従来の表示(1以上の値に使用): 最大 maxDigits 桁、100未満は最低 min(maxDigits,2) 桁 */
export function formatNumber(v: number, maxDigits = 2): string {
  return v.toLocaleString("ja-JP", {
    maximumFractionDigits: maxDigits,
    minimumFractionDigits: v >= 100 ? 0 : Math.min(maxDigits, 2),
  });
}

const SUP: Record<string, string> = { "-": "⁻", "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹" };

/** 1e-4 → "1.00×10⁻⁴" */
export function formatScientific(v: number): string {
  const [m, e] = v.toExponential(2).split("e");
  return `${m}×10${e.replace("+", "").split("").map((c) => SUP[c] ?? c).join("")}`;
}

/**
 * 値の大きさに応じて桁数を変える表示:
 *   1以上        : 従来どおり(既定 小数2桁)
 *   0.1以上1未満 : 小数3桁
 *   0.001以上0.1未満: 小数4桁
 *   0.001未満    : 科学表記(例 4.20×10⁻⁴)
 * 0 は "0"。正の微小値が "0" や "0.00" と表示されることはない。
 */
export function formatAdaptive(v: number, normalDigits = 2): string {
  if (!Number.isFinite(v)) return "—";
  if (v === 0) return "0";
  const a = Math.abs(v);
  if (a >= 1) return formatNumber(v, normalDigits);
  if (a >= 0.1) return v.toFixed(3);
  if (a >= 0.001) return v.toFixed(4);
  return formatScientific(v);
}
