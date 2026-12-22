# 03 · Design: Barangay Services Portal

| | |
|---|---|
| **SDLC phase** | 3 of 7: Design |
| **Version** | 1.1 (updated after Release 1) |
| **Related** | [01-planning.md](01-planning.md), [02-requirements.md](02-requirements.md) |

## 1. Design principles

1. **Mobile first.** Design at 360px, then enlarge. Desktop adds space and persistent navigation; it never adds required steps.
2. **One primary action per screen.** Secondary actions are visually quieter.
3. **Say what to do next.** Every screen answers: where am I, what is the status, what should I do.
4. **Plain bilingual language.** Short sentences; English and Filipino are equal; no jargon in resident screens.
5. **Accessible by default.** Keyboard, screen reader, contrast, reduced motion, 44px targets.
6. **Private by default.** Show the minimum; hide staff identities and personal data from the public.
7. **Consistent patterns.** Reuse the existing tokens and components (cards, notices, empty states, skeletons).

## 2. Information architecture and navigation

**Layouts**

| Layout | Used by | Chrome |
|---|---|---|
| Public | Landing, login, register | Header only (brand, language, theme, Log in) |
| App shell | Request, track, My requests, staff area | Header plus sidebar |
| Document | Certificate print page, verify page | Minimal, print-friendly |

**Sidebar by audience**

| Audience | Items (top to bottom) | Footer |
|---|---|---|
| Guest | Home, Request a document, Track a request | Log in, Create account |
| Resident | My requests, Request a document, Track a request, *(R2: Profile)* | View public site |
| Staff | Overview, Requests (count badge), Announcements, *(R2: Reports)* | View public site |
| Admin | Same as staff, plus *(R2: Settings: document types, letterhead, roles)* | View public site |

**Routes**

| Route | Audience | Notes |
|---|---|---|
| `/`, `/login`, `/register` | Public | Public layout |
| `/requests/new`, `/track` | Everyone | App shell |
| `/dashboard` | Resident | My requests |
| `/admin` | Staff | **Overview** (KPIs and what needs attention) |
| `/admin/requests` | Staff | Full list with search and filters (moved from `/admin`) |
| `/admin/requests/[id]` | Staff | Review |
| `/admin/announcements` | Staff | As today |
| `/verify/[reference]` | Public | Certificate verification (document layout) |

## 3. App shell specification

**Header** (56px on phones, 64px from 640px up; sticky)

- Left: menu button (below 1024px only) and brand.
- Right: **language toggle**, **theme toggle**, and the **user menu** (avatar, name, role, link to My requests or Admin, Log out) or **Log in** for guests.
- The toggles stay in the header at every size, as required by SHELL-02.

**Sidebar**

- Desktop (1024px and up): fixed, 264px wide, scrolls independently, groups with small labels, 44px items with icon and text, active item has a left bar and tinted background, count badge on the right.
- Below 1024px: a **drawer** from the left (85% of the screen, at most 320px) opened from the header button.
- Built on the accessible Sheet component (focus trap, `Esc`, overlay click, scroll lock, focus returns to the trigger); closes after navigation.
- Landmarks: `header`, `nav` labelled "Main", `main` with the skip-link target.

**Breakpoints**

| Width | Behavior | Content width |
|---|---|---|
| Below 640 | Drawer; single column; full-width buttons | Fluid, 16px gutters |
| 640 to 1023 | Drawer; two columns where useful | Up to 768px |
| 1024 and up | Persistent sidebar | Up to 1152px (staff) or 768px (resident) |

**Wireframes**

