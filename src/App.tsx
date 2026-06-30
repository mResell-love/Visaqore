import { useEffect, useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import './App.css'
import Home from './components/Home'
import CountryVisaPage from './components/CountryVisaPage'
import { Login } from './components/Login'

type PlanId = 'basic' | 'premium' | 'family'

type AcquisitionData = {
  utmSource: string
  utmMedium: string
  utmCampaign: string
  utmContent: string
  referralCode: string
  channel: string
  referrer: string
  landingUrl: string
}

type PaymentData = {
  paid: boolean
  paidPlan: string
  stripeSessionId: string
  paymentStatus: string
}

type StoredEvent = {
  id?: string
  eventName?: string
  createdAt?: string
  acquisition?: Partial<AcquisitionData>
  payment?: Partial<PaymentData>
  planId?: string
  selectedPlan?: string
  planPriceUsd?: number
}

type StoredCase = {
  caseId: string
  createdAt: string
  acquisition?: Partial<AcquisitionData>
  payment?: Partial<PaymentData>
  plan?: {
    id?: PlanId
    name?: string
    price?: string
    amountUsd?: number
  }
  form?: Partial<IntakeForm>
  selectedFiles?: string[]
  operator?: OperatorFields
}

type OperatorFields = {
  status?: 'new' | 'in_review' | 'waiting_docs' | 'delivered' | 'refunded'
  humanMinutes?: number
  deliveryCostUsd?: number
  deliveredAt?: string
  testimonialCaptured?: boolean
  referralCaptured?: boolean
  operatorNotes?: string
}

type IntakeForm = {
  fullName: string
  email: string
  whatsapp: string
  city: string
  documentLink: string
  destination: string
  visaType: string
  travelDate: string
  travelers: string
  appointmentStatus: string
  documentsReady: string
  previousRefusal: string
  notes: string
}

const checkoutLinks: Record<PlanId, string | undefined> = {
  basic: import.meta.env.VITE_STRIPE_BASIC_URL,
  premium: import.meta.env.VITE_STRIPE_PREMIUM_URL,
  family: import.meta.env.VITE_STRIPE_FAMILY_URL,
}

const intakeWebhookUrl = import.meta.env.VITE_INTAKE_WEBHOOK_URL
const documentUploadUrl = import.meta.env.VITE_DOCUMENT_UPLOAD_URL
const eventWebhookUrl = import.meta.env.VITE_EVENT_WEBHOOK_URL

const launchChecks = [
  {
    label: 'Basic Stripe link',
    configured: Boolean(checkoutLinks.basic),
    detail: 'VITE_STRIPE_BASIC_URL',
  },
  {
    label: 'Premium Stripe link',
    configured: Boolean(checkoutLinks.premium),
    detail: 'VITE_STRIPE_PREMIUM_URL',
  },
  {
    label: 'Family Stripe link',
    configured: Boolean(checkoutLinks.family),
    detail: 'VITE_STRIPE_FAMILY_URL',
  },
  {
    label: 'Intake webhook',
    configured: Boolean(intakeWebhookUrl),
    detail: 'VITE_INTAKE_WEBHOOK_URL',
  },
  {
    label: 'Document upload link',
    configured: Boolean(documentUploadUrl),
    detail: 'VITE_DOCUMENT_UPLOAD_URL',
  },
  {
    label: 'Event webhook',
    configured: Boolean(eventWebhookUrl),
    detail: 'VITE_EVENT_WEBHOOK_URL',
  },
]

const campaignTemplates = [
  {
    owner: 'Love',
    channel: 'Manual DM',
    urlParams: 'utm_source=manual&utm_medium=dm&utm_campaign=india-france-week1&ref=love',
    goal: 'Founder-led replies and payment-link requests',
  },
  {
    owner: 'Linus',
    channel: 'Manual DM',
    urlParams: 'utm_source=manual&utm_medium=dm&utm_campaign=india-france-week1&ref=linus',
    goal: 'Outbound volume and objection testing',
  },
  {
    owner: 'Shared',
    channel: 'Facebook groups',
    urlParams: 'utm_source=facebook&utm_medium=group&utm_campaign=india-france-week1',
    goal: 'Group posts and comment replies',
  },
  {
    owner: 'Shared',
    channel: 'Reddit',
    urlParams: 'utm_source=reddit&utm_medium=comment&utm_campaign=india-france-week1',
    goal: 'Thread replies where visa-file help is relevant',
  },
  {
    owner: 'Customers',
    channel: 'WhatsApp referral',
    urlParams: 'utm_source=whatsapp&utm_medium=referral&utm_campaign=india-france-week1',
    goal: 'Referral asks after every delivered file',
  },
]

const plans: Array<{
  id: PlanId
  name: string
  price: string
  promise: string
  includes: string[]
  amountUsd: number
}> = [
  {
    id: 'basic',
    name: 'Basic file check',
    price: '$29',
    amountUsd: 29,
    promise: 'Document checklist, gap report, embassy-specific file order.',
    includes: ['48h delivery', 'One traveler', 'Email delivery'],
  },
  {
    id: 'premium',
    name: '24h submission file',
    price: '$49',
    amountUsd: 49,
    promise: 'Everything in Basic plus cover letter and itinerary review.',
    includes: ['24h delivery', 'Human QA', 'WhatsApp status updates'],
  },
  {
    id: 'family',
    name: 'Family pack',
    price: '$99',
    amountUsd: 99,
    promise: 'One shared travel file for couples or families applying together.',
    includes: ['Up to 4 travelers', 'Shared itinerary', 'Document matching'],
  },
]

const initialForm: IntakeForm = {
  fullName: '',
  email: '',
  whatsapp: '',
  city: '',
  documentLink: '',
  destination: 'France',
  visaType: 'Tourism',
  travelDate: '',
  travelers: '1',
  appointmentStatus: 'Not booked yet',
  documentsReady: 'Some documents ready',
  previousRefusal: 'No',
  notes: '',
}

const proofPoints = [
  ['24h', 'Premium file delivery SLA'],
  ['Human QA', 'final review before delivery'],
  ['Refund', 'service fee refunded if file delivery is late'],
]

const deliverables = [
  'Embassy-specific checklist',
  'Gap and mismatch report',
  'Cover letter draft',
  'Appointment-day file order',
  'Submission-ready PDF handoff',
]

const trustItems = [
  {
    title: 'Clear scope',
    body: 'We prepare and organize the document file. We do not provide legal advice or approval guarantees.',
  },
  {
    title: 'Human QA',
    body: 'Every Premium and Family file gets a final human review before delivery.',
  },
  {
    title: 'Delivery promise',
    body: 'If we cannot deliver the paid package within the stated delivery window, we refund the service fee.',
  },
]

const faqs = [
  {
    question: 'Do you guarantee visa approval?',
    answer:
      'No. Nobody should honestly guarantee approval. VisaQore prepares your document package and checks for missing documents and inconsistencies.',
  },
  {
    question: 'Is this legal advice?',
    answer:
      'No. This is document preparation and file-readiness support. Cases that require legal interpretation, refusal strategy, or eligibility advice should be escalated to a qualified professional.',
  },
  {
    question: 'What happens after I pay?',
    answer:
      'You complete intake, share your document folder, and we return the selected package by email or WhatsApp within the delivery window.',
  },
  {
    question: 'Can I get a refund?',
    answer:
      'If we cannot deliver the paid file-prep package within the promised delivery window, we refund the VisaQore service fee. Government, VFS, insurance, booking, or third-party fees are not included.',
  },
]

function isPlanId(value: string | null): value is PlanId {
  return value === 'basic' || value === 'premium' || value === 'family'
}

function getSearchParams() {
  return new URLSearchParams(window.location.search)
}

function getInitialPlan(): PlanId {
  const plan = getSearchParams().get('plan')
  return isPlanId(plan) ? plan : 'premium'
}

function getAcquisitionData(): AcquisitionData {
  const params = getSearchParams()

  return {
    utmSource: params.get('utm_source') ?? '',
    utmMedium: params.get('utm_medium') ?? '',
    utmCampaign: params.get('utm_campaign') ?? '',
    utmContent: params.get('utm_content') ?? '',
    referralCode: params.get('ref') ?? '',
    channel: params.get('channel') ?? '',
    referrer: document.referrer,
    landingUrl: window.location.href,
  }
}

function getPaymentData(): PaymentData {
  const params = getSearchParams()
  const paymentStatus = params.get('payment') ?? params.get('status') ?? ''
  const paid = params.get('paid') === '1' || paymentStatus === 'paid'

  return {
    paid,
    paidPlan: params.get('plan') ?? '',
    stripeSessionId: params.get('session_id') ?? '',
    paymentStatus,
  }
}

function storeEvent(eventName: string, payload: Record<string, unknown>) {
  const event = {
    id: `EV-${Date.now().toString().slice(-8)}`,
    eventName,
    createdAt: new Date().toISOString(),
    ...payload,
  }
  const currentEvents = JSON.parse(localStorage.getItem('visaqore:events') ?? '[]')
  localStorage.setItem('visaqore:events', JSON.stringify([...currentEvents, event]))

  if (eventWebhookUrl) {
    void fetch(eventWebhookUrl, {
      body: JSON.stringify(event),
      headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
      method: 'POST',
      mode: 'no-cors',
    }).catch((error) => console.error(error))
  }
}

function parseJson<T>(value: string | null, fallback: T): T {
  if (!value) {
    return fallback
  }

  try {
    return JSON.parse(value) as T
  } catch {
    return fallback
  }
}

function getStoredEvents(): StoredEvent[] {
  return parseJson<StoredEvent[]>(localStorage.getItem('visaqore:events'), [])
}

function getStoredCases(): StoredCase[] {
  return Object.keys(localStorage)
    .filter((key) => key.startsWith('visaqore:VQ-'))
    .map((key) => parseJson<StoredCase | null>(localStorage.getItem(key), null))
    .filter((item): item is StoredCase => Boolean(item?.caseId))
    .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt))
}

