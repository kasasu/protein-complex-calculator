import type { Locale } from "./i18n";

/** 計算・入力検証が返すメッセージ。UI 文言(i18n.ts)とは別に、ロケール毎に差し替える。 */
export interface Msg {
  /** toLocaleString に渡す数値ロケール */
  numLocale: string;
  notANumber: string;
  positive: (unit: string) => string;
  mwTooLarge: string;
  mwLowFromDa: (da: string) => string;
  mwLowOther: (da: string) => string;
  mwHighFromKDa: (v: string) => string;
  mwHighOther: (da: string) => string;
  mwPositive: string;
  concPositive: string;
  ratioPositive: string;
  amountPositive: (unit: string) => string;
  targetPositive: string;
  overTarget: (volumeUl: string) => string;
}

const ja: Msg = {
  numLocale: "ja-JP",
  notANumber: "数値として読み取れません(例: 50 や 0.5)",
  positive: (unit) => `0より大きい数値${unit ? `(${unit})` : ""}を入力してください`,
  mwTooLarge: "値が大きすぎます。単位を確認してください",
  mwLowFromDa: (da) => `${da} Da は非常に小さい値です。kDaで測った値をDaで入力していませんか?`,
  mwLowOther: (da) => `${da} Da は非常に小さい値です。値と単位を確認してください`,
  mwHighFromKDa: (v) => `${v} kDa は非常に大きい値です。Daで測った値をkDaで入力していませんか?`,
  mwHighOther: (da) => `${da} Da は非常に大きい値です。値と単位を確認してください`,
  mwPositive: "分子量は0より大きい数値で入力してください",
  concPositive: "濃度は0より大きい数値(mg/mL)で入力してください",
  ratioPositive: "モル比は0より大きい数値で入力してください",
  amountPositive: (unit) => `使用量は0より大きい数値(${unit})で入力してください`,
  targetPositive: "目標液量は0より大きい数値(µL)で入力してください",
  overTarget: (v) =>
    `タンパク質の添加体積だけで ${v} µL となり、目標液量を超えます。濃度の高い原液を使うか、使用量を減らしてください`,
};

const en: Msg = {
  numLocale: "en-US",
  notANumber: "Not a number (e.g. 50 or 0.5)",
  positive: (unit) => `Enter a number greater than 0${unit ? ` (${unit})` : ""}`,
  mwTooLarge: "This value is too large. Please check the unit",
  mwLowFromDa: (da) => `${da} Da is very small. Did you enter a value measured in kDa as Da?`,
  mwLowOther: (da) => `${da} Da is very small. Please check the value and the unit`,
  mwHighFromKDa: (v) => `${v} kDa is very large. Did you enter a value measured in Da as kDa?`,
  mwHighOther: (da) => `${da} Da is very large. Please check the value and the unit`,
  mwPositive: "Enter a molecular weight greater than 0",
  concPositive: "Enter a concentration greater than 0 (mg/mL)",
  ratioPositive: "Enter a molar ratio greater than 0",
  amountPositive: (unit) => `Enter an amount greater than 0 (${unit})`,
  targetPositive: "Enter a target final volume greater than 0 (µL)",
  overTarget: (v) =>
    `The proteins alone come to ${v} µL, which exceeds the target final volume. Use a more concentrated stock, or reduce the amount`,
};

export const MSG: Record<Locale, Msg> = { ja, en };