```
PHONE, drawer closed                PHONE, drawer open
┌───────────────────────────┐       ┌────────────────┬──────────┐
│ [≡] Barangay Portal       │       │ Barangay Portal│ (overlay)│
│        [EN|FIL] [☾] [MJ]  │       │ ─────────────  │          │
├───────────────────────────┤       │ ▌My requests   │          │
│ My requests               │       │  Request a doc │          │
│ ┌───────────────────────┐ │       │  Track request │          │
│ │ Barangay Clearance    │ │       │ ─────────────  │          │
│ │ [Ready for pickup]    │ │       │  View site     │          │
│ │ [View timeline]       │ │       └────────────────┴──────────┘
│ └───────────────────────┘ │
└───────────────────────────┘

DESKTOP (staff)
┌────────────────────────────────────────────────────────────────┐
│ Barangay Portal                     [EN|FIL] [☾] [Juan Luna ▾] │
├──────────────┬─────────────────────────────────────────────────┤
│ MANAGE       │ Overview                                        │
│ ▌Overview    │ ┌────────┐┌────────┐┌────────┐┌──────────────┐ │
│  Requests  3 │ │Waiting ││Due soon││Overdue ││Ready to claim│ │
│  Announce.   │ └────────┘└────────┘└────────┘└──────────────┘ │
│ ──────────── │ Needs attention                                 │
│  View site   │ ┌─────────────────────────────────────────────┐│
└──────────────┴─────────────────────────────────────────────────┘
```

## 4. Key screens

**4.1 Request form (five steps)**: 1 Document and checklist, 2 Details, 3 Upload requirements, 4 Review and consent, 5 Done.

```
Step 3 of 5: Upload your requirements
┌─────────────────────────────────────────────┐
│ Valid ID (required)                         │
│ ┌─────────────────────────────────────────┐ │
│ │  [Take photo]   [Choose file]           │ │
│ │  JPG, PNG or PDF, up to 5 MB            │ │
│ └─────────────────────────────────────────┘ │
│ id-front.jpg  1.1 MB  [Remove]  ✓ Uploaded │
│ Proof of address (required)   ...           │
│ Bring in person: Original ID at pickup      │
└─────────────────────────────────────────────┘
[Back]                                [Next]
```

**4.2 Tracker and My requests**: the timeline stays; add an **Action required** notice when the status is needs more information, listing the missing items and an upload control; add payment and pickup panels when relevant.

```
┌─────────────────────────────────────────────┐
│ ⚠ Action required                           │
│ Please upload: Proof of address             │
│ "The ID is clear, but we need a bill."      │
│ [Upload now]                                │
└─────────────────────────────────────────────┘
```

**4.3 Staff review (mobile first):** sections stack as an accordion on phones and become tabs on wide screens.

```
[Details] [Documents] [Payment & pickup] [Certificate] [Activity]
Documents
┌─────────────────────────────────────────────┐
│ Valid ID            [Preview] [Download]    │
│ (•) Accepted  ( ) Not accepted  Note: ____  │
│ Proof of address    [Preview] [Download]    │
│ ( ) Accepted  (•) Not accepted  Note: ____  │
│ [Ask resident for missing items]            │
└─────────────────────────────────────────────┘
Next step:  [Approve]  [Do not approve]
Due: Tue 15 Dec (1 working day left)
```

**4.4 Overview (staff):** four KPI cards (Waiting, Due soon, Overdue, Ready to claim), then a short "Needs attention" list ordered by due date, with a link to the full list.

**4.5 Verification page (public, no sidebar)**

```
✔ Valid certificate
Barangay Clearance · Issued 12 Dec 2026
Holder: Maria S.
Issued by: Barangay Poblacion, [Municipality]
Reference: BRG-100001-DEMA
```
Invalid and revoked results use a clear icon, text, and colour (never colour alone).

## 5. Status workflow

| From | To | Actor | Conditions |
|---|---|---|---|
| submitted | under review | Staff | Starts the processing clock |
| submitted or under review | **needs more information** | Staff | Comment and at least one item from the document's upload list; clock pauses |
| needs more information | under review | Resident (by uploading) or staff | Clock resumes with the remaining working days |
| under review | approved | Staff | Every required file accepted (if the request has files) |
| submitted, under review, needs more information, or approved | rejected | Staff | Comment required |
| approved | ready for pickup | Staff | Payment recorded (unless free), pickup date set, certificate issued and not revoked |
| ready for pickup | **released** | Staff, through `release_request` | Claimant name and type, and a confirmed ID check |

