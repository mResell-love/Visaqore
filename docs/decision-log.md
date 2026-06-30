# VisaQore Decision Log

## 2026-06-24: Replace old GitHub build with focused paid PoC

Decision: use the lightweight Schengen Visa File Agent PoC as the active VisaQore repo.

Why:

- The old GitHub repo was technically substantial, but built for a broader Germany Opportunity Card platform with Supabase auth, staff/admin/partner workspaces, Stripe server wiring, and Anthropic document-agent plumbing.
- It passed lint, unit tests, and production build, but the public runtime returned `Internal Server Error` without Supabase environment variables.
- The current strategic goal is faster proof of paid demand: Indian applicants buying a submission-ready Schengen file package, starting with France.
- The PoC has a narrower wedge, lower operational complexity, Stripe Payment Link support, intake webhook support, PMF dashboard, SLA tracking, visual/e2e/prelaunch tests, and a 10-week experiment plan.

Outcome:

- Keep the old build as learning, not as the launch surface.
- Ship the focused VisaQore PoC to validate paid strangers, delivery time, margin, referrals, and channel repeatability.

Done when:

- Stripe test payment returns to intake.
- Intake and event webhooks create rows.
- First paid stranger case is delivered under the SLA.
- PMF dashboard/export records the result.
