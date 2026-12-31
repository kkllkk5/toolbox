import { expect, test } from "vitest";
import { calculateChartVf, type ChartInput } from "./calculate-volforce";

const example: ChartInput = {
  levelTenths: 183,
  score: 9_923_042,
  clear: "EX",
};

test("公開資料のLv18.3の入力から単曲VFを求める", () => {
  expect(calculateChartVf(example)).toBe(38.8);
});

test("グレード境界の1点前と境界で係数が切り替わる", () => {
  expect(calculateChartVf({ ...example, score: 9_899_999 })).toBe(37.6);
  expect(calculateChartVf({ ...example, score: 9_900_000 })).toBe(38.8);
});

test("ちょうど整数になる境界で切り捨て結果がずれない", () => {
  expect(
    calculateChartVf({
      ...example,
      levelTenths: 200,
      score: 10_000_000,
      clear: "PUC",
    }),
  ).toBe(46.2);
});

test("スコアが0点なら単曲VFは0になる", () => {
  expect(calculateChartVf({ ...example, score: 0, clear: "CRASH" })).toBe(0);
});
