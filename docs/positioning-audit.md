# Insurance operations positioning audit

Reviewed 5 December 2026. Root README is authoritative business context.

## Findings and implementation

| Surface                | Previous inconsistency                                                       | Change                                                                                                               |
| ---------------------- | ---------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| Homepage               | Broad transformation and engineering positioning; unrelated customer stories | Original sections, hero, imagery and animations restored; brief insurance copy and an added enquiry form |
| Services               | Two established transformation/engineering pillars                           | Five proposed operations areas, claims as initial hypothesis, two paired photo compositions retained                 |
| Company and process    | Delivery language implying an established general technology practice        | Discovery-led process and explicit Blackroid/Olyxee/Orgni distinction                                                |
| Navigation and footer  | Engineering proposal journey and externally directed careers                 | Services, How It Works, Company and Get Started; local careers, privacy, security and legal information              |
| SEO                    | ProfessionalService OfferCatalog and outdated technical descriptions         | Organization metadata, prospective service WebPages, revised share image, sitemap and llms.txt                       |
| Client evidence        | Placeholder quotes and unrelated story material                              | Placeholder client data cleared; existing customer stories restored as prior work                                         |
| Enquiry                | Long technical intake with budget and locally saved drafts                   | Short workload enquiry with optional phone, no meeting requirement or budget field; no enquiry draft storage         |
| Validation             | Phone pattern rejected normal digits                                         | Corrected pattern and regression coverage                                                                            |
| Email                  | Project and engineering proposal labels                                      | Insurance discovery email; old proposal API explicitly labels legacy enquiries                                       |
| Browser storage notice | Claimed analytics cookies despite none being configured                      | Factual storage explanation and acknowledgement                                                                      |
| Documentation          | Generic consultancy README                                                   | Authoritative business context, hypotheses, readiness limits and setup instructions; AGENTS references README        |

The original landing-page modules and customer story routes are retained at the user's request. The restoration keeps the original hero heading, animations, image showcase, story section and closing photo section. No new subheadings or long descriptions are added. Shared UI, external portal authentication, mail transport, anti-spam controls, environment settings and the legacy proposal API contract are retained. The old ProposalForm export now renders the current enquiry form. Old service URLs redirect to relevant current destinations rather than presenting unrelated services.

## Reference review

[Harper](https://www.harperinsure.com/) informed the direct explanations and obvious written intake route. [ClaimSorted](https://claimsorted.com/) informed the clarity of managed operational responsibility and the relationship between people and technology. Blackroid keeps its own blue identity, imagery, copy and discovery status. No reference-company metrics, testimonials, credentials or commercial claims were copied.

## Verification scope

The automated contact tests exercise real validation and route code with delivery mocked: valid phones, optional budget, consent, unsupported workload rejection, HTML escaping, field errors, origin checks, rate limiting, spam traps and provider/configuration failure. They send no real email.

Lint, typecheck and production build are run separately. Browser inspection and build results are recorded in the final handoff; an attempted check is not a pass. A real provider delivery test and external portal sign-in are outside the mocked test coverage.

Verification on 5 December 2026:

- `npm test`: all seven tests passed. Expected simulated mail errors appeared in the test output.
- `npm run typecheck`: passed.
- `git diff --check`: passed.
- `npm run lint` and a narrower ESLint source/config run did not finish in the local environment. No lint pass is claimed.
- `npm run build`: failed while loading Turbopack persistence metadata with OneDrive cloud-operation error 389. A Webpack retry stalled during compilation; no production build pass is claimed.
- Next.js emitted a security advisory for the installed version. Verify the advisory and apply an appropriate dependency update as a separate change before release.
- The in-app browser inspection timed out and the localhost HTTP probe failed. Desktop/mobile visual verification remains outstanding.

## Unresolved business and launch items

- Claims administration demand, staffing, controls, pricing and service readiness remain unvalidated.
- The existing privacy policy is a labelled draft. Registration details, Information Officer, retention, provider locations, contractual safeguards and PAIA information need confirmation and appropriate review. The content update does not certify compliance.
- Public company/team details and third-party infrastructure readiness need owner confirmation before stronger claims are published.
- Configure and confirm email delivery in the target environment. Process-local rate limiting is retained; deployment-wide protection may need a separate implementation if traffic requires it.
- Validate the external portal destination and operational data exchange separately. The public enquiry form is not a claims submission channel.

## Recommended next steps

Use discovery conversations to validate a specific claims workload and measurable baseline. Agree authority, human review, escalation and data handling before any controlled start. Publish evidence or commercial promises only after verification and approval.