function getCaseRevenue(caseItem: StoredCase) {
  if (!caseItem.payment?.paid) {
    return 0
  }

  return caseItem.plan?.amountUsd ?? 0
}

function getCaseSource(caseItem: StoredCase) {
  return (
    caseItem.acquisition?.utmSource ||
    caseItem.acquisition?.channel ||
    caseItem.acquisition?.referralCode ||
    'direct'
  )
}

function getCaseMargin(caseItem: StoredCase) {
  return getCaseRevenue(caseItem) - (caseItem.operator?.deliveryCostUsd ?? 0)
}

function getPlanDeliveryHours(caseItem: StoredCase) {
  if (caseItem.plan?.id === 'premium') {
    return 24
  }

  return 48
}

function formatRelativeHours(hours: number) {
  const absoluteHours = Math.abs(hours)

  if (absoluteHours < 1) {
    return '<1h'
  }

  return `${Math.round(absoluteHours)}h`
}

function getCaseSla(caseItem: StoredCase) {
  const deliveryHours = getPlanDeliveryHours(caseItem)
  const createdAt = Date.parse(caseItem.createdAt)
  const deadlineMs = createdAt + deliveryHours * 60 * 60 * 1000
  const remainingHours = (deadlineMs - Date.now()) / (60 * 60 * 1000)
  const delivered = caseItem.operator?.status === 'delivered'
  const refunded = caseItem.operator?.status === 'refunded'

  if (delivered) {
    return {
      label: 'Delivered',
      status: 'delivered',
      detail: caseItem.operator?.deliveredAt
        ? new Date(caseItem.operator.deliveredAt).toLocaleString()
        : 'Marked delivered',
      deliveryHours,
      deadlineAt: new Date(deadlineMs).toISOString(),
    }
  }

  if (refunded) {
    return {
      label: 'Closed',
      status: 'closed',
      detail: 'Refunded',
      deliveryHours,
      deadlineAt: new Date(deadlineMs).toISOString(),
    }
  }

  if (remainingHours <= 0) {
    return {
      label: 'Overdue',
      status: 'overdue',
      detail: `${formatRelativeHours(remainingHours)} late`,
      deliveryHours,
      deadlineAt: new Date(deadlineMs).toISOString(),
    }
  }

  if (remainingHours <= 4) {
    return {
      label: 'Due soon',
      status: 'due-soon',
      detail: `${formatRelativeHours(remainingHours)} left`,
      deliveryHours,
      deadlineAt: new Date(deadlineMs).toISOString(),
    }
  }

  return {
    label: 'On track',
    status: 'on-track',
    detail: `${formatRelativeHours(remainingHours)} left`,
    deliveryHours,
    deadlineAt: new Date(deadlineMs).toISOString(),
  }
}

