# Super Task Busters — Product & Design Direction

## Positioning and brand
- Company: Super Task Busters (STB), a private concierge for residential and business property needs, coordinating approved service requests through a clear point of contact.
- Positioning: **Property care, made easier.**
- Brand slogan: **Your Tasks, Our Mission.** Keep this as the enduring brand line; do not replace it with the positioning statement.
- Core experience: one clear point of contact, clear communication, thoughtful coordination, and follow-through.
- Audience journeys: What We Do (service directory), Residential (homeowner-focused landing page), Commercial (business/property-team landing page), About STB, Request Service.
- Do not invent testimonials, customers, project photography, certifications, licensing, guarantees, pricing, or performance metrics.

## Visual direction
- Preserve the existing STB logo artwork; never recolor or redraw it.
- The original wordmark and shield visibly use a vivid turquoise/cyan with a dark charcoal/teal base. The yellow/gold is not the logo color; it is a complementary supporting accent.
- Anchor the interface in deep teal/charcoal, warm white, and logo-inspired turquoise. Use accessible darker teal for primary buttons and text; reserve brighter turquoise for highlights and gold for small secondary accents.
- Current interface tokens: `--teal: #087f89` for accessible primary actions, `--deep: #17373c` for the dark foundation, `--cyan: #00a9b5` for bright brand highlights, and `--yellow: #e7b83f` for the secondary gold accent.
- These values are visually derived approximations from the source wordmark/shield, not claimed exact sampled pixel values. Do not describe them as exact until a pixel-level color sample is completed.
- Avoid generic AI landing-page tropes: repeated eyebrow labels, all-caps tracking everywhere, isolated colored words in every heading, gratuitous icon tiles, card-within-card stacks, fake dashboards, excessive decorative gradients, and repeated CTAs with identical destinations.
- Favor a distinctive, service-led editorial hierarchy, clear content grouping, and purposeful whitespace.
- Homepage hero art direction: use a clean, scannable service list. Do not restore the overlapping mock-page/dashboard cards or the “STB — LET'S GET IT DONE” sticker; the owner explicitly preferred a list-led visual.

## UX and content
- Each top-level navigation item must lead to a meaningful, distinct destination.
- Residential and Commercial are separate audience experiences, not anchor links to cards on the homepage.
- Central Jobber form is the real request system. Never simulate form submission or claim a request has been sent unless Jobber confirms it.
- Service scope, availability, location, timing, and specialist/licensing requirements must be qualified honestly.
- Every link, form, control, and heading must be inventoried before and verified after redesign.

## Design references
- [Hallmark v2](https://github.com/Nutlope/hallmark): anti-generic design floor, content/wiring preservation, interaction inventory, responsive review.
- [Impeccable](https://github.com/pbakaus/impeccable): critique, accessibility, responsive hardening, polish, and implementation integrity.
- [Taste Skill](https://github.com/Leonxlnx/taste-skill): art direction, plain-language copy, real-viewport review, and interaction checks.
- [Awesome Design Skills](https://github.com/bergside/awesome-design-skills): curated discovery index; select only skills relevant to the current task rather than installing the whole collection.

These are project references and review standards. Their local CLI skill packages have not been installed in the current coding environment. Do not claim a tool run or certification unless it is actually executed.

## Quality gates
- Hallmark v2 is an advisory review framework for this existing site, not a claim of formal certification. The official CLI/sloplint render pass has not been run because the Netlify Agent Runner is unavailable in the current team plan/credit state.
- The existing design contains intentional brand conventions (eyebrow labels, tracked section labels, arrows on link CTAs) that conflict with parts of Hallmark's hard floor. Preserve them only where they remain part of the approved STB visual language; do not claim Hallmark compliance or certification.
- Impeccable and Taste are applied as critique and craft guidance; actual browser inspection remains required before release.
- Hallmark principles: preserve wiring, inventory links/forms/handlers/headings, anti-slop checks, accessibility floor, responsive render checks, and fresh review.
- Impeccable principles: critique, audit, polish, harden; check contrast, focus, reduced motion, responsiveness, semantics, and edge cases.
- Taste principles: deliberate art direction, coherent layout, useful copy, and actual browser review across device sizes.
- Run project build and inspect rendered desktop/tablet/mobile layouts before calling work complete.
- Contrast review: `#087f89` on white is approximately 4.76:1; `#e7b83f` on deep teal is approximately 6.87:1, but gold on white is only approximately 1.85:1. Use teal for small text on light backgrounds, reserve gold text for dark backgrounds, and use dark text on gold fills. Bright cyan should be used as an accent or on dark backgrounds rather than small text on white.
- Do not merge or deploy to production without explicit user approval.


## Commercial intent
- The website's purpose is qualified service inquiries for a private concierge service, not mass-market marketplace traffic.
- Make the next action obvious for both residential and commercial visitors.
- Build trust with accurate scope, transparent next steps, and clear expectations.
- Avoid claims that imply automatic scheduling, guaranteed availability, or licensed capability unless verified.


## Revenue and measurement intent
- The operating objective is to build a qualified pipeline capable of supporting a $500/day revenue target; the website cannot guarantee that outcome.
- Optimize for qualified residential requests, commercial inquiries, and appropriate recurring/seasonal care opportunities without implying unapproved packages or unlimited capacity.
- Measure request-intent clicks and embedded-form availability as separate events. Do not call a click or iframe load a sale or submitted lead.
- Successful Jobber submissions and booked/paid work must be verified in Jobber/operations. Never send form contents or personal information into analytics events.
- The Google Tag Manager container must be configured to consume the custom events `stb_request_intent` and `stb_jobber_form_loaded` before reporting them as GA4 conversions.
