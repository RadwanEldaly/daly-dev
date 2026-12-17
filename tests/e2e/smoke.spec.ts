import { test, expect, type Locator, type Page } from "@playwright/test";

async function expectVisibleAndUncovered(page: Page, target: Locator) {
  await target.evaluate((element) => element.scrollIntoView({ block: "center", behavior: "instant" }));
  await expect.poll(() => target.evaluate((element) => {
    const rect = element.getBoundingClientRect();
    const x = Math.min(innerWidth - 1, Math.max(0, rect.left + rect.width / 2));
    const y = Math.min(innerHeight - 1, Math.max(0, rect.top + rect.height / 2));
    const hit = document.elementFromPoint(x, y);
    const opacity = Number.parseFloat(getComputedStyle(element).opacity || "1");
    return {
      inViewport: rect.bottom > 0 && rect.top < innerHeight && rect.right > 0 && rect.left < innerWidth,
      uncovered: Boolean(hit && (hit === element || element.contains(hit))),
      visible: getComputedStyle(element).visibility === "visible" && opacity > 0.05,
    };
  }), { message: "content endpoint should be visible and not covered by a later panel" })
    .toEqual({ inViewport: true, uncovered: true, visible: true });
}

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

  test("keeps the stacked home panels reachable at requested viewport widths", async ({ page }) => {
    test.setTimeout(180_000);
    for (const viewport of [{ width: 390, height: 844 }, { width: 768, height: 900 }, { width: 1440, height: 900 }]) {
      for (const route of ["/", "/en"]) {
        await page.setViewportSize(viewport);
        await page.goto(route);
        await page.locator("#projects").waitFor();

        const layout = await page.evaluate(() => {
          const grid = document.querySelector<HTMLElement>("#projects .grid-cols-2");
          const panels = Array.from(document.querySelectorAll<HTMLElement>(".home-panel"));
          const footer = document.querySelector("footer");
          return {
            viewportWidth: window.innerWidth,
            viewportHeight: window.innerHeight,
            documentWidth: document.documentElement.scrollWidth,
            columns: grid ? getComputedStyle(grid).gridTemplateColumns.split(" ").length : 0,
            folderCount: grid?.querySelectorAll("button").length ?? 0,
            panels: panels.map((panel) => ({
              position: getComputedStyle(panel).position,
              top: Number.parseFloat(getComputedStyle(panel).top),
              height: panel.getBoundingClientRect().height,
              zIndex: Number(getComputedStyle(panel).zIndex),
            })),
            footerExists: Boolean(footer),
          };
        });

        expect(layout.documentWidth).toBeLessThanOrEqual(layout.viewportWidth);
        expect(layout.folderCount).toBe(4);
        expect(layout.columns).toBe(viewport.width < 1024 ? 2 : 4);
        expect(layout.panels).toHaveLength(10);
        expect(layout.panels.map((panel) => panel.zIndex)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
        expect(layout.panels.every((panel) => panel.position === "sticky")).toBe(true);
        expect(layout.panels.every((panel) => panel.height > layout.viewportHeight
          ? panel.top < 0
          : Math.abs(panel.top) < 1)).toBe(true);
        console.log(`PANEL_BEHAVIOR ${route} ${viewport.width}px ${layout.panels.map((panel, index) =>
          `${index + 1}:${panel.height > layout.viewportHeight ? `sticky ${Math.round(panel.top)}px` : "sticky 0px"}`
        ).join(" | ")}`);
        expect(layout.footerExists).toBe(true);

        const panels = page.locator(".home-panel");
        for (let index = 0; index < 10; index += 1) {
          const panel = panels.nth(index);
          const headings = panel.locator("h1,h2,h3,h4").filter({ visible: true });
          const content = panel.locator("h1,h2,h3,h4,p,a,button,footer").filter({ visible: true });
          await expect(headings.first(), `panel ${index + 1} first meaningful heading`).toBeAttached();
          await expect(content.last(), `panel ${index + 1} last meaningful content`).toBeAttached();
          await expectVisibleAndUncovered(page, headings.first());
          await expectVisibleAndUncovered(page, content.last());
        }

        const firstFolder = page.locator("#projects .grid-cols-2 > div > button").first();
        await firstFolder.click();
        const projectDialog = page.getByRole("dialog");
        await expect(projectDialog).toBeVisible();
        await projectDialog.getByRole("button", {
          name: route === "/" ? "إغلاق نافذة المشروع" : "Close project modal",
        }).click();

        await page.locator("footer").scrollIntoViewIfNeeded();
        await expect(page.locator("footer")).toBeInViewport();
      }
    }
  });

  test("Process menu and direct section hashes place their headings in view", async ({ page }) => {
    test.setTimeout(180_000);
    for (const viewport of [{ width: 390, height: 844 }, { width: 768, height: 900 }, { width: 1440, height: 900 }]) {
      for (const route of ["/", "/en"]) {
        await page.setViewportSize(viewport);
        await page.goto(route);

        await page.locator('button[aria-controls="notch-nav-panel"]').click();
        await page.locator('#notch-nav-panel a[href="#process"]').click();
        await expect(page).toHaveURL(/#process$/);
        await expectVisibleAndUncovered(page, page.locator("#process h2"));

        for (const sectionId of ["process", "projects", "services"]) {
          await page.goto(`${route}#${sectionId}`);
          await expectVisibleAndUncovered(page, page.locator(`#${sectionId} h1, #${sectionId} h2`).first());
        }
      }
    }
  });

  test("keeps the works entrance still when reduced motion is requested", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/en");
    const firstFolder = page.locator("#projects .grid-cols-2 > div").first();
    await firstFolder.scrollIntoViewIfNeeded();
    await expect.poll(() => firstFolder.evaluate((element) => getComputedStyle(element).transform)).toBe("none");
  });
});