Terminal states: released and rejected. The database function that performs a transition checks this table.

## 6. Data model and security

**Migrations (as built)**

| # | Name | Content |
|---|---|---|
| 008 | workflow_and_audit | Seven statuses; actor and role on history; due date and clock fields; transition function; working-days functions |
| 009 | privacy_and_abuse | Consent fields; `submit_request` with honeypot, validation, and a daily limit per mobile number |
| 010 | close_direct_request_inserts | Removes direct inserts into `requests` and `request_history`. Run only after the app that calls `submit_request` is deployed |
| 011 | requirements_and_storage | `document_requirements` (seeded), `request_documents`, private `request-attachments` bucket and its policies |
| 012 | submit_request_with_files | `submit_request` accepts and validates uploaded files |
| 013 | document_review_and_needs_info | Review of each file; needs-more-information with items; resident response (`attach_documents`); internal `_apply_transition` |
| 014 | payment_pickup_release | Payment, pickup, and release fields; `request_events`; `record_payment`, `set_pickup`, `release_request`; `get_pickup_info` |
| 015 | certificates | `barangay_settings`; certificate fields; `issue_certificate`, `revoke_certificate`, `verify_certificate`; certificate gate before ready for pickup |

**Main structures**

| Entity | Key columns |
|---|---|
| `requests` (extended) | `due_at`, `sla_started_at`, `payment_status`, `amount_paid`, `receipt_no`, `paid_at`, `pickup_date`, `pickup_note`, `released_at`, `released_to`, `consent_at`, `certificate_code`, `issued_at`, `revoked_at` |
| `request_history` (extended) | `actor_id`, `actor_role`, `action`, `note` |
| `request_documents` | `request_id`, `requirement_key`, `file_path`, `file_name`, `mime_type`, `size_bytes`, `review_status`, `review_note`, `reviewed_by` |
| `barangay_settings` | `barangay_name`, `municipality`, `province`, `captain_name`, `secretary_name`, `default_processing_days` |

**Controls**

| Asset | Control |
|---|---|
| Requests and details | Row-level security: owner reads own; staff reads all; changes only through functions |
| Uploaded files | Private bucket; staff and owner read; guests insert only into a temporary area with size and type limits; claimed to a request on submit; orphan cleanup |
| File links | Short-lived signed links, created on demand |
| Public tracker | Returns only document name, status, timeline, comments, payment and pickup summary |
| Verification | Returns only validity, document type, masked name, issue date, issuer |
| Audit log | Append-only; written by functions only |
| Guest submissions | Honeypot, per-phone daily limit, optional CAPTCHA |

## 7. Certificate design

- **A4 page** with the letterhead from barangay settings, title, a fixed sentence template per document type (English and Filipino), resident name and address, purpose, issue date, signatory block, reference number, and QR code at the bottom corner.
- **QR payload:** `/verify/{reference}?c={code}`; the code is random and unguessable; no personal data.
- **Masked holder name** on the verification page: first name and last initial.
- **Revocation** is recorded with a reason; verification shows Revoked.

## 8. Technical decisions

