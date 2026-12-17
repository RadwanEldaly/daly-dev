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
          const footer = document.querySelector("footer");
          return {
            documentWidth: document.documentElement.scrollWidth,
            columns: grid ? getComputedStyle(grid).gridTemplateColumns.split(" ").length : 0,
            folderCount: grid?.querySelectorAll("button").length ?? 0,
            projectSectionPosition: section ? getComputedStyle(section).position : "missing",
            panelCount: document.querySelectorAll(".home-stack-panel").length,
            projectPanelPosition: section?.closest(".home-stack-panel")
              ? getComputedStyle(section.closest(".home-stack-panel") as HTMLElement).position
              : "missing",
            panelRadius: getComputedStyle(section?.closest(".home-stack-panel") as HTMLElement).borderBottomLeftRadius,
            panelBackground: getComputedStyle(section?.closest(".home-stack-panel") as HTMLElement).backgroundColor,
            panelBottomBorder: getComputedStyle(section?.closest(".home-stack-panel") as HTMLElement).borderBottomWidth,
            panelPosition: getComputedStyle(section?.closest(".home-stack-panel") as HTMLElement).position,
            footerExists: Boolean(footer),
          };
        });

        expect(layout.documentWidth).toBeLessThanOrEqual(viewport.width);
        expect(layout.folderCount).toBe(4);
        expect(layout.columns).toBe(viewport.width < 640 ? 1 : viewport.width < 1024 ? 2 : 4);
        expect(layout.projectSectionPosition).toBe("static");
        expect(layout.panelCount).toBe(11);
        expect(layout.projectPanelPosition).toBe(viewport.width >= 1024 ? "sticky" : "relative");
        expect(layout.panelPosition).toBe(viewport.width >= 1024 ? "sticky" : "relative");
        expect(layout.panelRadius).toBe("24px");
        expect(layout.panelBottomBorder).toBe("1px");
        expect(layout.panelBackground).not.toBe("rgba(0, 0, 0, 0)");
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
          await expectVisibleAndUncovered(
            page,
            page.locator(`#${sectionId} h1, #${sectionId} h2`).first()
          );
        }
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
