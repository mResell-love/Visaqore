# VisaQore PoC

Smallest testable Schengen Visa File Agent for Indian applicants.

## Offer

We get your Schengen file ready in 24 hours.

This is document preparation, checklist review, cover letter drafting, itinerary review, and submission-ready handoff. It is not legal advice and does not guarantee approval.

## Run locally

```bash
npm install
npm run dev
```

## Verify

```bash
npm run build
npm run lint
npm run smoke
npm run test:e2e
npm run test:visual
npm run test:prelaunch
```

Visual screenshots are written to `test-results/visual` and ignored by git.

`npm run test:prelaunch` builds the app with fake local Stripe return URLs,
starts a local webhook receiver, completes a paid Premium intake in Chromium, and
verifies that intake and event payloads were saved to `tmp/prelaunch-webhooks`.

Before launch, also run:

```bash
npm run check:launch
```

This fails if Stripe links, intake webhook, event webhook, or upload link are missing from `.env.local` or the shell environment.

## Deploy

Deployment runbook: [docs/deploy/deployment-runbook.md](docs/deploy/deployment-runbook.md)

After deploying, run:

```bash
VISAQORE_BASE_URL=https://YOUR_DOMAIN npm run smoke
```

## Stripe Payment Links

Create three Stripe Payment Links and put them in `.env.local`:

```bash
VITE_STRIPE_BASIC_URL=https://buy.stripe.com/...
VITE_STRIPE_PREMIUM_URL=https://buy.stripe.com/...
VITE_STRIPE_FAMILY_URL=https://buy.stripe.com/...
```

If these are missing, the buttons scroll to intake so the PoC can still be tested.

Set each Stripe Payment Link success/confirmation redirect URL to the deployed page with plan and paid parameters:

```text
https://your-domain.com/?paid=1&plan=basic&session_id={CHECKOUT_SESSION_ID}#intake
https://your-domain.com/?paid=1&plan=premium&session_id={CHECKOUT_SESSION_ID}#intake
https://your-domain.com/?paid=1&plan=family&session_id={CHECKOUT_SESSION_ID}#intake
```

This lets the PoC show "Payment received", preselect the plan, and attach the Stripe session id to the intake case.

## Intake webhook

For the fastest live ops flow, create a Make/Zapier webhook that writes to Airtable, Notion, Google Sheets, or Slack.

Webhook schema and Airtable mapping: [docs/automation/webhook-payloads.md](docs/automation/webhook-payloads.md)

Put the webhook in `.env.local`:

```bash
VITE_INTAKE_WEBHOOK_URL=https://hook.eu2.make.com/...
```

The app sends a JSON payload with:

- case id
- selected plan
- contact details
- destination and visa type
- appointment status
- document folder link
- selected local file names
- notes

The browser sends this as `text/plain` JSON with `no-cors` mode so a Make/Zapier webhook can receive it without a backend proxy. Parse the raw request body as JSON in the automation.

If the webhook is missing or fails, the case is still saved in browser `localStorage` and can be emailed from the confirmation card.

Local webhook test:

```bash
npm run webhook:local
```

Then set:

```bash
VITE_INTAKE_WEBHOOK_URL=http://127.0.0.1:8787/intake
VITE_EVENT_WEBHOOK_URL=http://127.0.0.1:8787/events
```

Incoming payloads are saved to `tmp/webhooks`.

## Event webhook

For PMF tracking, create a second Make/Zapier webhook and add:

```bash
VITE_EVENT_WEBHOOK_URL=https://hook.eu2.make.com/...
```

The app logs these events:

- `page_view`
- `plan_selected`
- `checkout_clicked`
- `intake_submitted`

Each event includes UTM/source/referral data when present. The app also stores events locally under `visaqore:events`.

Use campaign URLs like:

```text
https://your-domain.com/?utm_source=facebook&utm_medium=group&utm_campaign=india-schengen-v1&ref=love
```

## Document upload

Create a Google Drive, Dropbox, Tally, or Typeform upload link and add:

```bash
VITE_DOCUMENT_UPLOAD_URL=https://...
```

The current PoC records selected file names but does not upload binary files directly. Use the upload link for real documents until a backend is added.

## PoC targets

- 3 paid strangers in 7 days
- 50 paid strangers in 10 weeks
- 70%+ gross margin
- Under 30 minutes human delivery time per case
- 15%+ referral-driven cases by week 10

Detailed validation plan: [docs/pmf-validation-plan.md](docs/pmf-validation-plan.md)

Operator delivery SOP: [docs/operator-sop.md](docs/operator-sop.md)

AI delivery kit: [docs/ai-delivery-kit.md](docs/ai-delivery-kit.md)

First corridor checklist: [docs/corridors/india-france-tourist.md](docs/corridors/india-france-tourist.md)

Customer package template: [docs/customer-package-template.md](docs/customer-package-template.md)

Trust and compliance notes: [docs/trust-and-compliance.md](docs/trust-and-compliance.md)

Decision log: [docs/decision-log.md](docs/decision-log.md)

Week 1 launch kit: [docs/gtm/week-1-launch-kit.md](docs/gtm/week-1-launch-kit.md)

Outreach scripts: [docs/gtm/outreach-scripts.md](docs/gtm/outreach-scripts.md)

Customer interview script: [docs/gtm/customer-interview-script.md](docs/gtm/customer-interview-script.md)

10-week experiment map: [docs/gtm/10-week-experiment-map.md](docs/gtm/10-week-experiment-map.md)

Lead tracker template: [templates/lead-tracker.csv](templates/lead-tracker.csv)

Weekly metrics template: [templates/weekly-metrics.csv](templates/weekly-metrics.csv)

Experiment log template: [templates/experiment-log.csv](templates/experiment-log.csv)

## Local PMF dashboard

Open:

```text
http://127.0.0.1:5173/#dashboard
```

The dashboard reads browser `localStorage` and shows:

- page views
- checkout clicks
- completed intakes
- paid cases captured from Stripe return links
- tracked revenue
- referral cases
- SLA risk for due-soon or overdue paid cases
- recent cases and events

Use `Seed demo data` to test the view without real traffic. Use `Export JSON` for a weekly PMF snapshot.

## Current workflow

1. Visitor selects a plan.
2. If Stripe links exist, visitor goes to Stripe.
3. Visitor fills intake and adds a document folder link.
4. Intake posts to webhook if configured.
5. Intake is also stored in browser localStorage.
6. Operator emails the case summary to `ops@visaqore.com` from the confirmation box if needed.

## Next backend step

Replace localStorage + mailto with:

- Stripe webhook
- case database
- document upload
- operator dashboard
- automated file checklist and cover letter generation
