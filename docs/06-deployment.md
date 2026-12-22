# 06 · Deployment: Barangay Services Portal

| | |
|---|---|
| **SDLC phase** | 6 of 7: Deployment |
| **Version** | 1.0 (December 2026) |
| **Related** | [05-release-notes.md](05-release-notes.md) |

## 1. Environments

| Environment | Hosting | Database | Notes |
|---|---|---|---|
| Local | `npm run dev` | Supabase project | Currently shares the production project |
| Production | Vercel (auto-deploys from `main`) | Supabase project | Demo data only |

**Known risk:** local and production share one Supabase project, so database changes apply to the live site immediately. A second (development) project is recommended before any real use.

Environment variables (Vercel and `.env.local`): `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`. Release 1 added none.

## 2. Release procedure

Database changes are additive, so the order is: **database first, then code, then the closing migration**.

1. **Check the database.** All migrations 001 to 015 are applied, except 010.
2. **Check the code locally.** `git status` clean; `npm run lint` and `npm run build` pass; `package-lock.json` includes `qrcode`.
3. **Push** to `main` and wait for the Vercel deployment to be **Ready**. Read the build log for warnings.
4. **Smoke test** the live site (section 3).
5. **Run migration 010** (closes direct inserts) and repeat the submission test.
6. **Reset the demo data** with `supabase/seed/demo_data.sql` if the live data is messy.
7. **Tag the release**: `git tag v1.0.0` then `git push origin v1.0.0`.

## 3. Smoke test (production)

Use a private window for the resident steps.

| # | Check |
|---|---|
| 1 | Home page loads in English; the language and theme toggles work |
| 2 | `/requests/new`: choose Barangay Clearance, see the checklist, upload two files, give consent, submit; a reference number appears |
| 3 | `/track` with that reference number shows the timeline |
| 4 | Staff login lands on the Overview; the cards and the sidebar badge show counts |
| 5 | Review the new request: open both files, accept them, start review, approve |
| 6 | Record payment and a pickup date, issue the certificate, mark ready for pickup |
| 7 | Print the certificate (Save as PDF); scan the QR; the verification page says Valid |
| 8 | Release with a claimant name and the ID check |
| 9 | Resident login: My requests shows the request and its pickup details |
| 10 | A phone-sized window: sidebar drawer, upload step, and no horizontal scroll |

## 4. After migration 010

Run:

```sql
select
  has_table_privilege('anon', 'public.requests', 'INSERT') as anon_insert,
  has_table_privilege('authenticated', 'public.requests', 'INSERT') as auth_insert;
```

Both must be `false`. Submit a request again; it must still work.

## 5. If something goes wrong

- **Fix forward.** Migrations are additive, so rolling the code back to an old version would not match the database.
- If submissions fail after migration 010, the live code is older than `submit_request`. Restore temporarily:
  `grant insert on public.requests to anon, authenticated;` and re-create the policy `"Public can create requests"` (see migration 006 and 001), deploy the correct code, then run 010 again.
- Keep the last known good commit hash in the release notes.

## 6. Open items

- A separate development Supabase project.
- Automated checks before deploy (Phase 5).
- Backups and a restore test (Phase 7).
