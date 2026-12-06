# Blackroid

## Authoritative business context

This README is the source of truth for Blackroid's positioning, updated 5 December 2026. Proposed services and commercial assumptions are subject to customer discovery, not evidence of established delivery.

### Overview and positioning

Blackroid is an AI-native insurance operations company based in Johannesburg, South Africa. It is developing a managed operations model that combines intelligent infrastructure, specialist expertise and dedicated outsourced operational teams.

**Making insurance simpler for everyone.**

Blackroid aims to help insurers reduce operational costs, improve efficiency and deliver better customer experiences by taking responsibility for agreed workloads. These are intended outcomes, not verified results. The offering is managed insurance operations, not standalone software, AI consulting, technology implementation or engineering outsourcing.

### Mission and vision

Mission: simplify insurance operations through intelligent infrastructure and specialist human expertise.

Vision: insurance operations that are easier to run and easier for policyholders to navigate, with clear accountability and appropriate human oversight.

### Target market and customer profiles

The initial focus is South African insurers. Discovery should test the needs of claims leaders, chief operating officers, operations managers and customer service leaders. Risk, compliance, procurement, information security and technology stakeholders are likely participants in evaluating a future engagement. These profiles are hypotheses to validate, not existing customers.

### Proposed services

All five areas are exploratory:

1. **Claims administration:** the initial commercial hypothesis. Explore intake, document checks, coordination and status updates under insurer-defined authority.
2. **Outsourced insurance operations teams:** dedicated people responsible for agreed workloads, supervision and quality, rather than technical recruitment.
3. **Document processing and verification:** explore capture, completeness checks and exception routing.
4. **Policy administration support:** explore record maintenance, update preparation and administrative follow-up.
5. **Customer communication and operational support:** explore approved updates, request handling and escalation.

Do not imply that services are ready, staffed, authorised or already delivering results. Claims decisions, approval limits and delegated authority would need explicit agreement. No regulatory approval or certification is claimed.

### Discovery and validation status

Blackroid is conducting customer discovery to understand demand, operational bottlenecks and outsourcing opportunities. Claims administration is the starting hypothesis, not a confirmed launch offering.

Validate workload volumes, cost and turnaround baselines, exception rates, customer pain points, willingness to outsource, decision authority, data requirements, specialist staffing, controls and willingness to pay. Before delivery commitments, establish readiness, lawful data handling, access arrangements, oversight, commercial terms and success measures. No validated performance metrics, approved testimonials or signed client results are supplied here.

### Commercial and revenue model

The intended model is a managed service with responsibility for defined workloads and agreed outcomes. Pricing is unvalidated. Discovery may test recurring fees for a defined scope, volume-based pricing, or a combination with separately scoped setup work. These are internal hypotheses, not published prices or existing revenue streams. Avoid guaranteed savings, fixed turnaround promises and outcome-based fees until feasibility, measurement and contract terms are established.

### Customer acquisition journey

Visitors can understand proposed services and the process before submitting an enquiry. The homepage and contact page accept a short description, company, work email, name, optional phone and workload area. No meeting booking, budget commitment or account is required.

Enquiries are reviewed for discovery fit. Follow-up, assessment and a potential controlled start depend on validation. Ask only for high-level information in the public form, never claims files, policyholder records, identity documents or health information.

### Olyxee and Orgni

Olyxee is a separate research and intelligent computing infrastructure company. It develops the underlying infrastructure through Orgni. Blackroid focuses on commercial service delivery and intends to combine this infrastructure with specialist expertise and outsourced teams. This relationship does not establish deployment readiness, certification, a client engagement or wider corporate ownership.

### Brand and communication

Retain the logo, corporate blue palette, typography and established photographic style. Use professional imagery, whitespace, concise headings and short descriptions people can browse. The services page retains four photographs in two paired compositions.

Preserve the existing landing-page sections, animations, imagery and original hero heading. Add within that design instead of replacing sections. No subheadings or eyebrow labels. Keep reading to a minimum, with short lines rather than explanatory paragraphs.

Use clear, confident, human language. Describe workloads, intended outcomes, human oversight and client control. Distinguish current discovery from future delivery. Avoid em dashes, generic AI imagery, excessive animation, repeated cards, unsupported superlatives and IT consultancy language. Never invent testimonials, partnerships, certifications, approvals or metrics. Keep proposed status visible in service pages, metadata and acquisition copy.

## Technical architecture

Next.js App Router with React, TypeScript and Tailwind CSS. Installed versions and the lockfile are authoritative.

- `/`: commercial overview and enquiry form.
- `/services` and `/services/[slug]`: five proposed service areas.
- `/about`, `/leadership`, `/careers`: company information.
- `/contact` and `/contact/thanks`: acquisition and confirmation.
- `/privacy`, `/security`, `/legal`: policy draft, proposed controls and company information.

Business copy lives in `src/lib/site.ts`, `services.ts`, `process.ts` and route files. Shared navigation, footer, form and page hero live in `src/components`. SEO includes route metadata, Organization JSON-LD, Open Graph image, sitemap, robots and `/llms.txt`. Proposed services are not published as an established OfferCatalog.

`POST /api/contact` validates with Zod and sends through Resend or SMTP. It retains origin checks, honeypot, fill-time protection and process-local rate limiting. The latter is not distributed abuse prevention. No database or authentication system is added. The external client portal handles its own authentication; `/login` redirects there.

Legacy technology service URLs redirect to current pages. Existing customer stories and their landing-page section remain available as prior work, not proof of the proposed insurance services. The old proposal API and its data contract remain for compatibility, but the website no longer promotes the engineering proposal journey. Its email is labelled a legacy enquiry.

### Local setup

1. Install Node.js compatible with the installed Next.js package.
2. Run `npm ci`.
3. Copy `.env.example` to `.env.local` and fill the variables needed locally.
4. Run `npm run dev`, then open http://localhost:3000.
5. Run `npm run lint`, `npm run typecheck`, `npm test` and `npm run build` before release.
6. Use `npm start` to serve a successful production build.

Read the relevant installed Next.js guides in `node_modules/next/dist/docs/` before framework changes.

### Environment and email

`NEXT_PUBLIC_SITE_URL` determines canonical URLs. Production defaults to https://blackroid.com; local development defaults to localhost:3000. Set the appropriate value per environment.

`NEXT_PUBLIC_CONTACT_EMAIL` defaults to info@blackroid.com. `NEXT_PUBLIC_CLIENT_PORTAL_URL` defaults to https://portal.blackroid.com. Optional social URLs and search verification tokens are listed in `.env.example`.

Email requires `CONTACT_FROM_EMAIL` plus either `RESEND_API_KEY` or `SMTP_HOST` with relevant SMTP credentials. Resend takes precedence. `CONTACT_TO_EMAIL` defaults to info@blackroid.com. Keep credentials out of version control. Missing configuration returns an error, not simulated success. Tests mock delivery and send no real email.

The public form does not save enquiry drafts in localStorage. Browser storage remembers the privacy notice and the submitter's first name for the thank-you page. No analytics or advertising scripts are configured in the application.

### Release considerations

The privacy policy remains a labelled draft. Confirm registered details, Information Officer, retention period, provider locations, contractual safeguards and PAIA information before treating it as final. Security copy describes controls to agree, not certifications achieved.

Confirm mail delivery in the target environment with an authorised test, verify the external portal URL, and review company/team details. Validate services and pricing before making delivery claims. See `docs/positioning-audit.md` for audit and verification scope.
