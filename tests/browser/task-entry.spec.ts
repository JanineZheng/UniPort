import { test, expect } from "@playwright/test";

for (const entry of [
  { path: "/product-specs-converter", en: "Convert product specs", zh: "开始转换商品规格" },
  { path: "/dimensions-converter", en: "Convert dimensions", zh: "开始转换尺寸" },
  { path: "/cubic-feet-calculator", en: "Calculate box volume", zh: "计算箱子体积" },
]) {
  test(`${entry.path}: task entry reaches the converter in both languages without qualifying usage`, async ({ page }) => {
    await page.addInitScript(() => {
      const target = window as Window & { observedUsage?: string[] };
      target.observedUsage = [];
      window.addEventListener("uniport:measurement", event => target.observedUsage!.push((event as CustomEvent).detail.event));
    });
    await page.goto(entry.path);
    await expect(page.getByRole("button", { name: "切换到中文", exact: true })).toBeEnabled();
    for (const locale of ["en", "zh"] as const) {
      if (locale === "zh") await page.getByRole("button", { name: "切换到中文", exact: true }).click();
      const entryLink = page.getByRole("link", { name: entry[locale], exact: true });
      await expect(entryLink).toHaveAttribute("href", "#converter");
      if (locale === "en") {
        const bounds = await entryLink.boundingBox();
        expect(bounds!.y + bounds!.height).toBeLessThanOrEqual(page.viewportSize()!.height);
      }
      const store = page.getByRole("link", { name: locale === "en" ? "Use in Chrome side panel (opens in a new tab)" : "在 Chrome 侧边栏使用（在新标签页打开）", exact: true });
      await expect(store).toHaveAttribute("href", "https://chromewebstore.google.com/detail/hphdocmdhgikhcjniljgdjideefnjbne");
      await expect(store).toHaveAttribute("target", "_blank");
      await entryLink.focus();
      await page.keyboard.press("Enter");
      await expect(page).toHaveURL(/#converter$/);
      const panel = page.locator("#converter");
      await expect(panel).toBeFocused();
      const position = await panel.boundingBox();
      expect(position!.y).toBeGreaterThanOrEqual(0);
      expect(position!.y).toBeLessThan(100);
      await page.keyboard.press("Tab");
      expect(await page.evaluate(() => !!document.activeElement?.closest("#converter"))).toBe(true);
    }
    expect(await page.evaluate(() => (window as Window & { observedUsage?: string[] }).observedUsage || [])).toEqual([]);
  });
}
