import { expect, test } from '@playwright/test';

const widths = [320, 375, 390, 414] as const;

for (const width of widths) {
  test(`no horizontal overflow and CTAs in view at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.goto('/');
    await page.waitForSelector('.ar-hero__actions .ar-btn');

    const metrics = await page.evaluate(() => {
      const doc = document.documentElement;
      const boxes = ['.ar-hero__inner', '.ar-hero__actions', '.ar-assemble', '.ar-header__inner'].map((sel) => {
        const el = document.querySelector(sel);
        if (!el) return { sel, missing: true as const };
        const r = el.getBoundingClientRect();
        return { sel, missing: false as const, left: r.left, right: r.right, width: r.width };
      });
      return {
        scrollWidth: doc.scrollWidth,
        clientWidth: doc.clientWidth,
        boxes,
      };
    });

    expect(
      metrics.scrollWidth,
      `scrollWidth ${metrics.scrollWidth} > clientWidth ${metrics.clientWidth} at ${width}px`,
    ).toBeLessThanOrEqual(metrics.clientWidth + 1);

    for (const box of metrics.boxes) {
      if (box.missing) continue;
      expect(box.left, `${box.sel} left overflow at ${width}px`).toBeGreaterThanOrEqual(-1);
      expect(box.right, `${box.sel} right overflow at ${width}px`).toBeLessThanOrEqual(width + 1);
    }

    const ctas = page.locator('.ar-hero__actions .ar-btn');
    await expect(ctas).toHaveCount(2);

    const count = await ctas.count();
    for (let i = 0; i < count; i += 1) {
      const button = ctas.nth(i);
      await expect(button).toBeVisible();
      const box = await button.boundingBox();
      expect(box, `CTA ${i} missing bounding box`).not.toBeNull();
      if (!box) continue;
      expect(box.x, `CTA ${i} clipped on the left`).toBeGreaterThanOrEqual(-1);
      expect(box.x + box.width, `CTA ${i} clipped on the right`).toBeLessThanOrEqual(width + 1);
      expect(box.height, `CTA ${i} touch target`).toBeGreaterThanOrEqual(44);
    }
  });
}
