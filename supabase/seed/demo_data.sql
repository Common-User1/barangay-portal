-- Demo data para sa Barangay Services Portal (Release 1)
--
-- BABALA: binubura nito ang LAHAT ng request at ang mga kaugnay nito (history, file records, events)
-- bago maglagay ng sample. Gamitin lang sa demo na proyekto.
-- Hindi nito binubura ang mga file sa storage; burahin ang mga iyon sa Supabase dashboard kung kailangan.
--
-- Patakbuhin sa Supabase SQL Editor pagkatapos patakbuhin ang lahat ng migration (001 hanggang 015).
-- Inaasahan nito ang mga account na demo.staff@gmail.com at demo.resident@gmail.com (kung wala, null ang user).

-- Huwag hayaang gumawa ng sariling history ang trigger; ang history ay isusulat natin nang may tamang petsa
select set_config('app.skip_history_log', 'on', false);

delete from public.requests;

-- 1. Mga request (iba-ibang estado para makita ang buong ikot)
insert into public.requests
  (reference_no, document_type_id, full_name, address, contact_number, purpose, status, user_id,
   created_at, consent_at, consent_version, sla_started_at, due_at, sla_paused_at, sla_remaining_days, needs_info_keys)
values
  -- A: naibigay na (Released)
  ('BRG-100001-DEMA', 'clearance', 'Ana Reyes', 'Purok 3, Barangay Poblacion', '09171234501',
   'For a job application', 'released', null,
   now() - interval '8 days', now() - interval '8 days', '2026-12',
   now() - interval '8 days' + interval '6 hours', now() - interval '5 days', null, null, '{}'::text[]),
  -- B: handa nang kunin (Ready for pickup), pag-aari ng demo resident
  ('BRG-100002-DEMB', 'residency', 'Carlo Bautista', 'Purok 5, Barangay Poblacion', '09171234502',
   'For a bank account', 'ready_for_pickup', (select id from auth.users where email = 'demo.resident@gmail.com'),
   now() - interval '5 days', now() - interval '5 days', '2026-12',
   now() - interval '5 days' + interval '5 hours', now() - interval '2 days', null, null, '{}'::text[]),
  -- C: aprubado, libreng dokumento, malapit nang lumampas
  ('BRG-100003-DEMC', 'indigency', 'Liza Mendoza', 'Purok 1, Barangay Poblacion', '09171234503',
   'For a scholarship application', 'approved', null,
   now() - interval '4 days', now() - interval '4 days', '2026-12',
   now() - interval '4 days' + interval '8 hours', now() + interval '1 day', null, null, '{}'::text[]),
  -- D: sinusuri at LAMPAS NA sa takdang oras
  ('BRG-100004-DEMD', 'clearance', 'Jose Ramos', 'Purok 7, Barangay Poblacion', '09171234504',
   'For a police clearance requirement', 'under_review', null,
   now() - interval '12 days', now() - interval '12 days', '2026-12',
   now() - interval '12 days' + interval '4 hours', now() - interval '4 days', null, null, '{}'::text[]),
  -- E: kailangan ng karagdagang impormasyon (naka-pause ang bilang)
  ('BRG-100005-DEME', 'clearance', 'Grace Villanueva', 'Purok 2, Barangay Poblacion', '09171234505',
   'For an ID application', 'needs_info', null,
   now() - interval '6 days', now() - interval '6 days', '2026-12',
   now() - interval '6 days' + interval '6 hours', now() + interval '2 days',
   now() - interval '6 days' + interval '8 hours', 2, array['proof_of_address']),
  -- F: bagong submit
  ('BRG-100006-DEMF', 'business', 'Paolo Navarro', 'Purok 4, Barangay Poblacion', '09171234506',
   'For opening a sari-sari store', 'submitted', null,
   now() - interval '4 hours', now() - interval '4 hours', '2026-12',
   null, null, null, null, '{}'::text[]),
  -- G: hindi naaprubahan
  ('BRG-100007-DEMG', 'residency', 'Rosa Aquino', 'Purok 6, Barangay Poblacion', '09171234507',
   'For school enrollment', 'rejected', null,
   now() - interval '7 days', now() - interval '7 days', '2026-12',
   now() - interval '7 days' + interval '5 hours', now() - interval '4 days', null, null, '{}'::text[]),
  -- H: sinusuri, malapit nang lumampas
  ('BRG-100008-DEMH', 'clearance', 'Miguel Torres', 'Purok 8, Barangay Poblacion', '09171234508',
   'For a job application', 'under_review', null,
   now() - interval '3 days', now() - interval '3 days', '2026-12',
   now() - interval '3 days' + interval '6 hours', now() + interval '1 day', null, null, '{}'::text[]),
  -- I: bagong submit ng demo resident
  ('BRG-100009-DEMI', 'clearance', 'Maria Santos', 'Purok 3, Barangay Poblacion', '09171234509',
   'For a business permit requirement', 'submitted', (select id from auth.users where email = 'demo.resident@gmail.com'),
   now() - interval '1 day', now() - interval '1 day', '2026-12',
   null, null, null, null, '{}'::text[]);

-- 2. Bayad, pickup, sertipiko, at release
-- A: bayad na, naibigay na
update public.requests set
  payment_status = 'paid', amount_paid = 50.00, receipt_no = '0012301',
  paid_at = created_at + interval '40 hours', payment_by_name = 'Demo Staff',
  pickup_date = (now() - interval '5 days')::date, pickup_note = '8 AM to 5 PM. Bring your original valid ID.',
  certificate_code = 'A1B2C3D4E5F6', issued_at = created_at + interval '48 hours', issued_by_name = 'Demo Staff',
  released_at = created_at + interval '72 hours', released_to = 'Ana Reyes', released_to_type = 'resident',
  released_id_checked = true, released_by_name = 'Demo Staff'
