import { expect, test, type Locator, type Page } from '@playwright/test'

async function metrics(locator: Locator) {
  return locator.evaluate((el) => {
    const cs = getComputedStyle(el)
    const box = el.getBoundingClientRect()
    return {
      height: box.height,
      fontSize: parseFloat(cs.fontSize),
      minHeight: cs.minHeight,
      tag: el.tagName.toLowerCase(),
      slot: el.getAttribute('data-slot'),
    }
  })
}

async function openForms(page: Page) {
  await page.goto('/react')
  await expect(page.getByRole('heading', { name: 'Forms' })).toBeVisible()
}

test.describe('React field touch targets', () => {
  test('desktop (≥1280): input/textarea/select/combobox ≥ 40px tall', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 })
    await openForms(page)

    const input = page.getByLabel('Workspace name')
    const textarea = page.getByLabel('Release notes')
    const select = page.getByRole('combobox', { name: 'Visibility' })
    const combobox = page.getByPlaceholder('Type a district')

    for (const [name, loc] of [
      ['input', input],
      ['textarea', textarea],
      ['select', select],
      ['combobox', combobox],
    ] as const) {
      await expect(loc).toBeVisible()
      const m = await metrics(loc)
      expect(m.height, `${name} height`).toBeGreaterThanOrEqual(40)
      expect(m.fontSize, `${name} font`).toBeGreaterThanOrEqual(14)
    }
  })

  test('mobile (390): fields ≥ 44px tall and 16px font (no iOS zoom)', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await openForms(page)

    const input = page.getByLabel('Workspace name')
    const textarea = page.getByLabel('Release notes')
    const select = page.getByRole('combobox', { name: 'Visibility' })
    const combobox = page.getByPlaceholder('Type a district')

    for (const [name, loc] of [
      ['input', input],
      ['textarea', textarea],
      ['select', select],
      ['combobox', combobox],
    ] as const) {
      await expect(loc).toBeVisible()
      const m = await metrics(loc)
      expect(m.height, `${name} height`).toBeGreaterThanOrEqual(44)
      expect(m.fontSize, `${name} font`).toBeGreaterThanOrEqual(16)
    }

    // Slot lives on the control itself (UI SDK React), not a wrapper.
    expect(await input.getAttribute('data-slot')).toBe('input')
    expect(await textarea.getAttribute('data-slot')).toBe('textarea')
    expect(await combobox.getAttribute('data-slot')).toBe('combobox-input')
  })
})
