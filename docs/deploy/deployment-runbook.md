# Deployment Runbook

Goal: get VisaQore live with checkout, intake, event tracking, and a smoke test.

## 1. Required environment variables

Set these in Vercel or Netlify before production deploy:

```bash
VITE_STRIPE_BASIC_URL=
VITE_STRIPE_PREMIUM_URL=
VITE_STRIPE_FAMILY_URL=
VITE_INTAKE_WEBHOOK_URL=
VITE_DOCUMENT_UPLOAD_URL=
VITE_EVENT_WEBHOOK_URL=
```

Vite reads these at build time. If you change them, redeploy.

Before launch, run locally or in CI:

```bash
npm run check:launch
```

This fails if any required launch setting is missing.

## 2. Stripe Payment Links

Create three Payment Links:

- Basic file check: $29
- Premium 24h submission file: $49
- Family pack: $99

Set the success URL on each link:

```text
https://YOUR_DOMAIN/?paid=1&plan=basic&session_id={CHECKOUT_SESSION_ID}#intake
https://YOUR_DOMAIN/?paid=1&plan=premium&session_id={CHECKOUT_SESSION_ID}#intake
https://YOUR_DOMAIN/?paid=1&plan=family&session_id={CHECKOUT_SESSION_ID}#intake
```

Stripe remains the source of truth for revenue.

## 3. Intake and event automations

Create two Make/Zapier webhooks:

1. Intake webhook -> Airtable/Sheets/Notion/Slack case row
2. Event webhook -> Airtable/Sheets event row

The app posts `text/plain` JSON with `no-cors`. Parse the raw body as JSON.

Payload schema and Airtable field mapping: [../automation/webhook-payloads.md](../automation/webhook-payloads.md)

Before Make/Zapier is ready, test locally:

```bash
npm run webhook:local
```

Use:

```bash
VITE_INTAKE_WEBHOOK_URL=http://127.0.0.1:8787/intake
VITE_EVENT_WEBHOOK_URL=http://127.0.0.1:8787/events
```

## 4. Deploy

Run the gate first:

```bash
npm run check:launch
npm run build
```

### Vercel

```bash
vercel --prod
```

The repo includes `vercel.json`.

### Netlify

```bash
netlify deploy --prod --dir=dist
```

The repo includes `netlify.toml`.

## 5. Smoke test

Before deploy, run:

```bash
npm run lint
npm run smoke
npm run test:e2e
npm run test:visual
npm run test:prelaunch
```

The visual test saves desktop, mobile, and dashboard screenshots to `test-results/visual`.
The prelaunch test simulates Stripe success locally and verifies intake plus event webhooks.

After deploy:

```bash
VISAQORE_BASE_URL=https://YOUR_DOMAIN npm run smoke
```

Expected:

```text
PASS home page loads
PASS paid return URL loads
```

## 6. First campaign URLs

```text
https://YOUR_DOMAIN/?utm_source=manual&utm_medium=dm&utm_campaign=india-france-week1&ref=love
https://YOUR_DOMAIN/?utm_source=manual&utm_medium=dm&utm_campaign=india-france-week1&ref=linus
https://YOUR_DOMAIN/?utm_source=facebook&utm_medium=group&utm_campaign=india-france-week1
https://YOUR_DOMAIN/?utm_source=reddit&utm_medium=comment&utm_campaign=india-france-week1
https://YOUR_DOMAIN/?utm_source=whatsapp&utm_medium=referral&utm_campaign=india-france-week1
```

## 7. Done when

- live page loads
- Stripe test payment returns to `#intake`
- intake creates a case row
- event webhook receives `page_view`, `checkout_clicked`, and `intake_submitted`
- PMF dashboard shows the case locally during test
- operator can deliver one file package using the SOP
