import { test, expect } from "@playwright/test";
import { guides } from "../../src/config/guides";

test("homepage exposes every workflow guide through a working static link", async ({ browser }, testInfo) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: testInfo.project.use.viewport });
  try {
    const page = await context.newPage();
    for (const guide of guides) {
      await page.goto(new URL("/", testInfo.project.use.baseURL).href);
      const section = page.getByRole("region", { name: "English workflow guides", exact: true });
      await expect(section.getByRole("link")).toHaveCount(guides.length);
      await section.locator(`a[href="${guide.path}"]`).click();
      await expect(page).toHaveURL(new RegExp(`${guide.path}$`));
      await expect(page).toHaveTitle(guide.title);
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(guide.heading);
    }
  } finally { await context.close(); }
});

test("homepage guide cards label their English destination in both UI languages", async ({ page }) => {
  await page.goto("/");
  for (const locale of ["en", "zh"] as const) {
    if (locale === "zh") await page.getByRole("button", { name: "切换到中文", exact: true }).click();
    const section = page.getByRole("region", { name: locale === "en" ? "English workflow guides" : "英文操作指南", exact: true });
    await expect(section.getByText(locale === "en" ? "Read the English guide" : "阅读英文指南", { exact: true })).toHaveCount(3);
    expect(await section.getByRole("link").evaluateAll(links => links.map(link => link.getAttribute("href")))).toEqual(guides.map(guide => guide.path));
    await section.scrollIntoViewIfNeeded();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
});
