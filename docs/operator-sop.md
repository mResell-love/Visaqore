# VisaQore Operator SOP

## Goal

Deliver a submission-ready Schengen visa file with less than 30 minutes of human work.

## Case states

1. Paid
2. Intake complete
3. Documents received
4. AI review complete
5. Human QA complete
6. Delivered
7. Follow-up requested

## 30-minute delivery checklist

Use the local PMF dashboard SLA column before opening a case:

- Premium: 24h SLA
- Basic: 48h SLA
- Family: 48h SLA until delivery time proves it can be 24h
- `Due soon` or `Overdue` cases are handled before new outreach or non-urgent edits

### Minute 0-5: Triage

- Confirm plan, destination, travel date, appointment status, and traveler count.
- Check if travel date is within 14 days. If yes, mark urgent.
- Check previous refusal. If yes, require refusal letter before delivery.

### Minute 5-15: Document review

Check only for file readiness:

- passport validity and scan quality
- photo availability
- bank statement date range
- employment/student proof
- accommodation proof
- flight or itinerary proof
- travel insurance
- invitation letter if family/business visit

Do not give legal advice. If a case needs interpretation of eligibility or refusal strategy, escalate.

### Minute 15-23: Generate package

Create:

- missing-document report
- embassy-specific checklist
- cover letter draft for Premium/Family
- file order instructions
- appointment-day checklist

Use:

- [AI delivery kit](ai-delivery-kit.md)
- [India -> France tourist checklist](corridors/india-france-tourist.md)
- [Customer package template](customer-package-template.md)

Shortcut: in the local PMF dashboard, use each case row's `AI prompt` and `Package draft` downloads to generate the first draft without rebuilding the case context manually.

### Minute 23-30: Human QA and delivery

- Verify names match passport.
- Verify dates match itinerary.
- Verify destination and consulate are consistent.
- Send final package with disclaimer.

## Escalation triggers

Escalate before delivery if:

- previous refusal exists and refusal letter is missing
- travel purpose is unclear
- sponsor/invitation documents conflict
- financial proof looks insufficient
- passport validity is near expiry
- minor child travels without both parents
- customer asks for approval odds or legal interpretation

## Delivery message

Subject: Your VisaQore Schengen file is ready

Body:

Your submission-ready Schengen visa file is attached.

Included:

- document checklist
- missing-document notes
- file order
- cover letter draft if included in your plan
- appointment-day checklist

VisaQore provides document preparation and file-readiness support only. We do not provide legal advice and cannot guarantee visa approval.

Reply to this email if you want us to review new documents before your appointment.

## Metrics to log per case

- plan
- paid amount
- acquisition source
- delivery time
- SLA status at delivery
- human minutes
- refund requested yes/no
- referred another applicant yes/no
- testimonial captured yes/no
