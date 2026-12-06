# Barangay Services Portal
 
A web app that lets residents request barangay documents online and track their status, while barangay staff review requests, post announcements, and manage everything from an admin area.
 
**Live demo:** [barangay-portal-eosin.vercel.app](https://barangay-portal-eosin.vercel.app)
 
> This is a portfolio project. All data in the demo is dummy data. Please do not enter real personal information.
 
## The problem
 
Getting a barangay clearance or certificate usually means going to the barangay hall, queuing, and coming back later to ask if it is ready. This app moves that process online: residents submit a request in a few steps and check its progress anytime, and staff can process requests and share announcements from one place.
 
## Screenshots
 
| Request form | Status tracker |
|---|---|
| ![Request form](docs/screenshots/request-form.png) | ![Status tracker](docs/screenshots/tracker.png) |
 
| Admin dashboard | Review page |
|---|---|
| ![Admin dashboard](docs/screenshots/admin-dashboard.png) | ![Review page](docs/screenshots/review-page.png) |
 
## Features
 
**For residents**
- Step-by-step request form (choose document, enter details, review, submit) with a progress indicator
- Validation with clear, plain-language error messages in Filipino
- Public status tracker using a reference number, shown as a timeline
- Staff comments (for example, why a request was rejected) appear in the timeline
- Optional account: requests made while logged in are saved to a "My requests" page, where each request can show its timeline
- Barangay announcements on the home page
 
**For staff**
- Dashboard with request counts, search, and status filter
- Review page showing full request details
- One-click status actions that only allow valid next steps (review, approve, ready for pickup, reject)
- A reason is required when rejecting a request, so the resident understands why
- Announcements manager: post, edit, hide or publish, and delete announcements
 
Residents do not need an account to submit or track a request.
 
## Tech stack
 
- [Next.js](https://nextjs.org) (App Router) and TypeScript
- [Tailwind CSS](https://tailwindcss.com) and [shadcn/ui](https://ui.shadcn.com)
- [React Hook Form](https://react-hook-form.com) and [Zod](https://zod.dev) for forms and validation
- [Supabase](https://supabase.com) (PostgreSQL, Auth, Row Level Security)
- Deployed on [Vercel](https://vercel.com)
 
## UX and design decisions
 
- **Multi-step form** instead of one long form, so each screen asks for one thing at a time. The page scrolls back to the top of the form on each step, which matters on phones.
- **Large tap targets and readable text**, because many users are senior citizens on mobile phones. On touch screens, buttons are at least 44px tall.
- **Package-tracking style timeline** so residents always know what stage their request is in.
- **Error messages that say how to fix the problem**, for example "Kulang ang address mo. Pakilagay ang street at purok."
- **Design tokens** for color, radius, and focus rings in one place (`globals.css`), using a blue-and-white government portal palette with checked contrast ratios.
- **Loading, empty, and error states** with skeletons, guided empty states, and a shared `Notice` component.
- **Responsive admin**: a table on desktop and a card list on tablets and phones, plus a mobile navigation menu.
- **Accessibility**: a skip-to-content link, labelled inputs, fields linked to their errors with `aria-describedby`, `aria-current` on steps and navigation, per-page titles, and reduced-motion support. The landing page scores 100 for accessibility in Lighthouse.
- **Single source of truth** for statuses (labels, colors, flow) in `src/constants/status.ts`.
 
## Security notes
 
- Row Level Security is enabled on every table.
- The public tracker does not read tables directly. It calls a database function that returns only the document name, status, and history for one reference number. Names, addresses, and phone numbers are never exposed.
- A logged-in resident can read only their own requests (matched by `user_id`). Staff can read all requests.
- Public visitors can read only published announcements. Only staff can create, edit, or delete them.
- Staff permissions are enforced in the database (`is_staff()` and RLS policies), not only in the UI.
- Roles (`resident`, `staff`, `admin`) cannot be changed from the app.
- Only the publishable key is used in the browser. The secret key is never used.
 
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
 
In the Supabase SQL Editor, run the files in `supabase/migrations/` in order:
 
1. `001_initial_schema.sql`
2. `002_grants.sql`
3. `003_request_tracking.sql`
4. `004_auth_and_roles.sql`
5. `005_update_request_status.sql`
6. `006_request_ownership.sql`
7. `007_announcements.sql`
 
For local testing, turn off **Confirm email** under Authentication, Sign In / Providers, Email.
 
To make an account a staff member, register it in the app, then run:
 
```sql
update public.profiles
set role = 'staff'
where id = (select id from auth.users where email = 'your-email@example.com');
```
 
Optional: `supabase/seed/demo_data.sql` replaces all requests with sample data. It deletes existing requests, so use it only on a demo project.
 
### Run
 
```bash
npm run dev
```
 
Open [http://localhost:3000](http://localhost:3000).
 
## Demo accounts
 
| Role | Email | Password |
|---|---|---|
| Staff | `demo.staff@gmail.com` | `ILAGAY-ANG-PASSWORD` |
| Resident | `demo.resident@gmail.com` | `ILAGAY-ANG-PASSWORD` |
 
The staff account can use the admin area at `/admin`. The resident account can see requests it submitted while logged in at `/dashboard`.
 
## Project structure
 
```
src/
  app/            pages and layouts (public, resident, dashboard, admin)
  components/     UI split by area: ui, requests, admin, announcements, auth, layout
  constants/      statuses, document types, allowed staff actions
  hooks/          useAuth
  lib/            Supabase client, validation schemas, formatters
  services/       all database calls (components never query directly)
  types/          shared TypeScript types
supabase/
  migrations/     SQL schema, policies, and functions
  seed/           optional demo data
```
 
Database calls live in `src/services/`, so changing the backend later only touches that folder.
 
## Roadmap
 
- PDF certificate generation with QR code verification
- SMS or email notifications
- Filipino and English language toggle
- Online payment (GCash)
- Performance tuning
 
## Author
 
Michael John Felices
 