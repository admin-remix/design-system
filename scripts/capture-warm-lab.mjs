import { mkdirSync } from 'node:fs';
import { chromium } from 'playwright';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const outDir = '/opt/cursor/artifacts/warm-lab';
mkdirSync(outDir, { recursive: true });

const accents = ['clay', 'ink', 'sage'];
const modes = ['light', 'dark'];
const viewports = [
  { name: '1440', width: 1440, height: 1100 },
  { name: '390', width: 390, height: 844 },
];

const browser = await chromium.launch();
const paths = [];

for (const viewport of viewports) {
  for (const mode of modes) {
    for (const accent of accents) {
      const context = await browser.newContext({
        viewport: { width: viewport.width, height: viewport.height },
        deviceScaleFactor: 1,
      });
      const page = await context.newPage();
      const params = new URLSearchParams({ palette: 'warm', accent });
      if (mode === 'dark') params.set('theme', 'dark');
      const url = `http://127.0.0.1:4321/warm?${params}`;
      await page.goto(url, { waitUntil: 'networkidle' });
      await page.waitForTimeout(400);
      const file = `warm-${accent}-${mode}-${viewport.name}.png`;
      const path = resolve(outDir, file);
      await page.screenshot({ path, fullPage: true });
      paths.push(path);
      await context.close();
    }
  }
}

// Logo + accent strip for PR note about violet slice
{
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();
  await page.goto('http://127.0.0.1:4321/warm?palette=warm&accent=clay', { waitUntil: 'networkidle' });
  await page.waitForTimeout(300);
  const path = resolve(outDir, 'warm-clay-light-1440-header.png');
  await page.locator('header').first().screenshot({ path }).catch(async () => {
    await page.screenshot({ path, clip: { x: 0, y: 0, width: 1440, height: 80 } });
  });
  paths.push(path);
  await context.close();
}

await browser.close();
console.log(JSON.stringify({ outDir, paths }, null, 2));
