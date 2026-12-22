# 04 · Privacy and Retention: Barangay Services Portal

| | |
|---|---|
| **Status** | Draft for review by the barangay's Data Protection Officer (DPO) |
| **Version** | 1.1 (December 2026, after Release 1) |
| **Satisfies** | PRIV-01, PRIV-02, PRIV-03, PRIV-05 in [02-requirements.md](02-requirements.md) |

> This is a working policy for a portfolio project. It is not legal advice. Any real deployment needs the barangay's approval, a privacy impact assessment, and confirmation of every period below by the DPO.

## 1. Principles

1. **Collect only what is needed** to process the requested document (proportionality).
2. **Tell people plainly** what is collected, why, who sees it, and for how long (the public Privacy notice at `/privacy`, versioned).
3. **Ask for consent** before submitting; record when and which notice version.
4. **Limit access** to authorized staff, enforced in the database.
5. **Keep it only as long as needed**, then delete.

## 2. Data inventory

| Data | Purpose | Who can see it | Where |
|---|---|---|---|
| Full name, address, mobile number, purpose | Process the request and contact the resident | Owner (if logged in), staff, admin | `requests` |
| Consent time and notice version | Evidence of consent | Staff, admin | `requests` |
| Email and display name (accounts only) | Sign in and show the resident's history | The user; staff for their own account | `auth.users`, `profiles` |
| Status history, comments, actor names | Accountability and the resident timeline | Staff and admin (actor names); residents see status and comments only | `request_history` |
| Uploaded files (ID, proof of address, and similar) | Verify requirements | Owner (if logged in), staff, admin, through links valid for 60 seconds | Private storage bucket |
| Certificate code | Verification | Public sees only validity, document type, masked name, date, issuer | `requests` |
| Payment record (status, amount, receipt number, who recorded it) | Account for fees | Staff, admin | `requests` |
| Pickup date and note; release record (claimant name and type, ID checked, who released) | Hand over the document and keep a record | Staff, admin. The resident sees only the pickup date and note | `requests` |
| Payment and pickup actions with actor | Accountability | Staff, admin | `request_events` |
| Failed-attempt counter for resident responses | Stop guessing | Not shown to anyone | `requests` |
| Barangay name, municipality, province, signatories | Certificate letterhead | Staff; the public sees only the barangay name on verification | `barangay_settings` |

**Not collected:** IP addresses, device identifiers, location, or analytics trackers. Abuse protection uses only the mobile number already provided.

## 3. Retention rule (proposed, to be confirmed by the DPO)

| Data | Proposed period | After the period |
|---|---|---|
| Uploaded files | **90 days after the request is completed** (released or rejected) | Delete the files; keep the record that they were received |
| Request record with personal details | As set by the barangay's records policy; proposed **3 years** | Delete or anonymize personal fields; keep anonymous counts for reports |
| Status history | Same as the request | Same as the request |
| Account data | While the account exists | Delete on request |
| Abandoned guest uploads (WP-3) | **24 hours** | Delete automatically |

Automatic deletion is delivered in the maintenance phase. Until then, the rule is documented and staff apply it manually.

## 4. Rights of the data subject

Residents may ask the barangay to access, correct, or delete their data and to withdraw consent.

**Process:** the request is received at the barangay hall; staff verify identity; the admin performs the change in the system; the outcome is logged. Deletion removes personal fields and files and keeps anonymous counts. (Release 2 adds an admin tool for this: PRIV-04.)

## 5. Security measures

| Area | Measure |
|---|---|
| Access | Row-level security on every table; staff and admin roles checked in the database; roles cannot be changed from the app |
| Submission | A single database function validates consent, field lengths, document type, and a limit of **5 requests per mobile number per 24 hours**; a hidden honeypot field silently discards bot submissions; direct inserts are closed (migration 010) |
| Public pages | The tracker and certificate verification return only a minimal field list; no personal data in URLs or QR codes |
| Transport and hosting | HTTPS only; only the publishable key in the browser |
| Audit | Every status change records who, when, and a note (WP-1) |
| Files | Private bucket; 5 MB; JPG, PNG, or PDF; guests may only add files to a random folder and can never read, list, replace, or delete (verified by Spike S-1); staff read through links valid for 60 seconds; the browser also checks the real file signature |
| Resident responses | A guest needs the reference number and the mobile number of the request; five wrong attempts lock that request for one hour |
| Certificates | Verification needs the reference number and a random code, and returns only limited fields; a rejected request shows as revoked |
| Escalation | If abuse is observed, add CAPTCHA (Cloudflare Turnstile) on guest submission |

## 6. Incident response (outline)

1. Contain: disable the affected feature or rotate keys.
2. Assess: what data, how many people, since when.
3. Notify: the DPO and the barangay captain without delay; the National Privacy Commission and affected residents where the law requires.
4. Fix and record: root cause, change, and lessons learned.

## 7. Open items for the DPO

1. Confirm the retention periods in section 3.
2. Confirm whether the processing system must be registered with the National Privacy Commission.
3. Name the contact person and hall address shown in the notice.
4. Approve the wording of the privacy notice and consent text, and the version number.
5. Decide whether a parent or guardian process is needed for minors who request documents.
6. Set the retention period for payment and receipt data, which may follow accounting rules.
7. Approve the wording of each certificate, since it is a legal document.
8. Confirm the lock-out rule for resident responses (five attempts, one hour).
