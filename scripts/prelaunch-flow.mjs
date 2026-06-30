import { chromium } from '@playwright/test'
import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
} from 'node:fs'
import { spawn } from 'node:child_process'

const appPort = 4175
const webhookPort = 8789
const baseUrl = `http://127.0.0.1:${appPort}`
const webhookBaseUrl = `http://127.0.0.1:${webhookPort}`
const webhookOutputDir = 'tmp/prelaunch-webhooks'
const children = []

function startProcess(command, args, options = {}) {
  const child = spawn(command, args, {
    detached: process.platform !== 'win32',
    env: { ...process.env, ...options.env },
    stdio: options.stdio ?? 'pipe',
  })

  children.push(child)

  if (child.stdout) {
    child.stdout.on('data', (chunk) => process.stdout.write(chunk))
  }

  if (child.stderr) {
    child.stderr.on('data', (chunk) => process.stderr.write(chunk))
  }

  return child
}

function stopChildren() {
  for (const child of children.reverse()) {
    if (child.killed || child.exitCode !== null) {
      continue
    }

    try {
      if (process.platform !== 'win32') {
        process.kill(-child.pid, 'SIGTERM')
      } else {
        child.kill('SIGTERM')
      }
    } catch {
      // Process already ended.
    }
  }
}

function runCommand(command, args, options = {}) {
  return new Promise((resolve, reject) => {
    const child = startProcess(command, args, {
      ...options,
      stdio: options.stdio ?? 'inherit',
    })

    child.on('error', reject)
    child.on('exit', (code) => {
      if (code === 0) {
        resolve()
        return
      }

      reject(new Error(`${command} ${args.join(' ')} exited with ${code}`))
    })
  })
}

async function waitForUrl(url, label) {
  const deadline = Date.now() + 15_000
  let lastError

  while (Date.now() < deadline) {
    try {
      const response = await fetch(url)

      if (response.ok) {
        return
      }
    } catch (error) {
      lastError = error
    }

    await new Promise((resolve) => setTimeout(resolve, 250))
  }

  throw new Error(`${label} did not become reachable. ${lastError ?? ''}`)
}

async function assertVisible(locator, label) {
  if (!(await locator.isVisible())) {
    throw new Error(`Expected visible UI: ${label}`)
  }
}

function readWebhookPayloads() {
  if (!existsSync(webhookOutputDir)) {
    return []
  }

  return readdirSync(webhookOutputDir)
    .filter((filename) => filename.endsWith('.json'))
    .map((filename) =>
      JSON.parse(readFileSync(`${webhookOutputDir}/${filename}`, 'utf8')),
    )
}

async function waitForWebhookEvidence() {
  const deadline = Date.now() + 10_000

  while (Date.now() < deadline) {
    const payloads = readWebhookPayloads()
    const eventNames = payloads
      .map((item) => item.payload?.eventName)
      .filter(Boolean)
    const intakePayload = payloads.find((item) => item.payload?.caseId)

    if (
      intakePayload &&
      eventNames.includes('checkout_clicked') &&
      eventNames.includes('intake_submitted')
    ) {
      return {
        caseId: intakePayload.payload.caseId,
        eventCount: eventNames.length,
        fileCount: payloads.length,
      }
    }

    await new Promise((resolve) => setTimeout(resolve, 250))
  }

  throw new Error('Webhook evidence missing checkout, intake, or case payload.')
}

async function main() {
  rmSync(webhookOutputDir, { force: true, recursive: true })
  mkdirSync(webhookOutputDir, { recursive: true })

  const buildEnv = {
    VITE_STRIPE_BASIC_URL: `${baseUrl}/?paid=1&plan=basic&session_id=prelaunch_basic#intake`,
    VITE_STRIPE_PREMIUM_URL: `${baseUrl}/?paid=1&plan=premium&session_id=prelaunch_premium#intake`,
    VITE_STRIPE_FAMILY_URL: `${baseUrl}/?paid=1&plan=family&session_id=prelaunch_family#intake`,
    VITE_INTAKE_WEBHOOK_URL: `${webhookBaseUrl}/intake`,
    VITE_DOCUMENT_UPLOAD_URL: `${webhookBaseUrl}/upload`,
    VITE_EVENT_WEBHOOK_URL: `${webhookBaseUrl}/events`,
  }

  await runCommand('npm', ['run', 'build'], { env: buildEnv })

  startProcess('node', ['scripts/local-webhook-receiver.mjs'], {
    env: {
      PORT: String(webhookPort),
      WEBHOOK_OUTPUT_DIR: webhookOutputDir,
    },
  })
  await waitForUrl(webhookBaseUrl, 'local webhook receiver')

  startProcess('npm', [
    'run',
    'preview',
    '--',
    '--host',
    '127.0.0.1',
    '--port',
    String(appPort),
  ])
  await waitForUrl(baseUrl, 'Vite preview')

  const browser = await chromium.launch()
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } })

  try {
    await page.goto(`${baseUrl}/?utm_source=prelaunch&utm_campaign=paid-flow&ref=love`)
    await assertVisible(
      page.getByRole('heading', { name: /get your schengen file ready/i }),
      'home heading',
    )
    await page.getByRole('button', { name: /Check my file/i }).click()
    await page.waitForURL(/paid=1.*plan=premium|plan=premium.*paid=1/)
    await assertVisible(page.getByText(/Payment received/i), 'paid return notice')
    await assertVisible(
      page.getByText(/Paid via Stripe return link/i),
      'paid intake status',
    )

    await page.getByLabel('Full name').fill('Prelaunch Customer')
    await page.getByLabel('Email').fill('prelaunch@example.com')
    await page.getByLabel('WhatsApp').fill('+919999999999')
    await page.getByLabel('City in India').fill('Mumbai')
    await page
      .getByLabel('Document folder link')
      .fill('https://drive.google.com/prelaunch-demo')
    await page.getByLabel('Travel date').fill('2026-08-14')
    await page.getByRole('button', { name: /Create intake case/i }).click()
    await assertVisible(page.getByText(/Case captured/i), 'case confirmation')

    const evidence = await waitForWebhookEvidence()

    console.log(`PASS fake Stripe return reached`)
    console.log(`PASS intake case captured: ${evidence.caseId}`)
    console.log(`PASS webhook evidence saved: ${evidence.fileCount} files`)
    console.log(`PASS event payloads captured: ${evidence.eventCount} events`)
  } finally {
    await browser.close()
  }
}

process.on('exit', stopChildren)
process.on('SIGINT', () => {
  stopChildren()
  process.exit(130)
})

main()
  .then(() => {
    stopChildren()
  })
  .catch((error) => {
    stopChildren()
    console.error(error)
    process.exit(1)
  })
