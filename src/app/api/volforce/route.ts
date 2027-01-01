import { calculateChartVfFromInput } from "@/modules/sdvx/volforce/server";

/**
 * SOUND VOLTEX ∇ の譜面リザルトを受け取り、譜面ごとのVFと合計VFを返す。
 * 入力項目、制約、成功・エラー時の出力は docs/volforce-api.md を参照。
 */
export async function POST(request: Request) {
  const contentType = request.headers
    .get("content-type")
    ?.split(";")[0]
    .trim()
    .toLowerCase();
  if (contentType !== "application/json") {
    return Response.json(
      { error: { code: "UNSUPPORTED_MEDIA_TYPE" } },
      { status: 415 },
    );
  }

  let input: unknown;
  try {
    input = await request.json();
  } catch {
    return Response.json({ error: { code: "INVALID_JSON" } }, { status: 400 });
  }

  const { data, issue } = calculateChartVfFromInput(input);
  if (issue) {
    return Response.json(
      { error: { code: "INVALID_INPUT", ...issue } },
      { status: 400 },
    );
  }

  return Response.json(data);
}
