import { expect, test } from '@playwright/test';

const widths = [375, 390, 414, 768, 1024, 1440] as const;

function boxesOverlap(
  a: { x: number; y: number; width: number; height: number },
  b: { x: number; y: number; width: number; height: number },
): boolean {
  return !(
    a.x + a.width <= b.x ||
    b.x + b.width <= a.x ||
    a.y + a.height <= b.y ||
    b.y + b.height <= a.y
  );
}

for (const width of widths) {
  test(`warm lab: no page overflow or header overlap at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: width >= 1024 ? 900 : 844 });
    await page.goto('/warm?palette=warm&accent=ink');
    await page.waitForSelector('[data-ar-header]');

    const metrics = await page.evaluate(() => {
      const doc = document.documentElement;
      const body = document.body;
      const header = document.querySelector<HTMLElement>('[data-ar-header]');
      const nav = document.querySelector<HTMLElement>('[data-ar-nav]');
      const actions = document.querySelector<HTMLElement>('.ar-header__actions');
      const menu = document.querySelector<HTMLElement>('[data-ar-nav-toggle]');
      const wrap = document.querySelector<HTMLElement>('.ar-table-wrap');
      const table = document.querySelector<HTMLElement>('.ar-table-wrap .ar-table, .ar-table-wrap table');

      const navLinks = nav
        ? [...nav.querySelectorAll('a')].map((el) => {
            const r = el.getBoundingClientRect();
            return { label: el.textContent?.trim() ?? '', x: r.x, y: r.y, width: r.width, height: r.height };
          })
        : [];
      const actionBox = actions?.getBoundingClientRect();
      const menuVisible = !!menu && getComputedStyle(menu).display !== 'none';
      const navDisplay = nav ? getComputedStyle(nav).display : 'none';

      return {
        scrollWidth: Math.max(doc.scrollWidth, body.scrollWidth),
        clientWidth: doc.clientWidth,
        menuVisible,
        navDisplay,
        navLinks,
        actionBox: actionBox
          ? { x: actionBox.x, y: actionBox.y, width: actionBox.width, height: actionBox.height }
          : null,
        headerHeight: header?.getBoundingClientRect().height ?? 0,
        tableWrapScrollable: !!wrap && wrap.scrollWidth > wrap.clientWidth + 1,
        tableWiderThanWrap: !!wrap && !!table && table.scrollWidth > wrap.clientWidth + 1,
        tableClipped:
          !!wrap &&
          !!table &&
          table.scrollWidth > wrap.clientWidth + 1 &&
          wrap.scrollWidth <= wrap.clientWidth + 1,
      };
    });

    expect(
      metrics.scrollWidth,
      `page scrollWidth ${metrics.scrollWidth} exceeds clientWidth ${metrics.clientWidth}`,
    ).toBeLessThanOrEqual(metrics.clientWidth + 1);

    if (width <= 1024) {
      expect(metrics.menuVisible, 'menu toggle should show at tablet/mobile').toBe(true);
      expect(metrics.navDisplay, 'inline nav should be hidden until opened').toBe('none');
    } else {
      expect(metrics.menuVisible, 'menu toggle should hide on wide desktop').toBe(false);
      expect(metrics.navDisplay).not.toBe('none');
      if (metrics.actionBox) {
        for (const link of metrics.navLinks) {
          expect(
            boxesOverlap(link, metrics.actionBox),
            `nav link "${link.label}" overlaps header actions`,
          ).toBe(false);
        }
      }
    }

    expect(metrics.tableClipped, 'table must scroll inside wrap, not clip').toBe(false);
    if (width <= 414) {
      expect(
        metrics.tableWiderThanWrap || metrics.tableWrapScrollable,
        'narrow viewports should allow horizontal table scroll when content is wide',
      ).toBe(true);

      const renewsReachable = await page.evaluate(() => {
        const wrap = document.querySelector<HTMLElement>('.ar-table-wrap');
        const renews = [...document.querySelectorAll('th')].find((th) =>
          (th.textContent ?? '').includes('Renews'),
        );
        if (!wrap || !renews) return false;
        wrap.scrollLeft = wrap.scrollWidth;
        const r = renews.getBoundingClientRect();
        const w = wrap.getBoundingClientRect();
        const ok = r.right <= w.right + 2 && r.left >= w.left - 2;
        wrap.scrollLeft = 0;
        return ok;
      });
      expect(renewsReachable, 'Renews column must be reachable via horizontal scroll').toBe(true);
    }
  });
}
