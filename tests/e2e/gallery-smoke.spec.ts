import { expect, test } from "@playwright/test";

test("loads gallery heading and cards", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "The Infinite Sanctuary" })).toBeVisible();
  await expect(page.getByRole("img").first()).toBeVisible();
});
