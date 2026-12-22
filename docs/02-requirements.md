# 02 · Requirements: Barangay Services Portal

| | |
|---|---|
| **SDLC phase** | 2 of 7: Requirements |
| **Version** | 1.1 (updated after Release 1) |
| **Related** | [01-planning.md](01-planning.md), [03-design.md](03-design.md) |

## 1. Conventions

- **IDs:** `EPIC-nn` for functional requirements (for example `DOCS-02`); `NFR-nn` for non-functional; `P-nn` refers to the problem inventory in 01-planning.md.
- **Priority (MoSCoW):** **M** must (Release 1), **S** should (Release 2), **C** could, **W** will not now.
- **Acceptance criteria** are written as short checks a tester can verify.
- All user-facing text exists in English and Filipino and follows the selected language.

## 2. Roles and permissions

| Capability | Guest | Resident | Staff | Admin |
|---|---|---|---|---|
| Submit a request (with uploads) | Yes | Yes | Yes (R2: on behalf) | Yes |
| Track by reference number (limited fields) | Yes | Yes | Yes | Yes |
| See own request history | n/a | Yes | Own only | Own only |
| See all requests and personal details | No | No | Yes | Yes |
| View uploaded files | No | Own requests | Yes | Yes |
| Change status, record payment, release | No | No | Yes | Yes |
| Generate or revoke a certificate | No | No | Yes | Yes |
| Post announcements | No | No | Yes | Yes |
| Manage document types, fees, letterhead, roles | No | No | No | Yes (R2) |
| Verify a certificate | Yes | Yes | Yes | Yes |

Role checks are enforced in the database (row-level security and functions), not only in the interface.

## 3. Functional requirements

### Epic SHELL: Application shell and navigation (P-06)

| ID | Pri | Requirement | Acceptance criteria |
|---|---|---|---|
| SHELL-01 | M | Every functional page offers a **left sidebar** for navigation | At 1024px and wider the sidebar is always visible; below 1024px it opens as a drawer from a header button |
| SHELL-02 | M | The **header keeps** the brand, language toggle, theme toggle, and the user menu (or Log in) at all sizes | Toggles never move into the sidebar; they work on every page |
| SHELL-03 | M | Sidebar items depend on the audience (guest, resident, staff, admin) | Items match the map in 03-design.md; hidden items are also blocked by route protection |
| SHELL-04 | M | The drawer is accessible | Opens and closes with button, overlay, and `Esc`; focus is trapped inside and returns to the button; background does not scroll |
| SHELL-05 | M | The active item is marked | Active item has `aria-current="page"` and a visible highlight |
| SHELL-06 | M | Landing, login, and register use a lightweight header-only layout | No sidebar on those pages |
| SHELL-07 | M | Works at 360px width with no horizontal scroll and 44px touch targets on touch devices | Checked at 360, 768, 1280 |
| SHELL-08 | S | Sidebar shows a count badge for requests needing action | Count matches the dashboard filter |
| SHELL-09 | C | Collapsible icon rail on wide screens, remembered per browser | State persists after reload |

### Epic FLOW: Request workflow (P-01, P-06)

| ID | Pri | Requirement | Acceptance criteria |
|---|---|---|---|
| FLOW-01 | M | Statuses include **needs more information** and **released** in addition to the current ones | Labels, descriptions, badges, and timeline exist in English and Filipino |
| FLOW-02 | M | Only valid status transitions are allowed, enforced by the database | An invalid transition returns an error and changes nothing |
| FLOW-03 | M | Staff can return a request to the resident with a message and the **missing requirements** chosen from the document's own list | Status becomes needs more information; the resident sees an "Action required" panel with the list; staff cannot add items outside the list |
| FLOW-04 | M | When the resident uploads the missing items, the request returns to review automatically | Status becomes under review; history records it |
| FLOW-05 | M | The request form shows a checklist of the chosen document's requirements and fee before the resident fills in details | Checklist shows which items must be uploaded and which are brought in person |
| FLOW-06 | S | Staff can create a request for a walk-in resident (assisted mode) | Request is marked as staff-encoded and records the staff member |

### Epic DOCS: Requirement uploads (P-01, P-02)

