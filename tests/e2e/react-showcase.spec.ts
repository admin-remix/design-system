import { expect, test } from '@playwright/test'

test('React showcase loads and agent act fills workspace', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/react')
  await expect(page.getByRole('heading', { name: 'Harbor React parts' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Run agent snapshot' })).toBeVisible()
  await page.getByRole('button', { name: 'Run agent snapshot' }).click()
  await expect(page.getByLabel('Agent snapshot output')).not.toContainText(
    'Run snapshot to list agent-visible controls',
  )
  await expect(page.getByLabel('Agent snapshot output')).toContainText('Workspace name')
  await page.getByRole('button', { name: 'Run agent act' }).click()
  await expect(page.getByText(/Act ok/)).toBeVisible()
  await expect(page.getByLabel('Workspace name')).toHaveValue('Harbor Lab')
})
