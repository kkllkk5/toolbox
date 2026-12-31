// 通常スコアの満点。スコアを満点に対する比率に換算するときにも使う。
export const maxScore = 10_000_000;
// 譜面レベルの小数第1位を整数で保持する倍率。例としてLv18.3は183。
export const levelScale = 10;

// グレード係数とクリア係数を100倍の整数で保持する倍率。
const coefficientScale = 100;
// ∇の計算式で、譜面レベルに掛けて単曲FORCEの尺度に換算する倍率。
const forceMultiplier = 20;
// 整数のFORCEを小数第1位までの単曲VFに換算する除数。
const chartVfDivisor = 10;

// グレードごとの最低スコアと係数（例として105は1.05）。高いグレードから判定する。
const grades = [
  { minScore: 9_900_000, coefficient: 105 }, // S
  { minScore: 9_800_000, coefficient: 102 }, // AAA+
  { minScore: 9_700_000, coefficient: 100 }, // AAA
  { minScore: 9_500_000, coefficient: 97 }, // AA+
  { minScore: 9_300_000, coefficient: 94 }, // AA
  { minScore: 9_000_000, coefficient: 91 }, // A+
  { minScore: 8_700_000, coefficient: 88 }, // A
  { minScore: 7_500_000, coefficient: 85 }, // B
  { minScore: 6_500_000, coefficient: 82 }, // C
];

// クリアメダルごとの係数（例としてEXの102は1.02）。
export const clearCoefficients = {
  PUC: 110,
  UC: 106,
  MXV: 104,
  EX: 102,
  CLEAR: 100,
  CRASH: 50,
} as const;

export type ChartInput = {
  levelTenths: number;
  score: number;
  clear: keyof typeof clearCoefficients;
};

export function calculateChartVf({ levelTenths, score, clear }: ChartInput) {
  // Cの最低スコアにも届かない場合はD（係数0.80）を適用する。
  const gradeCoefficient =
    grades.find(({ minScore }) => score >= minScore)?.coefficient ?? 80;

  // レベルと両係数を整数のまま掛け、満点と各倍率で割ってから切り捨てる。
  const chartForce = Math.floor(
    (levelTenths *
      score *
      gradeCoefficient *
      clearCoefficients[clear] *
      forceMultiplier) /
      (maxScore * levelScale * coefficientScale ** 2),
  );
  return chartForce / chartVfDivisor;
}
