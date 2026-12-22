# 01 · Planning: Barangay Services Portal

| | |
|---|---|
| **SDLC phase** | 1 of 7: Planning |
| **Version** | 1.1 (updated after Release 1) |
| **Date** | December 2026 |
| **Owner** | Michael John Felices |
| **Related** | [02-requirements.md](02-requirements.md), [03-design.md](03-design.md) |

## 1. Purpose

This document explains **which problems the portal exists to solve**, who it serves, what is in and out of scope, how work was prioritized, and how it is phased. It is written for the developer, for portfolio reviewers, and for a barangay official evaluating the project.

## 2. Vision and problem statement

**Vision.** A resident requests a barangay document once, from a phone, knows exactly what to bring and where the request stands, and receives a certificate that anyone can verify. Staff process it quickly, accountably, and without retyping.

**Problem statement.** Barangay document services are slow for residents and hard to account for. Residents often make repeated trips because they do not know the requirements, cannot send supporting documents ahead, and cannot tell when a document is ready. Staff retype the same details, type certificates by hand, and cannot show who processed what or whether the prescribed processing time was met. Printed certificates are easy to forge and impossible for a third party to verify.

The portal at Release 0 (today) already lets residents submit, track, and see their history, and lets staff review and announce. It does **not yet close the loop**: supporting documents, payment, pickup, certificate issuance, and accountability are missing.

## 3. Stakeholders and users

| Persona | Goal | Pain points today | Constraints |
|---|---|---|---|
| **Working resident** (smartphone) | Get a clearance without taking a day off | Does not know requirements; repeated trips; no status | Limited time; mobile data |
| **Senior citizen / PWD / low digital literacy** (often assisted by family) | Get documents with minimal effort | Queues; unclear steps; small text | Needs large targets, plain language, Filipino |
| **Representative** (claims for someone else) | Claim a document legitimately | Unclear what authorization is needed | Must be recorded at release |
| **Barangay clerk / staff** | Process requests accurately and fast | Retyping; paper logs; manual certificates | Shared devices; low training time |
| **Barangay secretary / captain** | Approve and sign with confidence | No overview; no audit; forgery risk | Time-limited; accountable |
| **System administrator** (IT focal) | Keep the system configured and safe | Roles and fees hard-coded | Often one person; free hosting |
| **Third-party verifier** (employer, school, bank) | Check a certificate is genuine | Cannot verify a paper copy | No account; wants a 10-second check |

## 4. Current state (Release 0)

**Exists:** bilingual (EN/FIL) responsive UI with light and dark mode; multi-step request form; public tracker with timeline; accounts and "My requests"; staff dashboard with search, filter, review, status actions with comments; announcements; row-level security; deployed demo.

**Gaps found by reviewing the app against the problems below:**

| ID | Gap | Resolved in |
|---|---|---|
| G-1 | The form lists requirements ("Valid ID") but **nothing can be uploaded**, so staff cannot verify them online. | WP-3 (uploads, review) |
| G-2 | Fees are shown but **payment is not recorded**; no receipt number; no pickup details; no release record. | WP-4 (payment, pickup, release) |
| G-3 | No certificate output; staff must type it elsewhere. | WP-5 (certificate and QR) |
| G-4 | Status history records **what** changed but **not who** changed it. | WP-1 (actor in history) |
| G-5 | No due date or overdue indicator against the processing standard. | WP-1 and WP-6 (due dates, overdue view) |
| G-6 | Staff cannot ask a resident for a missing requirement; the only negative path is **reject**. | WP-1 and WP-3 (needs more information) |
| G-7 | Document types, fees, requirements, and roles are **hard-coded or SQL-only**. | Open: planned for Release 2 |
| G-8 | The public form has no abuse protection and no privacy notice or consent. | WP-2 (consent, honeypot, limit) |
| G-9 | Navigation is a top bar only; with more areas it will not scale on phones. | WP-0 (sidebar and app shell) |

## 5. Problem inventory

Evidence legend: **L** = grounded in the law or policy reviewed (section 6); **A** = observed in the current app; **D** = typical LGU practice from domain knowledge, to be **validated with barangay staff interviews** before it is treated as fact.