function updateStoredCase(caseId: string, operator: OperatorFields) {
  const key = `visaqore:${caseId}`
  const storedCase = parseJson<StoredCase | null>(localStorage.getItem(key), null)

  if (!storedCase) {
    return
  }

  const nextCase: StoredCase = {
    ...storedCase,
    operator: {
      ...storedCase.operator,
      ...operator,
      deliveredAt:
        operator.status === 'delivered'
          ? storedCase.operator?.deliveredAt ?? new Date().toISOString()
          : storedCase.operator?.deliveredAt,
    },
  }

  localStorage.setItem(key, JSON.stringify(nextCase))
  storeEvent('operator_case_updated', {
    caseId,
    operator: nextCase.operator,
  })
}

function toDataHref(content: string) {
  return `data:text/markdown;charset=utf-8,${encodeURIComponent(content)}`
}

function getFirstName(fullName?: string) {
  return fullName?.trim().split(/\s+/)[0] || 'there'
}

function buildAiPrompt(caseItem: StoredCase) {
  const form = caseItem.form ?? {}

  return `You are VisaQore's Schengen file-preparation agent.

You prepare document checklists, mismatch reports, cover letter drafts, file order instructions, and appointment-day checklists.

You do not give legal advice. You do not guarantee approval. You do not decide eligibility. If the case requires legal interpretation, you mark it as ESCALATE.

Use only the customer facts and corridor checklist below. If a fact is missing, mark it as missing. Do not invent bookings, dates, employers, addresses, bank balances, or invitation details.

CASE DATA
${JSON.stringify(
  {
    case_id: caseItem.caseId,
    plan: caseItem.plan?.name ?? '',
    applicant: {
      full_name: form.fullName ?? '',
      nationality: 'Indian',
      city: form.city ?? '',
      email: form.email ?? '',
      whatsapp: form.whatsapp ?? '',
    },
    trip: {
      destination: form.destination ?? '',
      visa_type: form.visaType ?? '',
      travel_date: form.travelDate ?? '',
      travelers: form.travelers ?? '',
      appointment_status: form.appointmentStatus ?? '',
    },
    delivery_sla_hours: getPlanDeliveryHours(caseItem),
    documents_received: caseItem.selectedFiles ?? [],
    document_folder_link: form.documentLink ?? '',
    previous_refusal: form.previousRefusal ?? '',
    notes: form.notes ?? '',
  },
  null,
  2,
)}

CORRIDOR CHECKLIST: INDIA -> FRANCE TOURIST
- Scope: short-stay Schengen tourism from India to France.
- Verify against current France-Visas/VFS instructions before final delivery.
- Core documents: France-Visas form/receipt, appointment confirmation, valid passport, passport copy, passport photos, previous passports/Schengen visas if available.
- Passport checks: issued within last 10 years, valid at least 3 months after planned departure from Schengen territory, at least 2 blank pages, clear scan, names match all documents.
- Travel documents: itinerary, return/onward flight reservation or travel plan, accommodation proof, invitation/accommodation certificate if staying with host.
- Financial proof: recent bank statements, income proof if employed, business proof if self-employed, sponsor proof if someone else pays, tax return/ITR if available.
- Ties: employer NOC/leave approval/payslips, business registration, student enrollment/leave letter depending on profile.
- Insurance: travel medical insurance covering at least EUR 30,000 and full Schengen dates.
- Escalate: previous refusal without refusal letter, minor with incomplete parental consent, unclear travel purpose, mismatched dates, France not principal destination, altered/inconsistent documents, customer asks for approval odds or legal advice.

TASK
Create the final VisaQore delivery package with:
1. Case summary
2. File status: READY / NOT READY / ESCALATE
3. Missing facts
4. Missing documents
5. Documents that need correction
6. Cover letter draft
7. Appointment-day file order
8. Appointment-day checklist
9. Escalation notes if any
10. Disclaimer: document preparation only, no legal advice, no approval guarantee

Tone: calm, direct, operational.`
}

