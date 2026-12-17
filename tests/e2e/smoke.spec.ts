import { test, expect, type Locator, type Page } from "@playwright/test";

async function expectVisibleAndUncovered(page: Page, target: Locator) {
  await target.evaluate((element) => element.scrollIntoView({ block: "center", behavior: "instant" }));
  await expect.poll(() => target.evaluate((element) => {
    const rect = element.getBoundingClientRect();
    const x = Math.min(innerWidth - 1, Math.max(0, rect.left + rect.width / 2));
    const y = Math.min(innerHeight - 1, Math.max(0, rect.top + rect.height / 2));
    const hit = document.elementFromPoint(x, y);
    const style = getComputedStyle(element);
    return {
      inViewport: rect.bottom > 0 && rect.top < innerHeight && rect.right > 0 && rect.left < innerWidth,
      uncovered: Boolean(hit && (hit === element || element.contains(hit))),
      visible: style.visibility === "visible" && Number.parseFloat(style.opacity || "1") > 0.05,
    };
  }), { message: "content should be visible and not covered" })
    .toEqual({ inViewport: true, uncovered: true, visible: true });
}

test.describe("Site Smoke Tests", () => {
  test("loads Arabic homepage and checks RTL direction", async ({ page }) => {
    const response = await page.goto("/");
    expect(response?.status()).toBe(200);
    await expect(page).toHaveTitle(/Daly Dev/);
    await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  });

  test("loads English homepage and checks LTR direction", async ({ page }) => {
    const response = await page.goto("/en");
    expect(response?.status()).toBe(200);
    await expect(page).toHaveTitle(/Daly Dev/);
    await expect(page.locator("html")).toHaveAttribute("dir", "ltr");
  });

  test("uses native stacked panels and keeps all project folders usable", async ({ page }) => {
    test.setTimeout(120_000);
    for (const viewport of [
      { width: 390, height: 844 },
      { width: 768, height: 900 },
      { width: 1440, height: 900 },
    ]) {
      for (const route of ["/", "/en"]) {
        await page.setViewportSize(viewport);
        await page.goto(route);
        await page.locator("#projects").waitFor();

        const layout = await page.evaluate(() => {
          const grid = document.querySelector<HTMLElement>("#projects .grid-cols-2");
          const section = document.querySelector<HTMLElement>("#projects");
          const projectPanel = section?.closest<HTMLElement>("[data-stacked-panel]");
          const projectSurface = projectPanel?.querySelector<HTMLElement>("[data-stacked-surface]");
          const processPanel = document.querySelector<HTMLElement>("#process")?.closest<HTMLElement>(".home-flow-panel");
          const firstPanel = document.querySelector<HTMLElement>("[data-stacked-panel]");
          const firstSurface = firstPanel?.querySelector<HTMLElement>("[data-stacked-surface]");
          const footer = document.querySelector("footer");
          return {
            documentWidth: document.documentElement.scrollWidth,
            columns: grid ? getComputedStyle(grid).gridTemplateColumns.split(" ").length : 0,
            folderCount: grid?.querySelectorAll("button").length ?? 0,
            projectSectionPosition: section ? getComputedStyle(section).position : "missing",
            stackedPanelCount: document.querySelectorAll("[data-stacked-panel]").length,
            deckCount: document.querySelectorAll("[data-stacked-deck]").length,
            projectPanelPosition: projectPanel ? getComputedStyle(projectPanel).position : "missing",
            panelRadius: projectSurface ? getComputedStyle(projectSurface).borderRadius : "missing",
            panelBackground: projectSurface ? getComputedStyle(projectSurface).backgroundColor : "missing",
            panelBorder: projectSurface ? getComputedStyle(projectSurface).borderBottomWidth : "missing",
            processPosition: processPanel ? getComputedStyle(processPanel).position : "missing",
            firstSurfaceTop: firstSurface ? Math.round(firstSurface.getBoundingClientRect().top) : null,
            footerExists: Boolean(footer),
          };
        });

        expect(layout.documentWidth).toBeLessThanOrEqual(viewport.width);
        expect(layout.folderCount).toBe(4);
        expect(layout.columns).toBe(viewport.width < 1024 ? 2 : 4);
        expect(layout.projectSectionPosition).toBe("static");
        expect(layout.stackedPanelCount).toBe(8);
        expect(layout.deckCount).toBe(3);
        expect(layout.projectPanelPosition).toBe(viewport.width >= 1024 ? "sticky" : "relative");
        expect(layout.panelRadius).toBe("24px");
        expect(layout.panelBorder).toBe("1px");
        expect(layout.panelBackground).not.toBe("rgba(0, 0, 0, 0)");
        expect(layout.processPosition).toBe("relative");
        expect(layout.firstSurfaceTop).toBe(0);
        expect(layout.footerExists).toBe(true);

        await expectVisibleAndUncovered(page, page.locator("#projects h2"));
        const firstFolder = page.locator("#projects button").first();
        await firstFolder.click();
        const dialog = page.getByRole("dialog");
        await expect(dialog).toBeVisible();
        await dialog.getByRole("button", {
          name: route === "/" ? "إغلاق نافذة المشروع" : "Close project modal",
        }).click();

        await page.locator("footer").scrollIntoViewIfNeeded();
        await expect(page.locator("footer")).toBeInViewport();
      }
    }
  });

  test("Process menu and direct section hashes place headings in view", async ({ page }) => {
    test.setTimeout(120_000);
    for (const viewport of [
      { width: 390, height: 844 },
      { width: 768, height: 900 },
      { width: 1440, height: 900 },
    ]) {
      for (const route of ["/", "/en"]) {
        await page.setViewportSize(viewport);
        await page.goto(route);
        await page.locator('button[aria-controls="notch-nav-panel"]').click();
        await page.locator('#notch-nav-panel a[href="#process"]').click();
        await expect(page).toHaveURL(/#process$/);
        await expectVisibleAndUncovered(page, page.locator("#process h2"));

        for (const sectionId of ["process", "projects", "services"]) {
          await page.goto(`${route}#${sectionId}`);
          await page.evaluate(() => document.fonts.ready);
          await expectVisibleAndUncovered(
            page,
            page.locator(`#${sectionId} h1, #${sectionId} h2`).first()
          );
        }

        // Exercise both scroll directions: returning to the top must restore the Hero,
        // not leave a later sticky pane covering it.
        await page.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "instant" }));
        await page.waitForTimeout(100);
        await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
        await page.waitForTimeout(100);
        await expectVisibleAndUncovered(page, page.locator("#hero h1"));
      }
    }
  });

  test("project folders remain visually still when reduced motion is requested", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/en");
    await page.locator("#projects").waitFor();
    const firstFolder = page.locator("#projects button").first();
    await expect(firstFolder).toBeAttached();
    await firstFolder.scrollIntoViewIfNeeded();
    await expect.poll(() => firstFolder.evaluate((element) => getComputedStyle(element).transform)).toBe("none");
  });
});
