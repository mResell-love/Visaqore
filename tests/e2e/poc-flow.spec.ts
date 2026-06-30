import { expect, test } from '@playwright/test'

test('paid return, intake, dashboard seed, and delivery kit are usable', async ({
  page,
}) => {
  await page.goto('/?paid=1&plan=premium&session_id=e2e_session#intake')

  await expect(page.getByRole('heading', { name: /get your schengen file ready/i })).toBeVisible()
  await expect(page.getByText(/Payment received/i)).toBeVisible()
  await expect(page.getByText(/Selected plan:/i)).toBeVisible()
  await expect(page.getByText(/Paid via Stripe return link/i)).toBeVisible()

  await page.getByLabel('Full name').fill('Aarav Sharma')
  await page.getByLabel('Email').fill('aarav@example.com')
  await page.getByLabel('WhatsApp').fill('+919999999999')
  await page.getByLabel('City in India').fill('Mumbai')
  await page.getByLabel('Document folder link').fill('https://drive.google.com/demo')
  await page.getByLabel('Travel date').fill('2026-08-14')
  await page.getByRole('button', { name: /Create intake case/i }).click()

  await expect(page.getByText(/Case captured/i)).toBeVisible()
  await expect(page.getByRole('heading', { name: /^VQ-/ })).toBeVisible()

  await page.getByRole('button', { name: /Seed demo data/i }).click()
  await expect(page.getByText('VQ-DEMO')).toBeVisible()
  await expect(page.getByText(/Week 1 traffic map/i)).toBeVisible()
  await expect(page.getByText(/Pirate Matrix/i)).toBeVisible()
  await expect(page.getByText(/Delivered files/i)).toBeVisible()
  await expect(page.getByText(/SLA risk/i)).toBeVisible()
  await expect(page.getByText(/24h SLA/i).first()).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Gross margin' })).toBeVisible()

  const downloadPromise = page.waitForEvent('download')
  await page.getByRole('link', { name: 'AI prompt' }).first().click()
  const download = await downloadPromise
  expect(download.suggestedFilename()).toContain('ai-prompt')

  await expect(page.getByRole('link', { name: 'Package draft' }).first()).toBeVisible()
})