function buildCustomerPackageDraft(caseItem: StoredCase) {
  const form = caseItem.form ?? {}
  const firstName = getFirstName(form.fullName)

  return `# VisaQore Schengen File Package

Hi ${firstName},

Your Schengen visa file package is ready.

Included:

1. File-readiness report
2. Missing or corrected document notes
3. Cover letter draft
4. Appointment-day file order
5. Final checklist

VisaQore prepares and organizes your document file. We do not provide legal advice, do not guarantee approval, and do not replace the official France-Visas/VFS instructions for your appointment.

## File-readiness report

Case ID: ${caseItem.caseId}
Plan: ${caseItem.plan?.name ?? '[PLAN]'}
Destination: ${form.destination ?? '[DESTINATION]'}
Visa type: ${form.visaType ?? '[VISA TYPE]'}
Travel date: ${form.travelDate ?? '[TRAVEL DATE]'}
Appointment status: ${form.appointmentStatus ?? '[APPOINTMENT STATUS]'}

Status: [READY / NOT READY / ESCALATE]

## What we checked

- Passport
- France-Visas form/receipt
- Photos
- Itinerary
- Accommodation
- Insurance
- Financial proof
- Employment/business/student proof
- Prior refusals
- Date consistency
- Name consistency

## Documents provided by customer

${(caseItem.selectedFiles ?? []).map((file) => `- ${file}`).join('\n') || '- [NO FILE NAMES CAPTURED]'}

Document folder: ${form.documentLink || '[NO DOCUMENT FOLDER PROVIDED]'}

## Missing documents

- [MISSING DOCUMENT 1]
- [MISSING DOCUMENT 2]

## Corrections needed

- [CORRECTION 1]
- [CORRECTION 2]

## Cover letter draft

[PASTE AI-GENERATED COVER LETTER AFTER HUMAN QA]

## Appointment-day file order

1. Appointment confirmation
2. France-Visas application form and receipt
3. Passport photos
4. Passport original and passport copy
5. Previous Schengen visas/passports if available
6. Cover letter
7. Travel itinerary
8. Flight reservation or travel proof
9. Accommodation proof
10. Travel insurance
11. Financial proof
12. Employment/business/student proof
13. Invitation or host proof if applicable
14. Supporting documents for family/group/minor cases

## Final reminders

- Bring originals and copies where required.
- Do not staple documents unless the visa center instructs you to.
- Make sure travel dates match across all documents.
- Make sure insurance covers the full travel period.
- Bring payment method required by the visa center.

Reply here if you upload updated documents before your appointment.

Best,
VisaQore

---

Internal operator log:

- Human minutes:
- Delivery cost:
- SLA hours: ${getPlanDeliveryHours(caseItem)}
- AI prompt version: local-dashboard-v1
- Source/channel: ${getCaseSource(caseItem)}
- Refund risk:
- Testimonial requested:
- Referral requested:
`
}

function getDashboardSnapshot() {
  const events = getStoredEvents()
  const cases = getStoredCases()
  const slaQueue = cases.map((caseItem) => ({
    caseId: caseItem.caseId,
    plan: caseItem.plan?.name ?? '',
    applicant: caseItem.form?.fullName ?? '',
    ...getCaseSla(caseItem),
  }))
  const pageViews = events.filter((event) => event.eventName === 'page_view').length
  const checkoutClicks = events.filter((event) => event.eventName === 'checkout_clicked').length
  const intakes = events.filter((event) => event.eventName === 'intake_submitted').length
  const paidCases = cases.filter((caseItem) => caseItem.payment?.paid).length
  const deliveredCases = cases.filter(
    (caseItem) => caseItem.operator?.status === 'delivered',
  ).length
  const casesWithMinutes = cases.filter((caseItem) => caseItem.operator?.humanMinutes)
  const avgHumanMinutes =
    casesWithMinutes.length > 0
      ? Math.round(
          casesWithMinutes.reduce(
            (sum, caseItem) => sum + (caseItem.operator?.humanMinutes ?? 0),
            0,
          ) / casesWithMinutes.length,
        )
      : 0
  const revenueUsd = cases.reduce((sum, caseItem) => sum + getCaseRevenue(caseItem), 0)
  const grossMarginUsd = cases.reduce((sum, caseItem) => sum + getCaseMargin(caseItem), 0)
  const grossMarginPct =
    revenueUsd > 0 ? Math.round((grossMarginUsd / revenueUsd) * 100) : 0
  const referrals = cases.filter(
    (caseItem) => caseItem.acquisition?.referralCode || caseItem.operator?.referralCaptured,
  ).length
  const testimonials = cases.filter(
    (caseItem) => caseItem.operator?.testimonialCaptured,
  ).length
  const slaRiskCases = slaQueue.filter((caseItem) =>
    ['due-soon', 'overdue'].includes(caseItem.status),
  ).length
  const latestEvents = [...events].reverse().slice(0, 8)
  const sources = cases.reduce<Record<string, number>>((acc, caseItem) => {
    const source = getCaseSource(caseItem)
    acc[source] = (acc[source] ?? 0) + 1
    return acc
  }, {})

  return {
    events,
    cases,
    slaQueue,
    pageViews,
    checkoutClicks,
    intakes,
    paidCases,
    deliveredCases,
    avgHumanMinutes,
    revenueUsd,
    grossMarginUsd,
    grossMarginPct,
    referrals,
    testimonials,
    slaRiskCases,
    latestEvents,
    sources,
    checkoutRate: pageViews > 0 ? Math.round((checkoutClicks / pageViews) * 100) : 0,
    intakeRate: pageViews > 0 ? Math.round((intakes / pageViews) * 100) : 0,
    paidIntakeRate: intakes > 0 ? Math.round((paidCases / intakes) * 100) : 0,
  }
}

