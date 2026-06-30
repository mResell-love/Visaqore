import { mkdirSync, writeFileSync } from 'node:fs'
import { createServer } from 'node:http'

const port = Number(process.env.PORT ?? 8787)
const outputDir = process.env.WEBHOOK_OUTPUT_DIR ?? 'tmp/webhooks'

mkdirSync(outputDir, { recursive: true })

function readBody(request) {
  return new Promise((resolve, reject) => {
    let body = ''
    request.setEncoding('utf8')
    request.on('data', (chunk) => {
      body += chunk
    })
    request.on('end', () => resolve(body))
    request.on('error', reject)
  })
}

function parseBody(body) {
  try {
    return JSON.parse(body)
  } catch {
    return { raw: body }
  }
}

const server = createServer(async (request, response) => {
  if (request.method === 'OPTIONS') {
    response.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'content-type',
    })
    response.end()
    return
  }

  if (request.method !== 'POST') {
    response.writeHead(200, { 'Content-Type': 'text/plain' })
    response.end('VisaQore local webhook receiver. POST /intake or /events.\n')
    return
  }

  const body = await readBody(request)
  const payload = parseBody(body)
  const safePath = request.url?.includes('event') ? 'event' : 'intake'
  const filename = `${outputDir}/${new Date().toISOString()}-${safePath}.json`

  writeFileSync(
    filename,
    JSON.stringify(
      {
        receivedAt: new Date().toISOString(),
        path: request.url,
        headers: request.headers,
        payload,
      },
      null,
      2,
    ),
  )

  console.log(`Saved ${filename}`)
  response.writeHead(200, {
    'Access-Control-Allow-Origin': '*',
    'Content-Type': 'application/json',
  })
  response.end(JSON.stringify({ ok: true, file: filename }))
})

server.listen(port, '127.0.0.1', () => {
  console.log(`VisaQore local webhook receiver running at http://127.0.0.1:${port}`)
  console.log(`Use http://127.0.0.1:${port}/intake and http://127.0.0.1:${port}/events`)
})