| ID | Problem | Affects | Evidence | Severity | Release 1 status |
|---|---|---|---|---|---|
| P-01 | Residents do not know exactly what to bring, so submissions are incomplete and they return | Residents | D | High | Solved (checklist, needs-more-information flow) |
| P-02 | Supporting documents cannot be sent online, so the "online" request still needs a visit | Residents, staff | A | High | Solved (private uploads, staff review) |
| P-03 | No proactive status communication; residents return just to ask if it is ready | Residents | D | High | Partly (tracker and pickup info; email is Release 2) |
| P-04 | Fee due and payment are unclear and unrecorded (amount, paid?, receipt number) | Residents, staff | A, D | Medium | Solved (payment recorded with receipt) |
| P-05 | Pickup is vague (when, where, who may claim) and release is not recorded | Residents, staff | D | Medium | Solved (pickup date, note, release record) |
| P-06 | Access barriers: seniors, PWD, limited data, low literacy; assisted submission is needed | Residents | D | High | Partly (mobile first, bilingual, camera capture; assisted mode is Release 2) |
| P-07 | Staff re-encode the same resident details for each request; no resident record to reuse | Staff | D | Medium | Open (Release 2) |
| P-08 | Certificates are typed by hand: slow, inconsistent, error-prone | Staff | D | Medium | Solved (A4 certificate, Save as PDF) |
| P-09 | No audit trail of who reviewed, approved, or released | Staff, officials | A | High | Solved (actor on every action) |
| P-10 | No tracking against the prescribed processing time, so overdue requests are invisible | Staff, officials | L, A | High | Solved (due dates, due soon and overdue views) |
| P-11 | Paper certificates can be forged and cannot be verified by third parties | Officials, verifiers | D | Medium | Solved (QR and public verification) |
| P-12 | No reports (monthly counts, turnaround, by document) | Officials | D | Medium | Open (Release 2) |
| P-13 | Announcements rely on a bulletin board | Residents | D | Low (done in R0) | Solved (Release 0) |
| P-14 | Personal data (name, address, phone, ID images) needs minimum collection, access control, retention, consent | All | L | High | Partly (notice, consent, private files; retention job and DPO review pending) |
| P-15 | An open public form invites spam and abuse | Staff, hosting | A | Medium | Partly (honeypot and per-phone limit; CAPTCHA if abuse appears) |
| P-16 | Document types, fees, requirements, and processing days are hard-coded and cannot follow the Citizen's Charter | Admin | A, L | Medium | Open (Release 2) |
| P-17 | Staff roles can only be assigned through SQL | Admin | A | Medium | Open (Release 2) |

## 6. Legal and policy context

*Summarized from public sources for planning purposes. It is not legal advice; confirm with the LGU's legal office and Data Protection Officer before real deployment.*

**Ease of Doing Business and Efficient Government Service Delivery Act (RA 11032)**

- Prescribed maximum processing time is **3 working days** (simple), **7** (complex), and **20** (highly technical), counted from receipt of a **complete** application. The period may be extended **once**, for the same number of days stated in the Citizen's Charter, with written notice before it lapses.
- Every covered office must keep a **Citizen's Charter** listing, among other things, the checklist of requirements, the step-by-step procedure, fees, and processing time. Imposing requirements or costs that are not in the Charter is a listed violation.
- Barangay clearances related to **doing business** are applied for, issued, and collected at the city or municipality within the same processing times.
- A Senate issuance text found during research also mentions a one-working-day limit for barangay governments. It could not be confirmed here as enacted law, so the **target is configurable per document type (default 3 working days)**.

**Design implications:** requirements are defined per document type and staff may only request items from that list; the processing-time clock starts when requirements are complete and is tracked; one extension with a recorded reason is supported; the business clearance stays a demo document type because real business clearances follow the LGU's business-permit system.

**Data Privacy Act (RA 10173)**

- Collect only what is necessary for the stated purpose (proportionality).
- Apply organizational, physical, and technical security measures; government processing systems may need registration with the National Privacy Commission.
- Consent, where it is the basis, must be specific and informed; avoid deceptive consent patterns.

**Design implications:** minimal form fields; a privacy notice and consent checkbox; private file storage; role-based access; audit trail; documented retention; no personal data in QR codes or URLs.

## 7. Goals and measures of success

| Goal | Measure | Baseline | Target (pilot) |
|---|---|---|---|
| G1. Fewer wasted trips | Visits to the hall per completed request | Measure at pilot start | 1 or fewer for document types without payment at the hall |
| G2. Complete first time | Requests submitted with all requirements attached | Measure | 85% or more |
| G3. Meet the standard | Share of requests completed within the document's processing days | Not tracked | 95% or more |
| G4. Accountability | Status changes with a recorded actor | 0% | 100% |
| G5. Trustworthy documents | Certificates carrying a verifiable QR code | 0% | 100% |
| G6. Usable by everyone | Accessibility score and mobile usability | Lighthouse a11y 100, performance 72 | a11y 95 or more, performance 85 or more; task completion by non-technical users in user testing |

Baselines marked "Measure" are collected during the pilot; for the portfolio demo they are illustrative.

**Measurement status:** none of these measures has been taken yet. Release 1 was built and checked on demo data, so the targets only become meaningful in a pilot with a real barangay.

## 8. Scope

**In scope: Release 1 ("Complete the request loop")**

1. App shell with a sidebar and a header that keeps the language and theme toggles.
2. Request workflow upgrade: "needs more information" and "released" statuses, valid-transition enforcement.
3. Requirement checklist and **private file uploads**, with staff review of each file.
4. Payment status, receipt number, pickup details, and release record.
5. **Printable certificate with a QR code** (A4, saved as PDF from the browser) and a public verification page.
6. Audit trail with actor, due dates, and overdue indicators.
7. Privacy notice, consent, and basic abuse protection.