function getCampaignUrl(params: string) {
  const baseUrl = `${window.location.origin}${window.location.pathname}`
  return `${baseUrl}?${params}`
}

function getRepeatCases(cases: StoredCase[]) {
  return cases.filter((caseItem) => {
    const travelerCount = Number(caseItem.form?.travelers ?? 0)
    return caseItem.plan?.id === 'family' || travelerCount > 1
  }).length
}

function getPirateMetrics(snapshot: ReturnType<typeof getDashboardSnapshot>) {
  const repeatCases = getRepeatCases(snapshot.cases)

  return [
    {
      stage: 'Acquisition',
      metric: 'Qualified visitors',
      current: snapshot.pageViews,
      target: 500,
      note: 'Week 10 target',
    },
    {
      stage: 'Activation',
      metric: 'Completed intakes',
      current: snapshot.intakes,
      target: 50,
      note: `${snapshot.intakeRate}% of views`,
    },
    {
      stage: 'Revenue',
      metric: 'Paid strangers',
      current: snapshot.paidCases,
      target: 50,
      note: `$${snapshot.revenueUsd} tracked`,
    },
    {
      stage: 'Retention',
      metric: 'Family/repeat signal',
      current: repeatCases,
      target: Math.ceil(Math.max(snapshot.paidCases, 1) * 0.3),
      note: 'Week 10 target: 30%',
    },
    {
      stage: 'Referral',
      metric: 'Referral cases',
      current: snapshot.referrals,
      target: Math.ceil(Math.max(snapshot.paidCases, 1) * 0.15),
      note: 'Week 10 target: 15%',
    },
    {
      stage: 'Delivery',
      metric: 'Avg human minutes',
      current: snapshot.avgHumanMinutes,
      target: 30,
      note: 'Lower is better',
      inverse: true,
    },
    {
      stage: 'Margin',
      metric: 'Gross margin',
      current: snapshot.grossMarginPct,
      target: 70,
      note: 'After delivery cost',
      suffix: '%',
    },
  ]
}

function seedDemoData() {
  const now = new Date()
  const demoEvents: StoredEvent[] = [
    {
      id: 'EV-DEMO-1',
      eventName: 'page_view',
      createdAt: now.toISOString(),
      acquisition: { utmSource: 'facebook', utmCampaign: 'india-schengen-v1' },
      selectedPlan: 'premium',
    },
    {
      id: 'EV-DEMO-2',
      eventName: 'checkout_clicked',
      createdAt: now.toISOString(),
      acquisition: { utmSource: 'facebook', utmCampaign: 'india-schengen-v1' },
      planId: 'premium',
      planPriceUsd: 49,
    },
    {
      id: 'EV-DEMO-3',
      eventName: 'intake_submitted',
      createdAt: now.toISOString(),
      acquisition: { utmSource: 'facebook', utmCampaign: 'india-schengen-v1' },
      payment: { paid: true, stripeSessionId: 'demo_session' },
      planId: 'premium',
      planPriceUsd: 49,
    },
  ]
  const existingEvents = getStoredEvents().filter(
    (event) => !event.id?.startsWith('EV-DEMO-'),
  )
  localStorage.setItem('visaqore:events', JSON.stringify([...existingEvents, ...demoEvents]))
  localStorage.setItem(
    'visaqore:VQ-DEMO',
    JSON.stringify({
      caseId: 'VQ-DEMO',
      createdAt: now.toISOString(),
      source: 'visaqore-poc',
      acquisition: { utmSource: 'facebook', utmCampaign: 'india-schengen-v1' },
      payment: { paid: true, stripeSessionId: 'demo_session' },
      plan: plans[1],
      form: {
        ...initialForm,
        fullName: 'Aarav Sharma',
        email: 'aarav@example.com',
        whatsapp: '+919999999999',
        city: 'Mumbai',
        documentLink: 'https://drive.google.com/demo-folder',
        travelDate: '2026-08-14',
      },
      selectedFiles: ['passport.pdf', 'bank-statement.pdf'],
      operator: {
        status: 'delivered',
        humanMinutes: 28,
        deliveryCostUsd: 12,
        deliveredAt: now.toISOString(),
        testimonialCaptured: true,
        referralCaptured: false,
        operatorNotes: 'Demo case delivered under 30 minutes.',
      },
    }),
  )
}

