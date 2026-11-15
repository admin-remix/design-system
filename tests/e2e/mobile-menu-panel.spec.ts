import { expect, test } from '@playwright/test';

test('open mobile menu panel is opaque and covers content at 390px', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.waitForSelector('[data-ar-nav-toggle]');

  const toggle = page.locator('[data-ar-nav-toggle]');
  await toggle.click();

  await expect(page.locator('[data-ar-header]')).toHaveClass(/is-nav-open/);
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await expect(page.locator('html')).toHaveClass(/ar-nav-locked/);

  type Sample = { x: number; y: number; inside: boolean; tag: string | null; className: string | null };
  type Cover = {
    backgroundColor: string;
    opaque: boolean;
    rect: { top: number; bottom: number; height: number; width: number };
    samples: Sample[];
  };

  const cover = await page.evaluate((): Cover => {
    const nav = document.querySelector<HTMLElement>('[data-ar-nav]');
    if (!nav) {
      return {
        backgroundColor: '',
        opaque: false,
        rect: { top: 0, bottom: 0, height: 0, width: 0 },
        samples: [],
      };
    }

    const rect = nav.getBoundingClientRect();
    const points: Array<[number, number]> = [
      [rect.left + rect.width / 2, rect.top + 48],
      [rect.left + 28, rect.top + Math.min(160, rect.height / 2)],
      [rect.right - 28, rect.top + Math.min(160, rect.height / 2)],
      [rect.left + rect.width / 2, Math.min(rect.bottom - 48, window.innerHeight - 48)],
      [rect.left + rect.width / 2, rect.top + Math.min(rect.height * 0.7, window.innerHeight - 80)],
    ];

    const samples: Sample[] = points.map(([x, y]) => {
      const el = document.elementFromPoint(x, y);
      const inside = !!el && nav.contains(el);
      return {
        x,
        y,
        inside,
        tag: el?.nodeName ?? null,
        className: el instanceof HTMLElement ? el.className : null,
      };
    });

    const bg = getComputedStyle(nav).backgroundColor;
    const opaque =
      bg.startsWith('rgb(') ||
      (bg.startsWith('rgba(') && !bg.endsWith(', 0)') && !/, 0(\.0+)?\)$/.test(bg));

    return {
      backgroundColor: bg,
      opaque,
      rect: { top: rect.top, bottom: rect.bottom, height: rect.height, width: rect.width },
      samples,
    };
  });

  expect(cover.opaque, `panel background should be opaque, got ${cover.backgroundColor}`).toBe(true);
  expect(cover.rect.bottom, 'panel should reach near viewport bottom').toBeGreaterThan(800);
  expect(
    cover.samples.every((s) => s.inside),
    JSON.stringify(cover.samples, null, 2),
  ).toBe(true);

  await page.keyboard.press('Escape');
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await expect(page.locator('[data-ar-header]')).not.toHaveClass(/is-nav-open/);
});
