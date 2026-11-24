import { test, expect } from "@playwright/test";

test.describe("Site Smoke Tests", () => {
  test("Loads Arabic homepage and checks title & RTL direction", async ({ page }) => {
    const response = await page.goto("/");
    expect(response?.status()).toBe(200);

    await expect(page).toHaveTitle(/Daly Dev/);
    const htmlDir = await page.locator("html").getAttribute("dir");
    expect(htmlDir).toBe("rtl");

    // Check no uncaught console errors
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));
    expect(errors.length).toBe(0);
  });

  test("Loads English homepage and checks title & LTR direction", async ({ page }) => {
    const response = await page.goto("/en");
    expect(response?.status()).toBe(200);

    await expect(page).toHaveTitle(/Daly Dev/);
    const htmlDir = await page.locator("html").getAttribute("dir");
    expect(htmlDir).toBe("ltr");
  });
});
