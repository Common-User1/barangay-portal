# Spike S-1: Can guests upload requirement files safely?

| | |
|---|---|
| **Status** | Passed: all 33 checks as expected |
| **Question** | Can anyone (no account) upload an ID photo into private storage so that they cannot read, list, replace, or delete anything, with limits on type and size? |
| **Time box** | One short session |
| **Decides** | ADR-02 in [03-design.md](../03-design.md) |

## Approach under test

- A **private** bucket `request-attachments`: 5 MB per file; JPG, PNG, or PDF only.
- Storage policies:
  - **Insert** allowed for anyone, only at `incoming/<uuid>/<file>`.
  - **Select** allowed for staff and admin, and for a logged-in owner of an attached file.
  - **No** update or delete policy for anyone.
- Files are **not moved** after submission. A database function (next step) records them against the request by path, so the storage object is never renamed (renaming storage rows directly is unsafe).
- Abandoned uploads (never linked to a request) are removed by a scheduled cleanup in the maintenance phase.

## How to run

1. Run `011_requirements_and_storage.sql` in the Supabase SQL Editor.
2. Start the app locally (`npm run dev`) and open `/dev/upload-test`.
3. Click **Run** in three situations and record each result:
   1. **Guest:** a new Incognito window, not logged in.
   2. **Resident:** logged in as the demo resident.
   3. **Staff:** logged in as the demo staff.

## Expected results

| Test | Guest | Resident | Staff |
|---|---|---|---|
| T1 Upload a valid PNG to `incoming/<uuid>/` | Success | Success | Success |
| T2 Upload a text file | Rejected | Rejected | Rejected |
| T3 Upload 6 MB | Rejected | Rejected | Rejected |
| T4 Upload outside `incoming/` | Rejected | Rejected | Rejected |
| T5 Upload to `incoming/<not a uuid>/` | Rejected | Rejected | Rejected |
| T6 Replace an existing file | Rejected | Rejected | Rejected |
| T7 Read the uploaded file | Rejected | Rejected | **Success** |
| T8 List `incoming/` | Nothing visible | Nothing visible | **Folder visible** |
| T9 Delete the file | Nothing deleted | Nothing deleted | Nothing deleted |
| T10 Open the public URL | Not 200 | Not 200 | Not 200 |
| T11 Create a signed URL | Rejected | Rejected | **Success** |

## Decision rule

- **All 33 results as expected** → adopt guest uploads as designed (ADR-02 confirmed) and continue with WP-3b.
- **Any guest read, list, replace, or delete succeeds** → stop. Fall back to **requiring an account for uploads**, or move uploads behind a server function.
- **Only T2 or T3 fail** (type or size not enforced by the bucket) → enforce them in the database function and in the browser, and record the residual risk.

## Known limits to record

- The bucket checks the **declared** content type, not the real bytes. A hostile file can claim to be an image. Mitigation: files are only opened by staff through short-lived links on the storage domain (not our site), and the browser checks the file signature before upload as a best effort.
- Test files from this spike remain in the bucket. Staff can delete them in the Supabase dashboard (Storage, then `request-attachments`, then `incoming`).

## Results (fill in)

| Date | Situation | Passed of 11 | Notes |
|---|---|---|---|
| 19 Dec 2026 | Guest | 11 of 11 | All as expected |
| 19 Dec 2026 | Resident | 11 of 11 | All as expected |
| 19 Dec 2026 | Staff | 11 of 11 | All as expected; signed link returned HTTP 200 |

**Decision:** Passed. Guest uploads are adopted as designed (ADR-02 confirmed). Type and size limits are enforced by the bucket itself.