where reference_no = 'BRG-100001-DEMA';

-- B: bayad na, may petsa ng pickup bukas, may sertipiko
update public.requests set
  payment_status = 'paid', amount_paid = 30.00, receipt_no = '0012308',
  paid_at = created_at + interval '25 hours', payment_by_name = 'Demo Staff',
  pickup_date = (now() + interval '1 day')::date, pickup_note = '8 AM to 5 PM. Bring your original valid ID.',
  certificate_code = '9F8E7D6C5B4A', issued_at = created_at + interval '28 hours', issued_by_name = 'Demo Staff'
where reference_no = 'BRG-100002-DEMB';

-- 3. Kasaysayan ng status (may petsa at may kung sino)
with data(ref, status, comment, hours, action, by_staff) as (
  values
    ('BRG-100001-DEMA', 'submitted',        null,                                                                       0,  'submitted',     false),
    ('BRG-100001-DEMA', 'under_review',     null,                                                                       6,  'status_change', true),
    ('BRG-100001-DEMA', 'approved',         null,                                                                       24, 'status_change', true),
    ('BRG-100001-DEMA', 'ready_for_pickup', 'You can pick it up at the barangay hall, 8 AM to 5 PM.',                   50, 'status_change', true),
    ('BRG-100001-DEMA', 'released',         null,                                                                       72, 'status_change', true),
    ('BRG-100002-DEMB', 'submitted',        null,                                                                       0,  'submitted',     false),
    ('BRG-100002-DEMB', 'under_review',     null,                                                                       5,  'status_change', true),
    ('BRG-100002-DEMB', 'approved',         null,                                                                       20, 'status_change', true),
    ('BRG-100002-DEMB', 'ready_for_pickup', 'Your document is ready. Please bring your original valid ID.',             30, 'status_change', true),
    ('BRG-100003-DEMC', 'submitted',        null,                                                                       0,  'submitted',     false),
    ('BRG-100003-DEMC', 'under_review',     null,                                                                       8,  'status_change', true),
    ('BRG-100003-DEMC', 'approved',         null,                                                                       28, 'status_change', true),
    ('BRG-100004-DEMD', 'submitted',        null,                                                                       0,  'submitted',     false),
    ('BRG-100004-DEMD', 'under_review',     null,                                                                       4,  'status_change', true),
    ('BRG-100005-DEME', 'submitted',        null,                                                                       0,  'submitted',     false),
    ('BRG-100005-DEME', 'under_review',     null,                                                                       6,  'status_change', true),
    ('BRG-100005-DEME', 'needs_info',       'Please upload a clear photo of a utility bill as proof of address.',       8,  'status_change', true),
    ('BRG-100006-DEMF', 'submitted',        null,                                                                       0,  'submitted',     false),
    ('BRG-100007-DEMG', 'submitted',        null,                                                                       0,  'submitted',     false),
    ('BRG-100007-DEMG', 'under_review',     null,                                                                       5,  'status_change', true),
    ('BRG-100007-DEMG', 'rejected',         'The ID you provided has expired. Please apply again with a valid ID.',     20, 'status_change', true),
    ('BRG-100008-DEMH', 'submitted',        null,                                                                       0,  'submitted',     false),
    ('BRG-100008-DEMH', 'under_review',     null,                                                                       6,  'status_change', true),
    ('BRG-100009-DEMI', 'submitted',        null,                                                                       0,  'submitted',     false)
)
insert into public.request_history
  (request_id, status, comment, actor_id, actor_name, actor_role, action, created_at)
select
  r.id, d.status, d.comment,
  case when d.by_staff then (select id from auth.users where email = 'demo.staff@gmail.com') end,
  case when d.by_staff then 'Demo Staff' end,
  case when d.by_staff then 'staff' end,
  d.action,
  r.created_at + make_interval(hours => d.hours)
from data d
join public.requests r on r.reference_no = d.ref;

-- 4. Mga aksyon sa bayad, pickup, at sertipiko (para sa Activity log ng staff)
with data(ref, action, detail, hours) as (
  values
    ('BRG-100001-DEMA', 'payment_paid',       'PHP 50.00, receipt 0012301',                            40),
    ('BRG-100001-DEMA', 'pickup_set',         'date pickup, 8 AM to 5 PM. Bring your original valid ID.', 45),
    ('BRG-100001-DEMA', 'certificate_issued', null,                                                    48),
    ('BRG-100002-DEMB', 'payment_paid',       'PHP 30.00, receipt 0012308',                            25),
    ('BRG-100002-DEMB', 'pickup_set',         'date pickup, 8 AM to 5 PM. Bring your original valid ID.', 27),
    ('BRG-100002-DEMB', 'certificate_issued', null,                                                    28)
)
insert into public.request_events (request_id, action, detail, actor_name, actor_role, created_at)
select r.id, d.action, d.detail, 'Demo Staff', 'staff', r.created_at + make_interval(hours => d.hours)
from data d
join public.requests r on r.reference_no = d.ref;

-- Ibalik sa normal ang trigger
select set_config('app.skip_history_log', '', false);

-- Buod
select status, count(*) as bilang from public.requests group by status order by status;

-- Para subukan ang pag-verify ng sertipiko:
--   /verify/BRG-100001-DEMA?c=A1B2C3D4E5F6   (balido; naibigay na)
--   /verify/BRG-100002-DEMB?c=9F8E7D6C5B4A   (balido; handa nang kunin)
