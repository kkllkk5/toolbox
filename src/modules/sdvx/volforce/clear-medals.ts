// キーはAPIに送る識別子。係数は計算時に使う100倍の整数（EXの102は1.02）。
export const clearMedals = {
  PUC: { label: "PUC", coefficient: 110 },
  UC: { label: "UC", coefficient: 106 },
  MXV: { label: "MAXXIVE", coefficient: 104 },
  EX: { label: "EXCESSIVE", coefficient: 102 },
  CLEAR: { label: "EFFECTIVE", coefficient: 100 },
  CRASH: { label: "CRASH", coefficient: 50 },
} as const;

export type ClearMedal = keyof typeof clearMedals;

export function isClearMedal(value: unknown): value is ClearMedal {
  return typeof value === "string" && Object.hasOwn(clearMedals, value);
}
