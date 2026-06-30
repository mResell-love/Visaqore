import { mkdirSync } from 'node:fs'
import { expect, test } from '@playwright/test'

const visualDir = 'test-results/visual'

test('desktop, mobile, and dashboard visual states are reachable', async ({
  page,
}) => {
  mkdirSync(visualDir, { recursive: true })

  await page.setViewportSize({ width: 1440, height: 1000 })
  await page.goto('/')
  await expect(
    page.getByRole('heading', { name: /get your schengen file ready/i }),
  ).toBeVisible()
  await expect(
    page.getByRole('button', { name: /Check my file/i }),
  ).toBeVisible()
  await page.screenshot({
    path: `${visualDir}/desktop-home.png`,
    fullPage: true,
  })

  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  await expect(
    page.getByRole('heading', { name: /get your schengen file ready/i }),
  ).toBeVisible()
  await expect(
    page.getByRole('button', { name: /Check my file/i }),
  ).toBeVisible()
  await page.screenshot({
    path: `${visualDir}/mobile-home.png`,
    fullPage: true,
  })

  await page.setViewportSize({ width: 1440, height: 1000 })
  await page.goto('/#dashboard')
  await page.getByRole('button', { name: /Seed demo data/i }).click()
  await expect(page.getByText('VQ-DEMO')).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Gross margin' })).toBeVisible()
  await page.screenshot({
    path: `${visualDir}/dashboard.png`,
    fullPage: true,
  })
})
