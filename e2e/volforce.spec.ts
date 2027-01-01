import { expect, test } from "@playwright/test";

test("単曲VFを計算し、PUCのスコアを固定する", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "単曲VF計算を使ってみる" }).click();

  await page.getByLabel("譜面レベル").fill("18.3");
  await page.getByLabel("スコア").fill("9923042");
  await page.getByLabel("クリアメダル").selectOption("EX");
  await page.getByRole("button", { name: "計算する" }).click();
  await expect(page.getByRole("status")).toContainText("38.8");

  await page.getByLabel("クリアメダル").selectOption("PUC");
  await expect(page.getByRole("status")).toBeEmpty();
  await page.getByRole("button", { name: "計算する" }).click();
  await expect(page.getByRole("status")).toContainText("42.2");

  const score = page.getByLabel("スコア");
  await expect(score).toHaveValue("10000000");
  await expect(score).not.toBeEditable();

  await page.getByLabel("クリアメダル").selectOption("EX");
  await expect(score).toBeEditable();
  await expect(score).toHaveValue("9923042");
});
