import { mkdirSync } from 'node:fs';
import { chromium } from 'playwright';

const outDir = '/opt/cursor/artifacts/warm-lab';
mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch();
const context = await browser.newContext({
  viewport: { width: 1440, height: 1100 },
  recordVideo: { dir: outDir, size: { width: 1440, height: 1100 } },
});
const page = await context.newPage();
await page.goto('http://127.0.0.1:4321/warm?palette=warm&accent=clay', { waitUntil: 'networkidle' });
await page.waitForTimeout(800);

for (const accent of ['ink', 'sage', 'clay']) {
  await page.locator(`[data-warm-accent="${accent}"]`).click();
  await page.waitForTimeout(900);
  await page.locator('#warm-toast button, #warm-toast').first().click();
  await page.waitForTimeout(700);
}

await page.locator('button', { hasText: 'Open dialog' }).click();
await page.waitForTimeout(1000);
await page.keyboard.press('Escape');
await page.waitForTimeout(500);

const themeLink = page.locator('#theme-link');
if (await themeLink.count()) {
  await themeLink.click();
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(800);
  await page.locator('[data-warm-accent="sage"]').click();
  await page.waitForTimeout(800);
}

const video = page.video();
await context.close();
await browser.close();
const raw = await video.path();
const { copyFileSync, renameSync } = await import('node:fs');
const dest = `${outDir}/warm-lab-accent-switch.webm`;
try {
  renameSync(raw, dest);
} catch {
  copyFileSync(raw, dest);
}
console.log(dest);
