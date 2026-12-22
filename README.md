# Barangay Services Portal

A web app for barangay document services. Residents request documents online, upload the requirements, and follow the request until they receive a certificate that anyone can verify. Barangay staff review, record payment and pickup, issue the certificate, and keep a full record of who did what.

**Live demo:** [barangay-portal-eosin.vercel.app](https://barangay-portal-eosin.vercel.app)

> This is a portfolio project. All data in the demo is dummy data. Please do not enter real personal information.

## The problem

Getting a barangay clearance or certificate usually means several trips: to learn the requirements, to submit them, and to ask whether the document is ready. Staff retype the same details, type certificates by hand, and cannot easily show who processed what or whether a request met its time standard. Printed certificates are easy to forge and hard to verify.

This project goes through the full process online. The reasoning behind each feature is written down in [`docs/`](docs).

## How a request moves

```
Submitted → Under review → Approved → Ready for pickup → Released
                 │  ▲
                 ▼  │
        More information needed        (any open step can also end as Not approved)
```

1. The resident chooses a document, sees exactly what to upload and what to bring, fills in details, uploads files, and gives consent.
2. Staff open each file and accept it or reject it with a note. If something is missing, they ask for **specific items**, and the resident uploads only those. The request returns to review by itself.
3. After approval, staff record payment and a pickup date, issue the certificate, and mark it ready.
4. At pickup, staff record who claimed the document and confirm a valid ID was checked.
5. Anyone can scan the QR code on the certificate to check that it is genuine.

## Screenshots

> These images are from an earlier version and will be refreshed.

| Request form | Status tracker |
|---|---|
| ![Request form](docs/screenshots/request-form.png) | ![Status tracker](docs/screenshots/tracker.png) |

| Admin dashboard | Review page |
|---|---|
| ![Admin dashboard](docs/screenshots/admin-dashboard.png) | ![Review page](docs/screenshots/review-page.png) |

## Features

**For residents**
- Checklist of requirements per document, then a step-by-step form with a progress indicator
- Upload ID and other files from the phone camera or the gallery; large photos are compressed automatically; failed uploads can be retried
- Public tracker by reference number, with a timeline and staff comments
- "Action required" panel when staff need specific missing files
- Fee, payment status, and pickup details once approved
- Optional account with a "My requests" page; no account is needed to submit or track
- English and Filipino, light and dark mode, announcements on the home page

**For staff**
- Overview with **Needs action**, **Due soon**, **Overdue**, and **Ready to claim**, each opening the matching list
- Request list with search, status and view filters, and a due-date column
- Review page: open files (links valid for 60 seconds), accept or reject, ask for missing items, record payment with a receipt number, set pickup details, issue and revoke the certificate, release with the claimant's name
- Due dates in working days that pause while waiting for the resident
- Activity log with who and when for every action
- Announcements manager

**For anyone**
- `/verify` page that shows whether a certificate is valid or revoked, the document type, a masked name, and the date, and nothing else

## Tech stack

- [Next.js](https://nextjs.org) (App Router) and TypeScript
- [Tailwind CSS](https://tailwindcss.com) and [shadcn/ui](https://ui.shadcn.com)
- [React Hook Form](https://react-hook-form.com) and [Zod](https://zod.dev)
- [Supabase](https://supabase.com): PostgreSQL, Auth, Row Level Security, private Storage
- [qrcode](https://www.npmjs.com/package/qrcode) for the certificate QR code (loaded only when a certificate is opened)
- Deployed on [Vercel](https://vercel.com)

## Design and engineering decisions

- **Mobile first**, with a sidebar that becomes a drawer on phones. Language and theme toggles always stay in the header.
- **Business rules live in the database.** Status changes, payment, release, and certificates go through functions that check who may do what and record the actor. The interface only mirrors the rules.
- **Private by default.** Uploaded files sit in a private bucket. A guest can add files to a random folder but can never read, list, replace, or delete anything. This was tested for guest, resident, and staff before it was built on (see `docs/spikes`).
- **Minimal public data.** The tracker and the verification page return only a short list of fields, never an address or a mobile number.
- **One definition, many views.** Due state and the "needs action" definition are shared code, so cards, filters, and the sidebar badge always agree.
- **Accessible by default.** Skip link, labelled fields linked to their errors, `aria-current`, keyboard-operable drawer and menus, 44 px touch targets, reduced-motion support, and checked contrast in light and dark mode.
- **Typed translations.** Every string is a typed key with an English and a Filipino entry; a missing translation fails the build.

## Security and privacy

- Row Level Security on every table; staff permissions enforced in the database.
- Submissions go through one function that checks consent, field lengths, and a daily limit per mobile number; a hidden honeypot field discards simple bots.
- A guest answering a request for more files must give the request's mobile number; five wrong attempts lock it for an hour.
- Certificates are verified with a reference number **and** a random code, and a revoked or rejected request shows as revoked.
- Roles (`resident`, `staff`, `admin`) cannot be changed from the app. Only the publishable key is used in the browser.
- A privacy notice and a written retention policy are included. See [`docs/04-privacy-and-retention.md`](docs/04-privacy-and-retention.md).

## Documentation

| File | Content |
|---|---|
| [`01-planning.md`](docs/01-planning.md) | Problems, users, scope, priorities, risks |
| [`02-requirements.md`](docs/02-requirements.md) | Requirements with acceptance criteria and implementation status |
| [`03-design.md`](docs/03-design.md) | Navigation, screens, workflow, data model, decisions |
| [`04-privacy-and-retention.md`](docs/04-privacy-and-retention.md) | Data inventory, retention, rights, security |
| [`05-release-notes.md`](docs/05-release-notes.md) | What Release 1 contains, migrations, known limitations |
| [`spikes/`](docs/spikes) | Time-boxed experiments, such as the guest upload test |

## Getting started

### Requirements

- Node.js 20 or newer
- A free [Supabase](https://supabase.com) project

### Setup

```bash
git clone https://github.com/Common-User1/barangay-portal.git
cd barangay-portal
npm install
```

Create a `.env.local` file (see `.env.example`):

```
NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-publishable-key
```

### Database

In the Supabase SQL Editor, run the files in `supabase/migrations/` in numeric order (001 to 015). Migration **010** closes direct inserts into `requests`, so run it only after the app that submits through `submit_request` is deployed. Details are in [`docs/05-release-notes.md`](docs/05-release-notes.md). The private storage bucket is created by migration 011.

For local testing, turn off **Confirm email** under Authentication, Sign In / Providers, Email.

To make an account a staff member, register it in the app, then run:

```sql
update public.profiles
set role = 'staff'
where id = (select id from auth.users where email = 'your-email@example.com');
```

The certificate letterhead uses sample values from `barangay_settings`. Replace them with your barangay's:

```sql
update public.barangay_settings set
  barangay_name = 'NAME', municipality = 'NAME', province = 'NAME',
  captain_name = 'Hon. NAME', secretary_name = 'NAME'
where id = 1;
```

> `supabase/seed/demo_data.sql`, if present, was written for the earlier schema and is out of date.

### Run

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Demo accounts

| Role | Email | Password |
|---|---|---|
| Staff | `demo.staff@gmail.com` | `passwordnistaff` |
| Resident | `demo.resident@gmail.com` | `passwordniresident` |

Staff use `/admin`. Residents see their own requests at `/dashboard`.

## Project structure

```
src/
  app/            routes: home, request, track, dashboard, verify, certificate, admin
  components/     admin, announcements, auth, certificate, layout, privacy, requests, shell, ui
  constants/      statuses, allowed staff actions, document types, requirement labels
  hooks/          auth, theme, uploads, staff counts
  i18n/           typed English and Filipino dictionaries
  lib/            Supabase client, validation, formatting, due-date and view logic
  services/       every database and storage call (components never query directly)
  types/          shared TypeScript types
docs/             planning, requirements, design, privacy, release notes, spikes
supabase/
  migrations/     schema, policies, and functions (001 to 015)
```

## Roadmap

- **Phase 5, testing:** automated tests for the rules, the database policies, the full flow, and accessibility
- **Phase 6, deployment:** separate environments and a migration process
- **Phase 7, maintenance:** backups, cleanup of unlinked files, retention job, monitoring
- **Release 2:** email notifications, resident profile, reports and export, administration of document types and roles, assisted submission

## Author

Michael John Felices
