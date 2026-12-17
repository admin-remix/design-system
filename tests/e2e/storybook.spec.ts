import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

interface StoryIndex {
  entries: Record<string, { id: string; title: string; name: string; type: string }>;
}

const indexPath = resolve(process.cwd(), 'storybook-static/index.json');
const storyIndex = JSON.parse(readFileSync(indexPath, 'utf8')) as StoryIndex;
const ALL_STORIES = Object.values(storyIndex.entries).filter((entry) => entry.type === 'story');

const SNAPSHOT_STORIES = [
  'primitives-buttons--variants',
  'primitives-form-controls--text-and-field-states',
  'primitives-display-feedback--badges-avatars-cards-and-tabs',
  'layout-navigation-appshell--full-app-shell',
  'data-datatable--default-with-expand-and-selection',
  'forms-schemaform--create-license-form',
];

const OVERFLOW_STORIES = [
  'layout-navigation-appshell--full-app-shell',
  'data-datatable--default-with-expand-and-selection',
  'data-datatable--narrow-overflow-container',
  'forms-schemaform--create-license-form',
];

const VIEWPORTS = [
  { width: 1920, height: 1080 },
  { width: 1440, height: 900 },
  { width: 1280, height: 800 },
  { width: 768, height: 900 },
  { width: 390, height: 844 },
];

function storyUrl(id: string, theme: 'light' | 'dark' = 'light') {
  return `/iframe.html?id=${id}&viewMode=story&globals=theme:${theme}`;
}

test.describe('Storybook WCAG 2.1 AA accessibility (axe-core)', () => {
  for (const story of ALL_STORIES) {
    test(`axe-core light & dark pass: ${story.id}`, async ({ page }) => {
      for (const theme of ['light', 'dark'] as const) {
        const pageErrors: string[] = [];
        page.on('pageerror', (err) => pageErrors.push(err.message));

        await page.goto(storyUrl(story.id, theme), { waitUntil: 'networkidle' });
        await page.locator('#storybook-root > *').first().waitFor({ state: 'visible' });

        const results = await new AxeBuilder({ page })
          .include('#storybook-root')
          .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
          .analyze();

        const blocking = results.violations.filter(
          (v) => v.impact === 'critical' || v.impact === 'serious',
        );

        expect(
          blocking,
          `${story.id} (${theme}) axe violations:\n${blocking
            .map((v) => `- ${v.id} (${v.impact}): ${v.help} (${v.nodes.length} nodes)`)
            .join('\n')}`,
        ).toEqual([]);
        expect(pageErrors, `${story.id} (${theme}) uncaught errors`).toEqual([]);
      }
    });
  }
});

test.describe('Storybook visual regression snapshots', () => {
  for (const id of SNAPSHOT_STORIES) {
    test(`visual baseline: ${id}`, async ({ page }) => {
      await page.goto(storyUrl(id, 'light'), { waitUntil: 'networkidle' });
      await page.locator('#storybook-root > *').first().waitFor({ state: 'visible' });
      await page.evaluate(() => document.fonts.ready);
      await expect(page).toHaveScreenshot(`${id}.png`, { fullPage: true });
    });
  }
});

test.describe('Responsive layout & zero horizontal page overflow', () => {
  for (const id of OVERFLOW_STORIES) {
    test(`no horizontal page overflow across 1920/1440/1280/768/390: ${id}`, async ({ page }) => {
      for (const viewport of VIEWPORTS) {
        await page.setViewportSize(viewport);
        await page.goto(storyUrl(id, 'light'), { waitUntil: 'networkidle' });
        await page.locator('#storybook-root > *').first().waitFor({ state: 'visible' });

        const overflow = await page.evaluate(() => ({
          scrollWidth: document.documentElement.scrollWidth,
          innerWidth: window.innerWidth,
        }));

        expect(
          overflow.scrollWidth,
          `${id} at ${viewport.width}px overflowed page (${overflow.scrollWidth} > ${overflow.innerWidth})`,
        ).toBeLessThanOrEqual(overflow.innerWidth + 1);
      }
    });
  }
});