function App() {
  const [selectedPlan, setSelectedPlan] = useState<PlanId>(getInitialPlan)
  const [form, setForm] = useState<IntakeForm>(initialForm)
  const [submittedCase, setSubmittedCase] = useState<string | null>(null)
  const [submissionStatus, setSubmissionStatus] = useState<
    'idle' | 'submitting' | 'sent' | 'saved-only' | 'error'
  >('idle')
  const [selectedFiles, setSelectedFiles] = useState<string[]>([])
  const [dashboardRefreshKey, setDashboardRefreshKey] = useState(0)
  
  // Routing state
  const [currentView, setCurrentView] = useState<'home' | 'country' | 'ops'>('home')
  const [activeCountry, setActiveCountry] = useState<string | null>(null)
  
  const acquisitionData = useMemo(getAcquisitionData, [])
  const paymentData = useMemo(getPaymentData, [])

  const selectedPlanData = plans.find((plan) => plan.id === selectedPlan) ?? plans[1]

  useEffect(() => {
    storeEvent('page_view', {
      acquisition: acquisitionData,
      payment: paymentData,
      selectedPlan: getInitialPlan(),
    })

    if (paymentData.paid) {
      document.getElementById('intake')?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [acquisitionData, paymentData])

  const caseSummary = useMemo(() => {
    return [
      `Plan: ${selectedPlanData.name} (${selectedPlanData.price})`,
      `Paid: ${paymentData.paid ? 'Yes' : 'No/unknown'}`,
      `Stripe session: ${paymentData.stripeSessionId || 'Not provided'}`,
      `UTM source: ${acquisitionData.utmSource || 'Not provided'}`,
      `Referral: ${acquisitionData.referralCode || 'Not provided'}`,
      `Name: ${form.fullName}`,
      `Email: ${form.email}`,
      `WhatsApp: ${form.whatsapp}`,
      `City: ${form.city}`,
      `Document link: ${form.documentLink || 'Not provided'}`,
      `Selected files: ${selectedFiles.join(', ') || 'Not provided'}`,
      `Destination: ${form.destination}`,
      `Visa type: ${form.visaType}`,
      `Travel date: ${form.travelDate}`,
      `Travelers: ${form.travelers}`,
      `Appointment: ${form.appointmentStatus}`,
      `Documents: ${form.documentsReady}`,
      `Previous refusal: ${form.previousRefusal}`,
      `Notes: ${form.notes}`,
    ].join('\n')
  }, [acquisitionData, form, paymentData, selectedFiles, selectedPlanData])

  function updateField(field: keyof IntakeForm, value: string) {
    setForm((current) => ({ ...current, [field]: value }))
  }

  function selectPlan(planId: PlanId) {
    setSelectedPlan(planId)
    storeEvent('plan_selected', {
      acquisition: acquisitionData,
      planId,
    })
    document.getElementById('intake')?.scrollIntoView({ behavior: 'smooth' })
  }

  function handleCheckout(planId: PlanId) {
    setSelectedPlan(planId)
    storeEvent('checkout_clicked', {
      acquisition: acquisitionData,
      planId,
      planPriceUsd: plans.find((plan) => plan.id === planId)?.amountUsd,
      hasStripeLink: Boolean(checkoutLinks[planId]),
    })
    const url = checkoutLinks[planId]

    if (url) {
      window.location.href = url
      return
    }

    document.getElementById('intake')?.scrollIntoView({ behavior: 'smooth' })
  }

  function handleApply(country: string) {
    setActiveCountry(country)
    setCurrentView('country')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmissionStatus('submitting')

    const caseId = `VQ-${Date.now().toString().slice(-6)}`
    const payload = {
      caseId,
      createdAt: new Date().toISOString(),
      source: 'visaqore-poc',
      acquisition: acquisitionData,
      payment: paymentData,
      plan: selectedPlanData,
      form,
      selectedFiles,
    }

    localStorage.setItem(`visaqore:${caseId}`, JSON.stringify(payload))
    storeEvent('intake_submitted', {
      acquisition: acquisitionData,
      payment: paymentData,
      caseId,
      selectedPlan,
      planPriceUsd: selectedPlanData.amountUsd,
    })
    setDashboardRefreshKey((current) => current + 1)
    setSubmittedCase(caseId)

    if (!intakeWebhookUrl) {
      setSubmissionStatus('saved-only')
      return
    }

    try {
      await fetch(intakeWebhookUrl, {
        body: JSON.stringify(payload),
        headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
        method: 'POST',
        mode: 'no-cors',
      })

      setSubmissionStatus('sent')
    } catch (error) {
      console.error(error)
      setSubmissionStatus('error')
    }
  }

  return (
    <main>
      {currentView === 'home' ? (
        <Home onCheckout={handleCheckout} onApply={handleApply} onLogin={() => setCurrentView('ops')} />
      ) : currentView === 'ops' ? (
        <Login onBack={() => setCurrentView('home')} />
      ) : (
        <CountryVisaPage 
          country={activeCountry ?? ''} 
          onBack={() => setCurrentView('home')} 
          onCheckout={() => handleCheckout('basic')} 
        />
      )}
    </main>
  )
}

function OpsDashboard({
  refreshKey,
  onRefresh,
  onBack,
}: {
  refreshKey: number
  onRefresh: () => void
  onBack?: () => void
}) {
  const snapshot = useMemo(getDashboardSnapshot, [refreshKey])
  const exportData = encodeURIComponent(
    JSON.stringify(
      {
        exportedAt: new Date().toISOString(),
        cases: snapshot.cases,
        events: snapshot.events,
        slaQueue: snapshot.slaQueue,
      },
      null,
      2,
    ),
  )
  const topSources = Object.entries(snapshot.sources).sort((a, b) => b[1] - a[1])
  const pirateMetrics = getPirateMetrics(snapshot)

  function handleSeed() {
    seedDemoData()
    onRefresh()
  }

  return (
    <section className="section dashboard-section" id="dashboard">
      <div className="section-heading">
        {onBack && (
          <button className="button secondary" onClick={onBack} style={{ marginBottom: '16px' }}>
            ← Back to Home
          </button>
        )}
        <p className="eyebrow">PMF dashboard</p>
        <h2>Track paid demand without a backend.</h2>
        <p>
          Local operator view for the first tests. Stripe stays source of truth for
          revenue; this view shows funnel and intake evidence from browser events.
        </p>
      </div>

      <div className="dashboard-actions">
        <button onClick={onRefresh}>Refresh</button>
        <button onClick={handleSeed}>Seed demo data</button>
        <a
          download="visaqore-pmf-export.json"
          href={`data:application/json;charset=utf-8,${exportData}`}
        >
          Export JSON
        </a>
      </div>

      <LaunchReadiness />

      <CampaignLinks />

      <div className="dashboard-panel pirate-panel">
        <div className="panel-heading-row">
          <div>
            <p className="eyebrow">Pirate Matrix</p>
            <h3>Week 10 PMF scorecard</h3>
          </div>
          <p>
            Continue only when paid demand and delivery economics improve together.
          </p>
        </div>
        <div className="pirate-grid">
          {pirateMetrics.map((item) => (
            <PirateMetricCard item={item} key={item.stage} />
          ))}
        </div>
      </div>

      <div className="kpi-grid">
        <KpiCard label="Page views" value={snapshot.pageViews} target="Week 10: 500" />
        <KpiCard
          label="Checkout clicks"
          value={snapshot.checkoutClicks}
          target={`${snapshot.checkoutRate}% of views`}
        />
        <KpiCard
          label="Completed intakes"
          value={snapshot.intakes}
          target={`${snapshot.intakeRate}% of views`}
        />
        <KpiCard label="Paid cases" value={snapshot.paidCases} target="Week 10: 50" />
        <KpiCard label="Tracked revenue" value={`$${snapshot.revenueUsd}`} target="Stripe verified" />
        <KpiCard label="Delivered files" value={snapshot.deliveredCases} target="Week 10: 20/week" />
        <KpiCard label="SLA risk" value={snapshot.slaRiskCases} target="Goal: 0 due soon/overdue" />
        <KpiCard label="Avg human min" value={snapshot.avgHumanMinutes} target="Week 10: <30" />
        <KpiCard label="Gross margin" value={`${snapshot.grossMarginPct}%`} target="Week 10: 70%+" />
        <KpiCard label="Referrals" value={snapshot.referrals} target="Week 10: 15%" />
        <KpiCard label="Testimonials" value={snapshot.testimonials} target="Week 10: 10" />
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-panel case-panel">
          <h3>Operator case log</h3>
          {snapshot.cases.length === 0 ? (
            <p className="empty-state">No cases yet. Submit intake or seed demo data.</p>
          ) : (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Case</th>
                    <th>Plan</th>
                    <th>Paid</th>
                    <th>Applicant</th>
                    <th>Source</th>
                    <th>SLA</th>
                    <th>Status</th>
                    <th>Minutes</th>
                    <th>Cost</th>
                    <th>Proof</th>
                    <th>Delivery kit</th>
                  </tr>
                </thead>
                <tbody>
                  {snapshot.cases.slice(0, 8).map((caseItem) => (
                    <OperatorCaseRow
                      caseItem={caseItem}
                      key={caseItem.caseId}
                      onRefresh={onRefresh}
                    />
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="dashboard-panel">
          <h3>Latest events</h3>
          {snapshot.latestEvents.length === 0 ? (
            <p className="empty-state">No events logged yet.</p>
          ) : (
            <ol className="event-list">
              {snapshot.latestEvents.map((event, index) => (
                <li key={event.id ?? `${event.eventName}-${index}`}>
                  <strong>{event.eventName}</strong>
                  <span>{event.createdAt ? new Date(event.createdAt).toLocaleString() : '-'}</span>
                </li>
              ))}
            </ol>
          )}
        </div>

        <div className="dashboard-panel">
          <h3>Sources</h3>
          {topSources.length === 0 ? (
            <p className="empty-state">Sources appear after intake submissions.</p>
          ) : (
            <ol className="source-list">
              {topSources.map(([source, count]) => (
                <li key={source}>
                  <span>{source}</span>
                  <strong>{count}</strong>
                </li>
              ))}
            </ol>
          )}
        </div>
      </div>
    </section>
  )
}

function CampaignLinks() {
  return (
    <div className="dashboard-panel campaign-panel">
      <div className="panel-heading-row">
        <div>
          <p className="eyebrow">Campaign links</p>
          <h3>Week 1 traffic map</h3>
        </div>
        <p>Use one link per channel so checkout and intake events keep attribution.</p>
      </div>
      <div className="campaign-grid">
        {campaignTemplates.map((campaign) => {
          const url = getCampaignUrl(campaign.urlParams)

          return (
            <article className="campaign-card" key={campaign.urlParams}>
              <div>
                <span>{campaign.owner}</span>
                <h4>{campaign.channel}</h4>
                <p>{campaign.goal}</p>
              </div>
              <a href={url}>{url}</a>
            </article>
          )
        })}
      </div>
    </div>
  )
}

function PirateMetricCard({
  item,
}: {
  item: {
    stage: string
    metric: string
    current: number
    target: number
    note: string
    inverse?: boolean
    suffix?: string
  }
}) {
  const hasSignal = item.current > 0
  const targetMet =
    item.inverse && hasSignal ? item.current <= item.target : item.current >= item.target
  const progress =
    item.inverse && hasSignal
      ? Math.min(100, Math.round((item.target / item.current) * 100))
      : Math.min(100, Math.round((item.current / Math.max(item.target, 1)) * 100))

  return (
    <article className={targetMet ? 'pirate-card target-met' : 'pirate-card'}>
      <span>{item.stage}</span>
      <h4>{item.metric}</h4>
      <strong>
        {item.current}
        {item.suffix ?? ''}
        <small>
          {' / '}
          {item.target}
          {item.suffix ?? ''}
        </small>
      </strong>
      <div className="progress-track" aria-hidden="true">
        <div style={{ width: `${progress}%` }} />
      </div>
      <p>{item.note}</p>
    </article>
  )
}

function LaunchReadiness() {
  const readyCount = launchChecks.filter((check) => check.configured).length
  const isReady = readyCount === launchChecks.length

  return (
    <div className={isReady ? 'launch-readiness ready' : 'launch-readiness'}>
      <div>
        <p className="eyebrow">Launch readiness</p>
        <h3>{isReady ? 'Ready for paid traffic' : 'Not ready for paid traffic'}</h3>
        <p>
          {readyCount}/{launchChecks.length} launch settings configured at build time.
        </p>
      </div>
      <div className="launch-check-grid">
        {launchChecks.map((check) => (
          <div className="launch-check" key={check.label}>
            <strong>{check.configured ? 'Ready' : 'Missing'}</strong>
            <span>{check.label}</span>
            <small>{check.detail}</small>
          </div>
        ))}
      </div>
    </div>
  )
}

function KpiCard({
  label,
  value,
  target,
}: {
  label: string
  value: number | string
  target: string
}) {
  return (
    <div className="kpi-card">
      <span>{label}</span>
      <strong>{value}</strong>
      <p>{target}</p>
    </div>
  )
}

function OperatorCaseRow({
  caseItem,
  onRefresh,
}: {
  caseItem: StoredCase
  onRefresh: () => void
}) {
  const operator = caseItem.operator ?? {}
  const aiPrompt = buildAiPrompt(caseItem)
  const packageDraft = buildCustomerPackageDraft(caseItem)

  function updateOperator(nextOperator: OperatorFields) {
    updateStoredCase(caseItem.caseId, nextOperator)
    onRefresh()
  }

  return (
    <tr>
      <td>{caseItem.caseId}</td>
      <td>{caseItem.plan?.name ?? '-'}</td>
      <td>{caseItem.payment?.paid ? 'Yes' : 'No'}</td>
      <td>{caseItem.form?.fullName || caseItem.form?.email || '-'}</td>
      <td>{getCaseSource(caseItem)}</td>
      <td>
        <SlaBadge caseItem={caseItem} />
      </td>
      <td>
        <select
          className="table-input"
          value={operator.status ?? 'new'}
          onChange={(event) =>
            updateOperator({ status: event.target.value as OperatorFields['status'] })
          }
        >
          <option value="new">New</option>
          <option value="in_review">In review</option>
          <option value="waiting_docs">Waiting docs</option>
          <option value="delivered">Delivered</option>
          <option value="refunded">Refunded</option>
        </select>
      </td>
      <td>
        <input
          className="table-input number-input"
          min="0"
          type="number"
          value={operator.humanMinutes ?? ''}
          onChange={(event) =>
            updateOperator({ humanMinutes: Number(event.target.value || 0) })
          }
        />
      </td>
      <td>
        <input
          className="table-input number-input"
          min="0"
          type="number"
          value={operator.deliveryCostUsd ?? ''}
          onChange={(event) =>
            updateOperator({ deliveryCostUsd: Number(event.target.value || 0) })
          }
        />
      </td>
      <td>
        <label className="proof-check">
          <input
            checked={Boolean(operator.testimonialCaptured)}
            type="checkbox"
            onChange={(event) =>
              updateOperator({ testimonialCaptured: event.target.checked })
            }
          />
          Testimonial
        </label>
        <label className="proof-check">
          <input
            checked={Boolean(operator.referralCaptured)}
            type="checkbox"
            onChange={(event) => updateOperator({ referralCaptured: event.target.checked })}
          />
          Referral
        </label>
      </td>
      <td>
        <div className="delivery-links">
          <a
            download={`${caseItem.caseId}-ai-prompt.md`}
            href={toDataHref(aiPrompt)}
          >
            AI prompt
          </a>
          <a
            download={`${caseItem.caseId}-customer-package.md`}
            href={toDataHref(packageDraft)}
          >
            Package draft
          </a>
        </div>
      </td>
    </tr>
  )
}

function SlaBadge({ caseItem }: { caseItem: StoredCase }) {
  const sla = getCaseSla(caseItem)

  return (
    <div className={`sla-chip ${sla.status}`}>
      <strong>{sla.label}</strong>
      <span>{sla.detail}</span>
      <small>{sla.deliveryHours}h SLA</small>
    </div>
  )
}

export default App