| ID | Decision | Reason | Alternatives |
|---|---|---|---|
| ADR-01 | Drawer built on the shadcn Sheet component | Accessible focus handling out of the box | Custom drawer (more risk) |
| ADR-02 | Guest uploads: insert-only area, then link by path on submit through a function | Keeps guests able to apply without an account | Require an account for uploads (simpler, less accessible); **Spike S-1 passed on 19 Dec 2026, so guest uploads are adopted** |
| ADR-03 | Certificate as a print-ready A4 page; browser Save as PDF in R1; direct PDF download not built (the QR library is loaded only when a certificate is opened) | No heavy dependency; reliable layout | Client-side PDF library; server-side rendering |
| ADR-04 | QR code rendered as SVG by a small library | Crisp print, small size | Image-based QR |
| ADR-05 | Status transitions and working-day maths live in SQL functions | One enforcement point, testable | Logic in the browser |
| ADR-06 | Keep the custom typed i18n; new strings go in new dictionary parts | Already working, small | Adopt a routing-based i18n library |
| ADR-07 | Email through a Supabase Edge Function and a free-tier provider (R2) | No new server | Third-party workflow tools |
| ADR-08 | Payment and pickup actions go to a separate `request_events` table | `request_history` is shown to residents in the tracker; mixing in staff actions would alter the timeline | One table with a visibility flag |
| ADR-09 | Release is its own function (`release_request`), not a normal status change | It must record the claimant and an ID check, and cannot be skipped | A generic transition with extra fields |
| ADR-10 | Resident responses by guests need the reference number and mobile number, with a one-hour lock after five wrong attempts | Stops guessing and junk uploads without forcing an account | Account required; CAPTCHA |
| ADR-11 | One shared definition of due state and views (`due-state.ts`, `request-views.ts`) | Cards, filters, badge, and review page always agree (checked with 2,000 random cases) | Separate counts in SQL |
| ADR-12 | The user menu uses the shadcn dropdown-menu; the drawer uses the native `dialog` | Accessible by default with little code | Custom menus |

## 9. Component inventory

**New:** `AppShell`, `AppHeader`, `AppSidebar`, `SidebarNav`, `MobileDrawer`, `UserMenu`, `Breadcrumbs`, `RequirementChecklist`, `FileUploadTile`, `ActionRequiredPanel`, `PaymentPanel`, `PickupPanel`, `ReleasePanel`, `ActivityLog`, `KpiCard`, `DueBadge`, `ConsentCheckbox`, `CertificateSheet`, `QrCode`, `VerifyResult`.

**Reused:** `Button`, `Input`, `Label`, `Textarea`, `Notice`, `EmptyState`, `Skeleton`, `Spinner`, `StatusBadge`, `StatusTimeline`, `StepIndicator`, `FieldError`, `RequiredMark`, `PageContainer`, language and theme toggles.

## 10. Phase 4 work packages (as built)

| WP | Delivered |
|---|---|
| WP-0 | App shell: header, sidebar, drawer, user menu; admin overview and `/admin/requests` |
| WP-1 | Workflow and audit: new statuses, actor on history, due dates in working days |
| WP-2 | Privacy and abuse: notice, consent, honeypot, daily limit, `submit_request` |
| WP-3a | Spike S-1 and storage (passed 33 of 33) |
| WP-3b | Requirement checklist and upload step with camera capture, compression, and retry |
| WP-3c | Staff review of files, needs more information with items, resident response and automatic return to review |
| WP-4 | Payment, pickup, release, and the resident's view of them |
| WP-5 | Printable certificate with QR and the public verification page |
| WP-6 | Overview cards, due views, and the needs-action badge in the sidebar |

Spike S-2 (PDF download cost) was not needed because the certificate is printed or saved as PDF by the browser.

## 11. Preview of later phases

| Phase | Approach |
|---|---|
| 5 Testing | Unit tests for validation and working-day logic; database tests for row-level security and transitions; end-to-end tests for submit with uploads, staff review, certificate, verification; automated accessibility checks; manual screen-reader and 200% zoom checks; user testing with non-technical residents and one clerk |
| 6 Deployment | Separate development, preview, and production projects; migrations applied through the Supabase CLI; preview deployments per branch; environment variables documented |
| 7 Maintenance | Scheduled backups and restore test; error monitoring; retention job for uploaded files; dependency updates; usage and storage alerts; yearly privacy and legal review |