| ID | Pri | Requirement | Acceptance criteria |
|---|---|---|---|
| DOCS-01 | M | A resident (guest or logged in) can attach files for each requirement | JPG, PNG, or PDF; up to 5 MB each; up to 3 files per requirement; others are rejected with a clear message |
| DOCS-02 | M | Files are private; only the owner, staff, and admin can open them | A direct link without permission fails; staff access uses short-lived links |
| DOCS-03 | M | The staff review page lists every requirement with its files and lets staff mark each **accepted** or **not accepted** with a note | Decisions are saved with actor and time |
| DOCS-04 | M | Type and size are validated in the browser and again on the server | Disallowed files never reach storage |
| DOCS-05 | S | Phone camera capture and automatic image compression | Photos over 1.5 MB are reduced before upload |
| DOCS-06 | M | Upload failures can be retried without retyping the form | A failed file shows a retry action; other files are kept |

### Epic PAY: Payment, pickup, and release (P-04, P-05)

| ID | Pri | Requirement | Acceptance criteria |
|---|---|---|---|
| PAY-01 | M | The fee due shows at review and on the tracker | Amount matches the document type; free shows as Free |
| PAY-02 | M | Staff record payment: **unpaid, paid, or waived**, amount, receipt number, date, and recorder | Fields validated; saved in the activity log |
| PAY-03 | M | A request cannot be marked ready for pickup unless it is paid or waived | Attempt is blocked with a clear message |
| PAY-04 | M | Staff set pickup details (date and a note such as window and what to bring) | Resident sees them on tracker and My requests |
| PAY-05 | M | Staff record **release**: who claimed (resident or representative), ID checked, date and time | Status becomes released; record is immutable |
| PAY-06 | W | Online payment gateways | Not built; needs merchant accounts and compliance |

### Epic CERT: Certificate and verification (P-08, P-11)

| ID | Pri | Requirement | Acceptance criteria |
|---|---|---|---|
| CERT-01 | M | Staff generate a **PDF certificate** from an approved request | Letterhead, document type, resident name and address, purpose, date, reference number, signatory, and QR code; A4 print-ready |
| CERT-02 | M | The QR code holds a verification link with the reference number and a random code, and **no personal data** | Decoding the QR shows only the link |
| CERT-03 | M | A public page verifies a certificate | Shows Valid, Not found, or Revoked; document type; masked holder name (first name and initial); issue date; issuing barangay; nothing else |
| CERT-04 | M | Staff can revoke a certificate with a reason | Verification then shows Revoked |
| CERT-05 | M | Generation and revocation are logged | Entries show actor and time |
| CERT-06 | S | A logged-in owner can download their certificate when it is ready | Button appears only for ready certificates they own |

### Epic AUDIT: Accountability and processing time (P-09, P-10)

| ID | Pri | Requirement | Acceptance criteria |
|---|---|---|---|
| AUDIT-01 | M | Every status change, payment, release, and certificate action stores **who**, their role, **when**, and a note | No history row without an actor, except the initial submission |
| AUDIT-02 | M | The staff review page shows the full activity log with names | Residents see status and comments only, not staff identities |
| AUDIT-03 | M | Each request gets a **due date** in working days (default 3, set per document type), counted from when requirements are complete | Clock does not run while the request needs more information; weekends are excluded |
| AUDIT-04 | M | The dashboard highlights **due soon** (1 working day or less) and **overdue** and can filter by them | Counts equal the filtered lists |
| AUDIT-05 | S | One extension is allowed with a recorded reason and shown to the resident | Second extension is blocked |
| AUDIT-06 | C | Report of the share of requests completed on time | Matches raw data |

### Epic PRIV: Privacy and abuse protection (P-14, P-15)

