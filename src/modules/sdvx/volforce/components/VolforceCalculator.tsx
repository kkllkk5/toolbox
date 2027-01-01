"use client";

import { useState, type FormEvent } from "react";
import { maxScore } from "../calculate-volforce";
import { clearMedals, isClearMedal, type ClearMedal } from "../clear-medals";

const inputClassName =
  "w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-700";

type Calculation =
  | { status: "idle" | "pending" }
  | { status: "success"; vf: number }
  | { status: "error"; message: string };

export function VolforceCalculator() {
  const [calculation, setCalculation] = useState<Calculation>({
    status: "idle",
  });
  const [score, setScore] = useState("");
  const [clear, setClear] = useState<ClearMedal | "">("");
  const isPuc = clear === "PUC";
  const pending = calculation.status === "pending";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending || !clear) return;

    const form = new FormData(event.currentTarget);
    setCalculation({ status: "pending" });

    try {
      const response = await fetch("/api/volforce", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          level: Number(form.get("level")),
          score: Number(form.get("score")),
          clear,
        }),
      });
      const result: { vf?: unknown; error?: { message?: unknown } } =
        await response.json();

      const vf = result?.vf;
      if (!response.ok || typeof vf !== "number" || !Number.isFinite(vf)) {
        const message = result?.error?.message;
        setCalculation({
          status: "error",
          message:
            typeof message === "string"
              ? message
              : "計算できませんでした。時間をおいて再度お試しください。",
        });
        return;
      }

      setCalculation({ status: "success", vf });
    } catch {
      setCalculation({
        status: "error",
        message:
          "計算結果を取得できませんでした。時間をおいて再度お試しください。",
      });
    }
  }

  return (
    <div className="mt-6 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
      <form
        onSubmit={handleSubmit}
        onChange={() => setCalculation({ status: "idle" })}
      >
        <fieldset
          disabled={pending}
          aria-label="譜面リザルト"
          className="grid gap-5"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="level"
                className="mb-1.5 block text-sm font-semibold"
              >
                譜面レベル
              </label>
              <input
                id="level"
                name="level"
                type="number"
                min="1"
                max="20.9"
                step="0.1"
                inputMode="decimal"
                placeholder="18.3"
                required
                aria-describedby="level-hint"
                className={inputClassName}
              />
              <p id="level-hint" className="mt-1 text-xs text-slate-600">
                1〜20.9（小数第1位まで）
              </p>
            </div>
            <div>
              <label
                htmlFor="score"
                className="mb-1.5 block text-sm font-semibold"
              >
                スコア
              </label>
              <input
                id="score"
                name="score"
                type="number"
                min="0"
                max={maxScore}
                step="1"
                inputMode="numeric"
                placeholder="9923042"
                value={isPuc ? maxScore : score}
                onChange={(event) => setScore(event.target.value)}
                readOnly={isPuc}
                required
                aria-describedby="score-hint"
                className={`${inputClassName} read-only:bg-slate-100`}
              />
              <p id="score-hint" className="mt-1 text-xs text-slate-600">
                {isPuc ? "PUCは10,000,000点固定" : "0〜10,000,000（整数）"}
              </p>
            </div>
          </div>
          <div>
            <label
              htmlFor="clear"
              className="mb-1.5 block text-sm font-semibold"
            >
              クリアメダル
            </label>
            <select
              id="clear"
              name="clear"
              required
              value={clear}
              onChange={(event) => {
                const value = event.target.value;
                setClear(isClearMedal(value) ? value : "");
              }}
              className={inputClassName}
            >
              <option value="" disabled>
                選択してください
              </option>
              {Object.entries(clearMedals).map(([value, { label }]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </div>
          <button
            type="submit"
            className="rounded-xl bg-cyan-800 px-5 py-2.5 font-semibold text-white hover:bg-cyan-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-700 disabled:opacity-60 sm:justify-self-start"
          >
            {pending ? "計算中…" : "計算する"}
          </button>
        </fieldset>
      </form>
      <div role="status" aria-atomic="true">
        {calculation.status === "success" && (
          <div className="mt-6 rounded-xl bg-cyan-50 px-5 py-4 text-cyan-950">
            <div className="text-sm font-medium">単曲VF</div>
            <div className="mt-1 text-3xl font-bold tabular-nums">
              {calculation.vf.toFixed(1)}
            </div>
          </div>
        )}
      </div>
      {calculation.status === "error" && (
        <p role="alert" className="mt-4 text-sm text-rose-800">
          {calculation.message}
        </p>
      )}
    </div>
  );
}
