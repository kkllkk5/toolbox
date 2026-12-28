import { expect, test } from "@playwright/test";

test("トップページにアクセスできる", async ({ page }) => {
  await page.goto("/");
  const heading = page.getByRole("heading", { level: 1, name: "My Toolbox" });
  await expect(heading).toBeVisible();
  await expect(heading).toHaveCSS("font-weight", "700");
});
