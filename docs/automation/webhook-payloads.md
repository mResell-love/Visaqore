# Webhook Payloads

VisaQore uses two no-code webhooks during PoC:

1. Intake webhook: one row per case
2. Event webhook: one row per funnel event

The browser sends `text/plain` JSON with `no-cors`. In Make/Zapier, parse the raw body as JSON before mapping fields.

## Intake payload

Example:

```json
{
  "caseId": "VQ-123456",
  "createdAt": "2026-06-23T12:00:00.000Z",
  "source": "visaqore-poc",
  "acquisition": {
    "utmSource": "facebook",
    "utmMedium": "group",
    "utmCampaign": "india-france-week1",
    "utmContent": "",
    "referralCode": "love",
    "channel": "",
    "referrer": "",
    "landingUrl": "https://your-domain.com/?utm_source=facebook"
  },
  "payment": {
    "paid": true,
    "paidPlan": "premium",
    "stripeSessionId": "cs_test_123",
    "paymentStatus": ""
  },
  "plan": {
    "id": "premium",
    "name": "24h submission file",
    "price": "$49",
    "amountUsd": 49
  },
  "form": {
    "fullName": "Aarav Sharma",
    "email": "aarav@example.com",
    "whatsapp": "+919999999999",
    "city": "Mumbai",
    "documentLink": "https://drive.google.com/folder",
    "destination": "France",
    "visaType": "Tourism",
    "travelDate": "2026-08-14",
    "travelers": "1",
    "appointmentStatus": "Booked",
    "documentsReady": "Some documents ready",
    "previousRefusal": "No",
    "notes": "Appointment next week"
  },
  "selectedFiles": ["passport.pdf", "bank-statement.pdf"]
}
```

## Airtable case fields

Create a table named `Cases`.

| Airtable field | Type | Source |
| --- | --- | --- |
| Case ID | Single line text | `caseId` |
| Created At | Date/time | `createdAt` |
| Status | Single select | default `New` |
| Paid | Checkbox | `payment.paid` |
| Stripe Session ID | Single line text | `payment.stripeSessionId` |
| Plan | Single select | `plan.id` |
| Amount USD | Number | `plan.amountUsd` |
| Full Name | Single line text | `form.fullName` |
| Email | Email | `form.email` |
| WhatsApp | Phone/text | `form.whatsapp` |
| City | Single line text | `form.city` |
| Destination | Single select | `form.destination` |
| Visa Type | Single select | `form.visaType` |
| Travel Date | Date | `form.travelDate` |
| Travelers | Number | `form.travelers` |
| Appointment Status | Single select | `form.appointmentStatus` |
| Documents Ready | Single select | `form.documentsReady` |
| Previous Refusal | Single select | `form.previousRefusal` |
| Document Link | URL | `form.documentLink` |
| Selected Files | Long text | `selectedFiles.join(", ")` |
| Notes | Long text | `form.notes` |
| UTM Source | Single line text | `acquisition.utmSource` |
| UTM Campaign | Single line text | `acquisition.utmCampaign` |
| Referral Code | Single line text | `acquisition.referralCode` |
| Landing URL | URL | `acquisition.landingUrl` |
| Human Minutes | Number | operator fills later |
| Delivery Cost USD | Number | operator fills later |
| Delivered At | Date/time | operator fills later |
| Testimonial Captured | Checkbox | operator fills later |
| Referral Captured | Checkbox | operator fills later |

## Event payload

Example:

```json
{
  "id": "EV-12345678",
  "eventName": "checkout_clicked",
  "createdAt": "2026-06-23T12:00:00.000Z",
  "acquisition": {
    "utmSource": "facebook",
    "utmCampaign": "india-france-week1",
    "referralCode": "love"
  },
  "planId": "premium",
  "planPriceUsd": 49,
  "hasStripeLink": true
}
```

## Airtable event fields

Create a table named `Events`.

| Airtable field | Type | Source |
| --- | --- | --- |
| Event ID | Single line text | `id` |
| Created At | Date/time | `createdAt` |
| Event Name | Single select | `eventName` |
| Case ID | Single line text | `caseId` if present |
| Plan ID | Single line text | `planId` or `selectedPlan` |
| Plan Price USD | Number | `planPriceUsd` |
| UTM Source | Single line text | `acquisition.utmSource` |
| UTM Medium | Single line text | `acquisition.utmMedium` |
| UTM Campaign | Single line text | `acquisition.utmCampaign` |
| Referral Code | Single line text | `acquisition.referralCode` |
| Has Stripe Link | Checkbox | `hasStripeLink` |
| Raw Payload | Long text | full JSON string |

## Make scenario

Intake:

1. Webhooks -> Custom webhook
2. JSON -> Parse JSON from raw body
3. Airtable -> Create record in `Cases`
4. Slack/Email -> Notify operator

Events:

1. Webhooks -> Custom webhook
2. JSON -> Parse JSON from raw body
3. Airtable -> Create record in `Events`

## Done when

- test intake payload creates one `Cases` row
- test event payload creates one `Events` row
- Slack/email operator notification includes Case ID, plan, paid status, name, WhatsApp, destination, travel date, and document link