| ID | Pri | Requirement | Acceptance criteria |
|---|---|---|---|
| PRIV-01 | M | The form collects only needed fields and shows a **privacy notice** with a required consent checkbox | Submission is blocked without consent; notice states purpose, who can see the data, and retention |
| PRIV-02 | M | No personal data appears in URLs, QR codes, or the public tracker beyond what is listed | Reviewed against the field list in 03-design.md |
| PRIV-03 | M | A written **retention rule** exists and uploaded files are deleted after it (default 90 days after completion; to be confirmed with the barangay's Data Protection Officer) | Policy documented now; scheduled deletion delivered in maintenance |
| PRIV-04 | S | Staff can delete a resident's data on a valid request | Deletion removes files and personal fields, keeps anonymous counts |
| PRIV-05 | M | Guest submissions are protected from abuse | Honeypot field and a per-phone daily limit; CAPTCHA (Cloudflare Turnstile) added if abuse is observed |

### Epic NOTIF, PROF, REPORT, ADMIN (Release 2)

| ID | Pri | Requirement | Traces |
|---|---|---|---|
| NOTIF-01 | S | Optional email at submission; email when the status becomes needs more information, ready for pickup, or rejected | P-03 |
| NOTIF-02 | C | SMS notifications | P-03 |
| PROF-01 | S | A logged-in resident can save their details and have the form prefilled | P-07 |
| REPORT-01 | S | Monthly summary by document type, status, and turnaround, with CSV export | P-12 |
| ADMIN-01 | S | Admins manage document types: fee, requirements, processing days, active flag | P-16 |
| ADMIN-02 | S | Admins manage barangay settings: name, address, signatories, logo | P-08 |
| ADMIN-03 | S | Admins assign roles from the interface | P-17 |

## 4. Non-functional requirements

| ID | Area | Requirement |
|---|---|---|
| NFR-01 | Usability | Mobile first; supports 360px width; 44px touch targets; plain language; one primary action per screen; a first-time resident completes a request in about 3 minutes |
| NFR-02 | Accessibility | WCAG 2.2 AA: keyboard operable, visible focus, screen-reader labels, contrast, reduced motion, readable at 200% zoom |
| NFR-03 | Performance | Public pages: largest content paint within 2.5 s on a mid-range phone over 4G; Lighthouse mobile Performance 85 or more and Accessibility 95 or more; PDF and QR libraries load only when used |
| NFR-04 | Security | Row-level security on every table; least privilege; private storage; server-side validation; no secrets in the browser; audit log; dependency checks |
| NFR-05 | Privacy | As PRIV; data minimization; consent; retention |
| NFR-06 | Reliability | No data loss on failed uploads; operations safe to retry; database backups (maintenance phase) |
| NFR-07 | Language | All text in English and Filipino through typed keys; dates and numbers follow the locale; a new language needs only a new dictionary |
| NFR-08 | Maintainability | Database access only through the services folder; migrations in the repository; conventional commits; decisions recorded in 03-design.md; README kept current |
| NFR-09 | Compatibility | Latest two versions of Chrome, Edge, Firefox, Safari; Android 10 and iOS 15 or newer |
| NFR-10 | Cost | Operates on free tiers; storage stays under the free quota through compression and retention |
| NFR-11 | Theming | Light by default; dark available; both meet contrast requirements |

## 5. Data requirements (summary)

| Entity | Key data | Notes |
|---|---|---|
| Request | Reference number, document type, resident details, purpose, status, due date, payment fields, pickup fields, release fields, owner (optional) | Extends the existing table |
| Request document | Request, requirement key, file path, name, type, size, review decision and note | New; files in private storage |
| Activity log entry | Request, action, status, comment, actor, role, time | Extends the existing history |
| Certificate | Request, code, issued by and when, revoked by and when and reason | New fields or table |
| Barangay settings | Name, municipality, province, signatories, default processing days | New; one row |
| Document type | Name, fee, requirements, processing days, active | Extends the existing table |

## 6. Open questions (to validate with a real barangay)

1. Which documents are issued, with which requirements and fees, per the barangay's Citizen's Charter?
2. Who signs, and are signatures wet, scanned, or electronic?
3. How are fees collected (cash at the hall, official receipt books)? Is there a fee waiver rule?
4. What retention period does the barangay's Data Protection Officer set for uploaded files?
5. Do residents commonly use representatives, and what authorization is required?
6. What is the real daily volume, to size storage and staff workload?

## 7. Traceability

| Problem | Requirements | Release |
|---|---|---|
| P-01 | FLOW-03, FLOW-05 | R1 |
| P-02 | DOCS-01 to DOCS-06 | R1 |
| P-03 | NOTIF-01, NOTIF-02 | R2 |
| P-04 | PAY-01 to PAY-03 | R1 |
| P-05 | PAY-04, PAY-05 | R1 |
| P-06 | SHELL-01 to SHELL-07, FLOW-06, DOCS-05 | R1 and R2 |
| P-07 | PROF-01 | R2 |
| P-08 | CERT-01, ADMIN-02 | R1 and R2 |
| P-09 | AUDIT-01, AUDIT-02 | R1 |
| P-10 | AUDIT-03 to AUDIT-05 | R1 |
| P-11 | CERT-02 to CERT-05 | R1 |
| P-12 | REPORT-01, AUDIT-06 | R2 |
| P-14 | PRIV-01 to PRIV-04 | R1 and R2 |
| P-15 | PRIV-05 | R1 |
| P-16 | ADMIN-01 | R2 |
| P-17 | ADMIN-03 | R2 |

## 8. Implementation status (Release 1)

Status of every requirement after Release 1. **Done** means built and checked by hand on demo data; automated tests are planned for Phase 5.

| Requirements | Status | Notes |
|---|---|---|
| SHELL-01 to SHELL-08 | Done | Sidebar, drawer built on the native `dialog` element, header with language and theme toggles, role-based items, needs-action badge |
| SHELL-09 | Not built | Collapsible icon rail (Could) |
| FLOW-01 to FLOW-05 | Done | Seven statuses; transitions enforced in the database; needs-more-information with items from the document's own list; automatic return to review |
| FLOW-06 | Release 2 | Assisted (walk-in) submission |
| DOCS-01 to DOCS-06 | Done | Private bucket, signed links valid for 60 seconds, staff accept or reject with a note, camera capture and compression, retry |
| PAY-01 to PAY-05 | Done | Payment (paid, waived), receipt number, pickup date and note, release with claimant and ID check |
| PAY-06 | Not planned | Online payment gateways |
| CERT-01 to CERT-05 | Done | CERT-01 is met by an A4 print page with the browser's Save as PDF; a direct PDF download was not built |
| CERT-06 | Release 2 | Owner download from My requests |
| AUDIT-01 to AUDIT-04 | Done | Actor on every status change; payment and pickup actions in a separate event log; due dates in working days; due soon and overdue views |
| AUDIT-05, AUDIT-06 | Release 2 | One extension with a reason; on-time report |
| PRIV-01, PRIV-02, PRIV-05 | Done | Privacy notice and consent, minimal public fields, honeypot and daily limit |
| PRIV-03 | Partly | The retention rule is written in 04-privacy-and-retention.md; automatic deletion is planned for maintenance |
| PRIV-04 | Release 2 | Staff tool to delete a resident's data |
| NOTIF, PROF, REPORT, ADMIN | Release 2 | As planned |

### Decisions made while building

These refine the requirements above. They are also recorded as ADRs in [03-design.md](03-design.md).

1. **Seven statuses**: submitted, under review, needs more information, approved, ready for pickup, released, rejected.
2. **Needs more information** requires a comment and at least one item chosen from the document's upload requirements. While it is active, the processing clock is paused and resumes with the remaining days.
3. **Approval gate**: a request that has files cannot be approved until every required item has an accepted file. Older requests without files are not blocked.
4. **Ready for pickup gate**: payment recorded (or the document is free), a pickup date set, and a certificate issued and not revoked.
5. **Release** is a separate action that records who claimed the document, whether they are the resident or a representative, and that a valid ID was checked. It cannot be edited afterwards.
6. **Resident response** (adding the missing files) needs the reference number and the mobile number of the request, unless the logged-in owner is the resident. Five wrong attempts lock the request for one hour.
7. **Definitions used everywhere**: *Needs action* is submitted, under review, or approved. *Due soon* is one working day or less left. *Overdue* is past the due date. A paused clock is never overdue.
8. **Certificate verification** needs the reference number and a random code. It shows only validity, document type, a masked name, the issue date, and the barangay. A rejected request is shown as revoked.