**Status:** all seven items were delivered. See [05-release-notes.md](05-release-notes.md).

**Release 2 (next):** email notifications, resident profile and prefill, reports and CSV export, admin settings (document types, fees, requirements, roles, letterhead), assisted (walk-in) submission.

**Out of scope for now:** online payment gateways (GCash and similar), SMS, blotter and Katarungang Pambarangay case handling, resident census and household profiling, native mobile apps, integration with LGU business-permit systems.

**Assumptions**

- The first adopter is a single barangay; multi-barangay support is not required yet.
- Staff use ordinary phones or a shared desktop; residents use mobile browsers.
- Demo data only; any real deployment needs the barangay's approval and a privacy review.

**Constraints:** free hosting tiers (Vercel, Supabase), a single developer, no budget for paid messaging or payment services.

## 9. Solution strategy and prioritization

**Theme:** *complete the loop*: apply with the right requirements, verify and process with accountability, issue a verifiable certificate, and tell the resident where and when to claim it.

**Method:** each problem is scored for impact and reach against effort, then grouped with MoSCoW. Anything that stores identity documents must ship together with its privacy controls.

| Release | Epics | Problems solved |
|---|---|---|
| **R1** | SHELL, FLOW, DOCS, PAY, CERT, AUDIT, PRIV | P-01, 02, 04, 05, 06 (partly), 08, 09, 10, 11, 14, 15 |
| **R2** | NOTIF, PROF, REPORT, ADMIN, assisted mode | P-03, 06, 07, 12, 16, 17 |
| **R3** | Appointments or queue numbers, SMS, multi-barangay | Further reduction of waiting |

**Build order inside R1:** shell first, so every later feature has a place in the navigation; then workflow and audit (they change the database every other feature depends on); then uploads; then payment and pickup; then certificate and verification; privacy controls are delivered with uploads, not after.

## 10. Risks and mitigations

| ID | Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|---|
| R-1 | Guests (no account) uploading files is hard to secure | Medium | High | Spike S-1 before building; insert-only upload area with size and type limits; claim step on submit; orphan cleanup; fallback is to require an account for uploads |
| R-2 | Storage fills the free tier | Medium | Medium | Client-side image compression; size caps; retention deletion |
| R-3 | Staff do not adopt a new tool | Medium | High | Fewer clicks than paper; simple review page; short training guide; pilot with one clerk |
| R-4 | Privacy non-compliance | Low | High | Private storage, RLS, consent, retention policy, review by the LGU's DPO before any real use |
| R-5 | PDF and QR libraries bloat the bundle | Medium | Medium | Load them only on the certificate action; measure with Lighthouse |
| R-6 | Legal assumptions are wrong | Medium | Medium | Configurable processing days and requirements; validate with the barangay's Citizen's Charter |
| R-7 | Scope grows | High | Medium | Fixed R1 list; everything else goes to R2 |
| R-8 | Single developer, long builds | Medium | Medium | Small work packages (see 03-design.md) with a working app after each one |

**Update after Release 1.** R-1 was resolved by Spike S-1: all 33 checks passed (guest, resident, and staff), so guest uploads were adopted. R-5 was resolved by loading the QR library only when a certificate is opened. R-2, R-4, and R-6 remain open until a pilot and a review by the barangay's Data Protection Officer.

## 11. SDLC plan and status

| # | Phase | Status | Deliverable |
|---|---|---|---|
| 1 | Planning | **Done** | 01-planning.md |
| 2 | Requirements | **Done** | 02-requirements.md (with implementation status) |
| 3 | Design | **Done** (amended during build) | 03-design.md, 04-privacy-and-retention.md |
| 4 | Implementation | **Release 1 complete** | Work packages WP-0 to WP-6; see 05-release-notes.md |
| 5 | Testing | Next | Unit tests, database (RLS) tests, end-to-end, accessibility, user acceptance |
| 6 | Deployment | Later | Separate environments, migration process, closing the direct-insert policy |
| 7 | Maintenance | Later | Backups, retention job, cleanup of unlinked files, monitoring, dependency updates |

## 12. Sources consulted

- Republic Act 11032, processing times and Citizen's Charter: Supreme Court E-Library (elibrary.judiciary.gov.ph), ARTA and PwC summaries, DILG and Senate briefers.
- Barangay clearances for business under RA 11032: Daily Tribune, "Fighting red tape" (2019).
- Data Privacy Act and National Privacy Commission guidance: privacy.gov.ph (IRR of RA 10173, PHE Bulletin on LGU data, security of personal data in government agencies).
- DILG Barangay Information Management System (bims.dilg.gov.ph) and local news on barangay digitalization (SunStar, Daily Tribune) for context on existing efforts.
- Studies on traditional versus digital barangay systems (IJERT) as background reading; problem items marked **D** still need field validation.
