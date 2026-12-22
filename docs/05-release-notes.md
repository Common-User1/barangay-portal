# 05 · Release Notes: Release 1, "Complete the request loop"

| | |
|---|---|
| **Release** | 1 |
| **Date** | December 2026 |
| **Phases** | SDLC phases 1 to 4 complete; phases 5 to 7 are next |
| **Related** | [01-planning.md](01-planning.md), [02-requirements.md](02-requirements.md), [03-design.md](03-design.md), [04-privacy-and-retention.md](04-privacy-and-retention.md) |

## 1. Summary

Release 0 let residents submit and track a request and let staff review it. It did not close the loop: supporting documents, payment, pickup, certificates, and accountability were missing. Release 1 adds all of them, so a request can now go from application to a verifiable certificate in the resident's hands, with a record of who did what.

## 2. What is new

| Area | Delivered |
|---|---|
| **Navigation** | Sidebar and header (language and theme toggles stay in the header); drawer on phones; role-based items; needs-action badge for staff |
| **Request form** | Checklist of requirements per document; upload step with camera capture, compression, and retry; privacy notice and consent; honeypot and a daily limit per mobile number |
| **Staff review** | Open each uploaded file (link valid for 60 seconds), accept or reject with a note; ask for specific missing items; record payment with a receipt number; set pickup details; issue, print, and revoke the certificate; release with the claimant's name and an ID check; full activity log with who and when |
| **Resident** | Sees exactly what is missing and can upload it; sees fee, payment status, and pickup details; the request returns to review automatically |
| **Certificate** | Printable A4 certificate in English or Filipino with a QR code; public verification page showing validity, document type, a masked name, date, and barangay |
| **Time standards** | Due date in working days (default 3), clock paused while waiting for the resident, due soon and overdue indicators, Overview cards, and filters |
| **Privacy and security** | Private file storage with limits, consent, minimal public fields, lock-out after repeated wrong attempts, internal functions not callable from the browser |

## 3. Database migrations

Run the files in `supabase/migrations/` in this order. Each one is safe to run more than once.

| # | File | Run when |
|---|---|---|
| 001 to 007 | Release 0 (schema, grants, tracking, roles, ownership, announcements) | First setup |
| 008 | `008_workflow_and_audit.sql` | Before using the new statuses |
| 009 | `009_privacy_and_abuse.sql` | Before the app that submits through `submit_request` |
| **010** | `010_close_direct_request_inserts.sql` | **Only after** that app is deployed. Running it earlier stops submissions from the old app |
| 011 | `011_requirements_and_storage.sql` | Creates the requirement list and the private bucket |
| 012 to 015 | Files, document review, payment and release, certificates | In order |

The storage bucket and its policies are created by migration 011. Barangay name and signatories (used on certificates) are sample values in `barangay_settings`; replace them with the barangay's own:

```sql
update public.barangay_settings set
  barangay_name = 'NAME', municipality = 'NAME', province = 'NAME',
  captain_name = 'Hon. NAME', secretary_name = 'NAME'
where id = 1;
```

## 4. Upgrade notes

- **New dependency:** `qrcode` (and `@types/qrcode`). Run `npm install`.
- **Replaced behavior:** a request can no longer be released with a plain status change; use the release panel. `update_request_status` still exists but now calls `transition_request`.
- **New gates:** approval needs accepted files; ready for pickup needs payment (unless free), a pickup date, and a certificate.
- **Statuses:** two new statuses, *more information needed* and *released*.
- **Counts:** *Needs action* means submitted, under review, or approved. Waiting for the resident is not counted.

## 5. How it was checked

| Check | Result |
|---|---|
| Guest, resident, and staff access to private storage (Spike S-1) | 33 of 33 as expected |
| Translations | 507 keys, complete in English and Filipino, no duplicates |
| Status rules | The database and the interface were compared by script; they match |
| Due state and counts | Tested against real code with fixed dates and 2,000 random lists; counts always equal the filtered lists |
| Manual walkthroughs | Every work package was exercised on demo data in English, Filipino, light and dark mode, and at 375 px |

There are **no automated tests in the repository yet**. That is the purpose of Phase 5.

## 6. Known limitations

1. **No automated tests, no end-to-end run in CI.**
2. **Demo data is outdated.** `supabase/seed/demo_data.sql` was written for the earlier schema and Filipino text; screenshots in `docs/screenshots` are from an earlier version.
3. **Certificate wording is sample text.** The barangay and its legal adviser must approve it before real use.
4. **Retention is documented, not automated.** Files left in `incoming/` (abandoned uploads) and files past the retention period stay until the maintenance job exists.
5. **Working days exclude weekends only.** There is no holiday calendar yet.
6. **Document types, fees, and requirement labels** exist in both the database and the code. The administration screen planned for Release 2 will make the database the only source.
7. **Staff roles** are assigned with SQL.
8. **No notifications.** Residents see updates by opening the tracker.
9. **Printing** depends on the browser. Chrome or Edge with margins set to none gives the best result.

## 7. What is next

| Phase | Focus |
|---|---|
| 5. Testing | Unit tests for the rules and formatting; database tests for access policies and transitions; end-to-end tests of the full flow; automated accessibility checks; user testing |
| 6. Deployment | Separate development and production projects; migration process; closing the direct-insert policy (010) in production |
| 7. Maintenance | Backups and a restore test; cleanup of unlinked files; retention job; error monitoring; dependency updates |
| Release 2 | Email notifications, resident profile, reports and export, administration of document types and roles, assisted submission |
