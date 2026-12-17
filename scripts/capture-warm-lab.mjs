import { mkdirSync } from 'node:fs';
import { chromium } from 'playwright';
import { resolve } from 'node:path';

const outDir = '/opt/cursor/artifacts/warm-lab';
mkdirSync(outDir, { recursive: true });

const accents = ['ink', 'clay', 'sage'];
const modes = ['light', 'dark'];
const viewports = [
  { name: '1440', width: 1440, height: 1100 },
  { name: '768', width: 768, height: 1024 },
  { name: '414', width: 414, height: 896 },
  { name: '390', width: 390, height: 844 },
  { name: '375', width: 375, height: 812 },
];

const browser = await chromium.launch();
const paths = [];

for (const viewport of viewports) {
  for (const mode of modes) {
    for (const accent of accents) {
      // Required set: ink at every viewport/mode. Clay/sage only at 1440 + 390 for comparison.
      if (accent !== 'ink' && viewport.name !== '1440' && viewport.name !== '390') continue;
      const context = await browser.newContext({
        viewport: { width: viewport.width, height: viewport.height },
        deviceScaleFactor: 1,
      });
      const page = await context.newPage();
      const params = new URLSearchParams({ palette: 'warm', accent });
      if (mode === 'dark') params.set('theme', 'dark');
      await page.goto(`http://127.0.0.1:4321/warm?${params}`, { waitUntil: 'networkidle' });
      await page.waitForTimeout(400);
      const file = `warm-${accent}-${mode}-${viewport.name}.png`;
      const path = resolve(outDir, file);
      await page.screenshot({ path, fullPage: true });
      paths.push(path);
      await context.close();
    }
  }
}

// Default (no data-accent) should match ink
{
  const context = await browser.newContext({ viewport: { width: 1440, height: 1100 } });
  const page = await context.newPage();
  await page.goto('http://127.0.0.1:4321/warm?palette=warm', { waitUntil: 'networkidle' });
  await page.waitForTimeout(300);
  const path = resolve(outDir, 'warm-default-light-1440.png');
  await page.screenshot({ path, fullPage: true });
  paths.push(path);
  const info = await page.evaluate(() => ({
    accent: document.documentElement.dataset.accent || '(unset)',
    accentVar: getComputedStyle(document.documentElement).getPropertyValue('--ar-accent').trim(),
  }));
  console.log('default-no-accent', info);
  await context.close();
}

await browser.close();
console.log(JSON.stringify({ outDir, count: paths.length, paths }, null, 2));
