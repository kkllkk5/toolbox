import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import Home from "./page";

test("トップページの見出しを描画する", () => {
  expect(renderToStaticMarkup(Home())).toContain(">My Toolbox</h1>");
});
