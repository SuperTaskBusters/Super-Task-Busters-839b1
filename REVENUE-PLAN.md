# Super Task Busters — $500/Day Revenue Operating Plan

## Objective

Build a repeatable operating system capable of producing **$500 per day in revenue earned by Super Task Busters**. This is a target, not a forecast or guarantee.

Keep these measures separate:
- **Customer job value:** the amount a customer pays for the service.
- **STB revenue:** the commission or coordination revenue actually earned by STB under its partner agreements.
- **STB profit:** STB revenue minus its own operating expenses, refunds, payment costs, taxes, and other costs.

The daily target is STB revenue, not partner job value and not profit. At a 30-day run rate, $500/day equals $15,000 in monthly STB revenue; across 20 operating days, it equals $10,000.

## Revenue math

At a commission-based partnership model:

`Required daily partner job value = $500 / STB take rate`

Illustrative scenarios only — these are not claims about STB's signed commission rates:

| STB take rate | Partner job value needed per day |
|---:|---:|
| 10% | $5,000 |
| 15% | $3,333 |
| 20% | $2,500 |
| 25% | $2,000 |
| 30% | $1,667 |

Another useful measure is average STB revenue earned per completed job:

| Average STB revenue per completed job | Completed jobs needed per day |
|---:|---:|
| $50 | 10 |
| $100 | 5 |
| $125 | 4 |
| $250 | 2 |
| $500 | 1 |

Validate actual commission rates, average job value, partner capacity, and payment timing before treating any scenario as an operating forecast.

## Website conversion strategy

The website should guide a visitor through a simple path:

1. Identify their audience: residential or commercial.
2. Understand the relevant property-care categories.
3. Request a service through the existing Jobber process.
4. Receive a timely human review of scope, location, timing, and availability.
5. Move qualified requests into quoting, scheduling, service completion, and payment.

The homepage positioning is **Property care, made easier.** The brand slogan remains **Your Tasks, Our Mission.**

The two audience pages should remain distinct:
- Residential: homeowner needs, one-time tasks, seasonal needs, and recurring care.
- Commercial: business/property-team needs, recurring priorities, and service coordination.

Avoid publishing prices, packages, availability guarantees, service promises, testimonials, or credentials until the business has verified them.

## Funnel measurement

Track the following as separate stages:

| Stage | What counts | What does not count |
|---|---|---|
| Visitor | A website session | A qualified prospect |
| Request intent | A visitor clicks a request CTA | A submitted request |
| Form availability | The Jobber embed iframe loads | A completed form |
| Qualified lead | Jobber contains a valid request that STB can serve | A click or incomplete form |
| Quote | A price/scope is sent and recorded | An unapproved estimate |
| Booked job | Customer accepts and scheduling is confirmed | A verbal possibility |
| Completed job | Partner confirms work is complete | A scheduled visit |
| STB revenue | STB's earned commission/fee is recorded | The full partner invoice unless STB retains it |

The site currently pushes two non-PII dataLayer events:
- `stb_request_intent`
- `stb_jobber_form_loaded`

Configure matching GTM custom-event triggers and GA4 events before reporting these as conversions. Do not send form contents, customer names, email addresses, phone numbers, property addresses, or other personal information into analytics.

Actual submitted leads, booked work, completed work, and STB revenue must be reconciled against Jobber and the business's operating records.

## Operating priorities

1. **Partner readiness:** only promote services with a confirmed partner, clear scope, capacity, service area, and applicable licensing/insurance requirements.
2. **Fast lead handling:** every qualified request needs an owner, next action, and follow-up date.
3. **Recurring revenue:** prioritize appropriate recurring and seasonal property-care opportunities where the customer and partner capacity support them.
4. **Commercial pipeline:** build relationships with businesses and property teams, while keeping residential inquiries easy to submit.
5. **Service quality:** verify completion and customer feedback before recognizing the job as complete or asking for repeat business.
6. **Revenue reconciliation:** record the job value, STB commission/fee, partner payout, collection status, and actual STB revenue separately.

## Daily operating scorecard

Track at minimum:
- New residential requests
- New commercial requests
- Qualified leads
- Quotes sent
- Jobs booked
- Jobs completed
- Total partner job value
- STB revenue earned
- STB revenue collected
- Recurring/seasonal opportunities created
- Open requests requiring follow-up

## Review cadence

- **Daily:** review new requests, quote follow-ups, booked work, completion status, and revenue earned/collected.
- **Weekly:** compare funnel conversion, partner responsiveness, average STB revenue per job, and the gap to the $500/day target.
- **Monthly:** review which service categories and customer types contribute actual STB revenue, margin, and repeat business. Adjust homepage emphasis based on evidence, not assumptions.

## Current unknowns to validate before forecasting

- Signed commission/fee rate by partner and service.
- Average customer job value by service.
- Average STB revenue per completed job.
- Partner capacity and coverage area.
- Lead-to-quote, quote-to-book, and booking-to-completion rates.
- Payment timing, cancellation/refund rates, and STB operating costs.

Do not manufacture these numbers. Populate them from signed agreements, Jobber, invoices, and actual collected payments.
