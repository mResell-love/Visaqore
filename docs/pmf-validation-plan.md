# VisaQore PMF Validation Plan

## Starting wedge

Schengen visa file preparation for Indian applicants.

The service promise is narrow:

> Get your Schengen file ready in 24 hours.

Do not sell legal advice, visa approval, relocation strategy, or a generic immigration platform.

## North Star

Submission-ready paid visa files delivered per week.

Target by week 10: 20+ per week.

## Pirate Metrics

| Stage | Metric | Week 2 | Week 6 | Week 10 |
| --- | ---: | ---: | ---: | ---: |
| Acquisition | Qualified visitors/leads | 100 | 300 | 500 |
| Activation | Paid and completed intake | 5 | 25 | 50 |
| Revenue | Paid strangers | 5 | 25 | 50 |
| Revenue | Average revenue per case | $29 | $49 | $49+ |
| Retention | Repeat/family/second traveler cases | 0 | 10% | 30% |
| Referral | Cases from referral | 0 | 5% | 15% |
| Delivery | Human minutes per case | 90 | 45 | 30 |
| Margin | Gross margin after human QA | 40% | 60% | 70% |

## Weekly operating cadence

Every Friday, update:

- leads contacted
- landing visitors
- checkout clicks
- paid customers
- completed intake forms
- delivered files
- average human minutes per case
- gross margin
- refunds
- referrals
- strongest customer quote
- top objection

Use `templates/lead-tracker.csv` for daily lead status and `templates/weekly-metrics.csv` for the Friday snapshot.

Use the event webhook as the source of truth for:

- landing visitors: `page_view`
- checkout intent: `checkout_clicked`
- intake completion: `intake_submitted`
- channel attribution: `utm_source`, `utm_campaign`, `ref`

Use Stripe as the source of truth for paid customers and revenue. Do not count an intake as paid unless Stripe confirms payment or the return URL includes `paid=1` after a real Payment Link checkout.

During the first no-backend tests, use the local PMF dashboard at `/#dashboard` to inspect browser-captured events and cases. Export JSON every Friday before clearing local data.

Use the operator case log in `/#dashboard` to record:

- delivery status
- human minutes
- delivery cost
- testimonial captured
- referral captured

These fields feed delivered files, average human minutes, gross margin, referrals, and testimonials.

## Go / no-go gates

### Week 2

Continue only if 5 strangers pay or at least 15 strangers ask for the payment link.

### Week 6

Continue only if one acquisition channel repeatedly creates paid cases.

### Week 10

Scale only if:

- 50+ paid strangers
- 20+ paid cases in the latest 14 days
- 70%+ gross margin
- under 30 minutes human work per case
- 15%+ referral-driven cases
- at least 10 strong testimonials

If these fail but customers still pay, narrow the corridor further before adding features.

## First channels to test

1. India Schengen/VFS Facebook groups
2. Reddit travel and visa threads
3. WhatsApp communities via manual referrals
4. Micro-creators focused on Europe travel from India
5. Google Search ads only after one organic/manual channel converts

Use `docs/gtm/outreach-scripts.md` for manual outreach and `docs/gtm/customer-interview-script.md` for calls/chats.

## Founder roles

Love owns:

- app changes
- intake workflow
- AI checklist/cover-letter workflow
- delivery time reduction
- case QA

Linus owns:

- customer conversations
- outbound
- pricing
- testimonials
- weekly PMF metrics

## What not to build yet

- account system
- dashboard login
- multi-country immigration routes
- direct government portal automation
- approval prediction
- lawyer marketplace
- B2B agency portal

Build these only after the paid file-prep service repeats.
