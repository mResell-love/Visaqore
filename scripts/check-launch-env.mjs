import { existsSync, readFileSync } from 'node:fs'

const requiredKeys = [
  'VITE_STRIPE_BASIC_URL',
  'VITE_STRIPE_PREMIUM_URL',
  'VITE_STRIPE_FAMILY_URL',
  'VITE_INTAKE_WEBHOOK_URL',
  'VITE_DOCUMENT_UPLOAD_URL',
  'VITE_EVENT_WEBHOOK_URL',
]

function readDotEnvLocal() {
  if (!existsSync('.env.local')) {
    return {}
  }

  return Object.fromEntries(
    readFileSync('.env.local', 'utf8')
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter((line) => line && !line.startsWith('#') && line.includes('='))
      .map((line) => {
        const [key, ...valueParts] = line.split('=')
        return [key, valueParts.join('=').replace(/^["']|["']$/g, '')]
      }),
  )
}

const envFile = readDotEnvLocal()
const missing = requiredKeys.filter((key) => !(process.env[key] || envFile[key]))

if (missing.length > 0) {
  console.error('VisaQore launch env missing:')
  for (const key of missing) {
    console.error(`- ${key}`)
  }
  console.error('\nCreate .env.local or set these in the hosting provider before deploy.')
  process.exit(1)
}

console.log('VisaQore launch env ready:')
for (const key of requiredKeys) {
  console.log(`- ${key}`)
}
