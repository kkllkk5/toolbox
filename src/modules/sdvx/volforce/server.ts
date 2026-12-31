import {
  calculateChartVf,
  clearCoefficients,
  levelScale,
  maxScore,
  type ChartInput,
} from "./calculate-volforce";

// 申告できる譜面レベルの範囲。小数の桁数はlevelScaleで検証する。
const minChartLevel = 1;
const maxChartLevel = 20.9;

type InputIssue = {
  field: string;
  message: string;
};

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isClear(value: unknown): value is ChartInput["clear"] {
  return typeof value === "string" && Object.hasOwn(clearCoefficients, value);
}

function parseChart(value: unknown): ChartInput | InputIssue {
  if (!isObject(value)) {
    return {
      field: "body",
      message: "譜面の入力はオブジェクトで指定してください。",
    };
  }

  const { level, score, clear } = value;

  if (
    typeof level !== "number" ||
    !Number.isInteger(level * levelScale) ||
    level < minChartLevel ||
    level > maxChartLevel
  ) {
    return {
      field: "level",
      message: `${minChartLevel}〜${maxChartLevel}の範囲で小数第1位まで指定してください。`,
    };
  }

  if (
    typeof score !== "number" ||
    !Number.isInteger(score) ||
    score < 0 ||
    score > maxScore
  ) {
    return {
      field: "score",
      message: `0〜${maxScore}の整数で指定してください。`,
    };
  }

  if (!isClear(clear)) {
    return {
      field: "clear",
      message: "PUC、UC、MXV、EX、CLEAR、CRASHのいずれかを指定してください。",
    };
  }

  if (clear === "PUC" && score !== maxScore) {
    return {
      field: "score",
      message: `PUCのスコアは${maxScore}を指定してください。`,
    };
  }

  return {
    levelTenths: level * levelScale,
    score,
    clear,
  };
}

export function calculateChartVfFromInput(input: unknown) {
  const chartInput = parseChart(input);
  if ("field" in chartInput) {
    return { issue: chartInput };
  }

  return { data: { vf: calculateChartVf(chartInput) } };
}