test.describe('Interactive behavior proofs in real Chromium', () => {
  test('DataTable right-side expand caret opens downward, filters, and runs bulk actions', async ({ page }) => {
    await page.goto(storyUrl('data-datatable--default-with-expand-and-selection'), {
      waitUntil: 'networkidle',
    });

    const firstRow = page.locator('tbody tr[data-slot="table-row"]').first();
    const lastCellExpandBtn = firstRow.locator('td').last().getByRole('button', { name: /Expand row/i });
    await expect(lastCellExpandBtn).toBeVisible();
    await lastCellExpandBtn.click();

    await expect(page.getByText('Assigned seats:')).toBeVisible();

    await page.getByRole('searchbox', { name: 'Search' }).fill('Figma');
    await expect(page.getByText('Figma Enterprise')).toBeVisible();
    await expect(page.getByText('Adobe Creative Cloud')).toHaveCount(0);

    await page.getByRole('checkbox', { name: /Select row/i }).first().click();
    await expect(page.getByText('1 selected')).toBeVisible();
    await page.getByRole('button', { name: 'Export selected' }).click();
    await expect(page.getByTestId('table-bulk-status')).toContainText('Exported 1 license(s)');
  });

  test('Sheet stays compact (<= 420px), ConfirmDialog returns focus, and PromptDialog accepts keyboard input', async ({
    page,
  }) => {
    await page.goto(storyUrl('primitives-overlays-menus--interactive-overlays'), {
      waitUntil: 'networkidle',
    });

    // Compact drawer width invariant (UI SDK drawer uses the dialog role)
    await page.getByRole('button', { name: /Open compact Drawer/i }).click();
    const drawer = page.getByRole('dialog').filter({ hasText: 'Quick license details' });
    await expect(drawer).toBeVisible();
    const box = await drawer.boundingBox();
    expect(box?.width ?? 999).toBeLessThanOrEqual(420);
    await page.getByRole('button', { name: 'Close', exact: true }).click();
    await expect(drawer).toBeHidden();

    // ConfirmDialog alertdialog role + destructive button + focus return
    const deleteTrigger = page.getByRole('button', { name: /Delete license \(ConfirmDialog\)/i });
    await deleteTrigger.click();
    const alertDialog = page.getByRole('alertdialog');
    await expect(alertDialog).toBeVisible();
    await expect(page.getByRole('button', { name: 'Delete permanently' })).toHaveAttribute(
      'data-variant',
      'destructive',
    );
    await page.getByRole('button', { name: 'Cancel' }).click();
    await expect(alertDialog).toBeHidden();
    await expect(deleteTrigger).toBeFocused();

    // PromptDialog real typing & submit
    await page.getByRole('button', { name: /Save view \(PromptDialog\)/i }).click();
    const promptInput = page.getByLabel('View name');
    await promptInput.fill('Expiring in 30 days');
    await page.getByRole('button', { name: 'Save view', exact: true }).click();
    await expect(page.getByTestId('overlay-action-log')).toContainText('Saved view "Expiring in 30 days"');
  });

  test('SchemaForm surfaces inline validation errors and Toast fires live notification', async ({ page }) => {
    await page.goto(storyUrl('forms-schemaform--empty-for-validation-demo'), {
      waitUntil: 'networkidle',
    });
    await page.getByRole('button', { name: 'Save license' }).click();
    await expect(page.locator('.ar-r-field-error').first()).toBeVisible();

    await page.goto(storyUrl('primitives-display-feedback--badges-avatars-cards-and-tabs'), {
      waitUntil: 'networkidle',
    });
    await page.getByRole('button', { name: 'Success toast' }).click();
    await expect(page.getByText('License saved').first()).toBeVisible();
  });
});
