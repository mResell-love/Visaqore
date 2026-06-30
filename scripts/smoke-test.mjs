const baseUrl = process.env.VISAQORE_BASE_URL ?? 'http://127.0.0.1:5173'

const checks = [
  {
    name: 'home page loads',
    url: `${baseUrl}/`,
    expectedHtml: ['VisaQore | Schengen Visa File Agent', 'id="root"'],
    expectedBundle: ['Get your Schengen file ready', 'VisaQore'],
  },
  {
    name: 'paid return URL loads',
    url: `${baseUrl}/?paid=1&plan=premium&session_id=smoke_session#intake`,
    expectedHtml: ['VisaQore | Schengen Visa File Agent', 'id="root"'],
    expectedBundle: ['Payment received', 'Schengen file ready'],
  },
]

function resolveUrl(path) {
  return new URL(path, baseUrl).toString()
}

function getBundleUrl(html) {
  const matches = [...html.matchAll(/<script[^>]+type="module"[^>]+src="([^"]+)"/g)]
  const appScript = matches
    .map((match) => match[1])
    .find((src) => !src.includes('/@vite/client'))

  if (!appScript) {
    throw new Error('missing app module script')
  }

  return resolveUrl(appScript)
}

async function getAppSourceText(html) {
  const bundleUrl = getBundleUrl(html)

  if (bundleUrl.includes('/src/main.tsx')) {
    const devSource = await fetch(resolveUrl('/src/App.tsx'))

    if (!devSource.ok) {
      throw new Error(`dev source failed: ${devSource.status} ${devSource.statusText}`)
    }

    return devSource.text()
  }

  const bundleResponse = await fetch(bundleUrl)

  if (!bundleResponse.ok) {
    throw new Error(
      `bundle failed: ${bundleResponse.status} ${bundleResponse.statusText}`,
    )
  }

  return bundleResponse.text()
}

async function run() {
  for (const check of checks) {
    const response = await fetch(check.url)

    if (!response.ok) {
      throw new Error(`${check.name} failed: ${response.status} ${response.statusText}`)
    }

    const body = await response.text()

    for (const expectedText of check.expectedHtml) {
      if (!body.includes(expectedText)) {
        throw new Error(`${check.name} missing expected HTML text: ${expectedText}`)
      }
    }

    const bundle = await getAppSourceText(body)

    for (const expectedText of check.expectedBundle) {
      if (!bundle.includes(expectedText)) {
        throw new Error(`${check.name} missing expected bundle text: ${expectedText}`)
      }
    }

    console.log(`PASS ${check.name}`)
  }
}

run().catch((error) => {
  console.error(error)
  process.exit(1)
})
