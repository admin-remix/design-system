import { chromium } from '@playwright/test'
import { copyFileSync, mkdirSync, renameSync } from 'node:fs'
import { basename, join } from 'node:path'

mkdirSync('/opt/cursor/artifacts', { recursive: true })

const browser = await chromium.launch({ channel: 'chrome', headless: true })

async function shot(width, height, path) {
  const page = await browser.newPage({ viewport: { width, height } })
  await page.goto('http://127.0.0.1:4321/react', { waitUntil: 'networkidle' })
  await page.getByRole('heading', { name: 'Agent bridge' }).waitFor({ timeout: 15_000 })
  await page.screenshot({ path, fullPage: true })
  await page.close()
}

await shot(1440, 900, '/opt/cursor/artifacts/react-showcase-1440.png')
await shot(390, 844, '/opt/cursor/artifacts/react-showcase-390.png')

const context = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  recordVideo: { dir: '/opt/cursor/artifacts', size: { width: 1440, height: 900 } },
})
const page = await context.newPage()
await page.goto('http://127.0.0.1:4321/react', { waitUntil: 'networkidle' })
await page.getByRole('button', { name: 'Run agent snapshot' }).click()
await page.waitForFunction(() => {
  const pre = document.querySelector('[aria-label="Agent snapshot output"]')
  return Boolean(pre && !pre.textContent?.includes('Run snapshot to list'))
})
const snapshotText = await page.getByLabel('Agent snapshot output').innerText()
await page.getByRole('button', { name: 'Run agent act' }).click()
await page.getByText(/Act ok/).waitFor({ timeout: 10_000 })
const value = await page.getByLabel('Workspace name').inputValue()
if (value !== 'Harbor Lab') throw new Error(`expected Harbor Lab, got ${value}`)
await page.getByRole('button', { name: 'Share project' }).click()
await page.getByRole('dialog', { name: 'Share link' }).waitFor()
await page.keyboard.press('Escape')
await page.waitForTimeout(600)
const video = page.video()
await context.close()
const rawVideo = video ? await video.path() : null
const finalVideo = '/opt/cursor/artifacts/react-showcase-agent-demo.webm'
if (rawVideo) {
  try {
    renameSync(rawVideo, finalVideo)
  } catch {
    copyFileSync(rawVideo, finalVideo)
  }
}
await browser.close()
console.log(
  JSON.stringify(
    {
      snapshotPreview: snapshotText.split('\n').slice(0, 8),
      workspaceValue: value,
      screenshots: [
        '/opt/cursor/artifacts/react-showcase-1440.png',
        '/opt/cursor/artifacts/react-showcase-390.png',
      ],
      video: finalVideo,
      rawVideoName: rawVideo ? basename(rawVideo) : null,
    },
    null,
    2,
  ),
)
