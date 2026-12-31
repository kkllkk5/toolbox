import { expect, test } from "vitest";
import { POST } from "./route";

const chart = {
  level: 18,
  score: 10_000_000,
  clear: "PUC",
};

function post(body: string, contentType = "application/json") {
  return POST(
    new Request("http://localhost/api/volforce", {
      method: "POST",
      headers: { "content-type": contentType },
      body,
    }),
  );
}

test("1譜面の入力から単曲VFを返す", async () => {
  const response = await post(
    JSON.stringify(chart),
    "application/json; charset=UTF-8",
  );
  expect(response.status).toBe(200);
  expect(await response.json()).toEqual({ vf: 41.5 });
});

test("JSON以外のContent-Typeを拒否する", async () => {
  const response = await post("{}", "text/plain");
  expect(response.status).toBe(415);
  expect(await response.json()).toEqual({
    error: { code: "UNSUPPORTED_MEDIA_TYPE" },
  });
});

test("壊れたJSONを拒否する", async () => {
  const response = await post("{");
  expect(response.status).toBe(400);
  expect(await response.json()).toEqual({ error: { code: "INVALID_JSON" } });
});

test("配列の入力を拒否する", async () => {
  const response = await post(JSON.stringify([chart]));
  expect(response.status).toBe(400);
  expect(await response.json()).toMatchObject({
    error: { code: "INVALID_INPUT", field: "body" },
  });
});

test.each([
  ["level", { level: 18.01 }],
  ["score", { score: 10_000_001 }],
  ["score", { score: 9_999_999 }],
  ["clear", { clear: "toString" }],
])("行の不正な%sを拒否する", async (field, patch) => {
  const response = await post(JSON.stringify({ ...chart, ...patch }));
  expect(response.status).toBe(400);
  expect(await response.json()).toMatchObject({
    error: { code: "INVALID_INPUT", field },
  });
});
