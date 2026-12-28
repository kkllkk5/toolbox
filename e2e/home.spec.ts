import { expect, test } from "@playwright/test";

test("トップページにアクセスできる", async ({ page }) => {
  await page.goto("/");
  const heading = page.getByRole("heading", { level: 1, name: "My Toolbox" });
  await expect(heading).toBeVisible();
  await expect(heading).toHaveCSS("font-weight", "700");
  const tools = page.getByRole("list", { name: "ツール一覧" });
  await expect(tools.getByRole("listitem")).toHaveCount(6);
  await expect(tools.getByRole("link")).toHaveCount(1);

  for (const [width, columns] of [
    [390, 1],
    [768, 2],
    [1280, 3],
  ]) {
    await page.setViewportSize({ width, height: 850 });
    await expect(tools).toHaveCSS(
      "grid-template-columns",
      new RegExp(`^(?:[\\d.]+px ?){${columns}}$`),
    );
  }
});

test("トップページからテストツールへ移動できる", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "テストツールを使ってみる" }).click();
  await expect(page).toHaveURL(/\/tools\/test$/);
  await expect(
    page.getByRole("heading", { level: 1, name: "テストツール" }),
  ).toBeVisible();
});
