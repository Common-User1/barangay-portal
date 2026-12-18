-- WP-3a (Spike S-1): mga requirement ng dokumento at pribadong storage para sa mga upload.
-- Nagdaragdag lang ito; hindi nito binabago ang kasalukuyang gawi ng app.

-- 1. Mga requirement kada uri ng dokumento
create table if not exists public.document_requirements (
  id uuid primary key default gen_random_uuid(),
  document_type_id text not null references public.document_types(id) on delete cascade,
  requirement_key text not null,
  mode text not null check (mode in ('upload', 'in_person')),
  is_required boolean not null default true,
  sort_order integer not null default 0,
  unique (document_type_id, requirement_key)
);

alter table public.document_requirements enable row level security;

drop policy if exists "Anyone can read document requirements" on public.document_requirements;
create policy "Anyone can read document requirements"
  on public.document_requirements for select
  to anon, authenticated
  using (true);

grant select on public.document_requirements to anon, authenticated;

insert into public.document_requirements
  (document_type_id, requirement_key, mode, is_required, sort_order)
values
  ('clearance', 'valid_id',            'upload',    true, 1),
  ('clearance', 'proof_of_address',    'upload',    true, 2),
  ('clearance', 'original_id',         'in_person', true, 3),
  ('residency', 'valid_id',            'upload',    true, 1),
  ('indigency', 'valid_id',            'upload',    true, 1),
  ('business',  'valid_id',            'upload',    true, 1),
  ('business',  'dti_registration',    'upload',    true, 2),
  ('business',  'business_photo',      'upload',    true, 3),
  ('business',  'original_id',         'in_person', true, 4)
on conflict (document_type_id, requirement_key) do nothing;

-- 2. Mga file na naka-attach sa request (ang mga row ay gagawin ng function sa susunod na bahagi)
create table if not exists public.request_documents (
  id uuid primary key default gen_random_uuid(),
  request_id uuid not null references public.requests(id) on delete cascade,
  requirement_key text not null,
  file_path text not null unique,
  file_name text not null,
  mime_type text not null,
  size_bytes integer not null check (size_bytes > 0),
  review_status text not null default 'pending'
    check (review_status in ('pending', 'accepted', 'rejected')),
  review_note text,
  reviewed_by uuid references auth.users(id) on delete set null,
  reviewed_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists request_documents_request_id_idx
  on public.request_documents (request_id);

alter table public.request_documents enable row level security;

drop policy if exists "Staff can read request documents" on public.request_documents;
create policy "Staff can read request documents"
  on public.request_documents for select
  to authenticated
  using (public.is_staff());

drop policy if exists "Owners can read their request documents" on public.request_documents;
create policy "Owners can read their request documents"
  on public.request_documents for select
  to authenticated
  using (
    exists (
      select 1 from public.requests r
      where r.id = request_documents.request_id
        and r.user_id = (select auth.uid())
    )
  );

grant select on public.request_documents to authenticated;

-- 3. Pribadong bucket: hanggang 5 MB, JPG, PNG, o PDF lang
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'request-attachments',
  'request-attachments',
  false,
  5242880,
  array['image/jpeg', 'image/png', 'application/pdf']
)
on conflict (id) do update
set public = false,
    file_size_limit = 5242880,
    allowed_mime_types = array['image/jpeg', 'image/png', 'application/pdf'];

-- 4. Mga patakaran sa storage.objects
-- a) Sinuman ay pwedeng mag-upload, pero sa incoming/<uuid>/ lang. Hindi siya makakabasa, makakalista,
--    makakapalit, o makakabura (walang select, update, o delete na patakaran para sa kanila).
drop policy if exists "Anyone can upload to the incoming area" on storage.objects;
create policy "Anyone can upload to the incoming area"
  on storage.objects for insert
  to anon, authenticated
  with check (
    bucket_id = 'request-attachments'
    and (storage.foldername(name))[1] = 'incoming'
    and (storage.foldername(name))[2] ~ '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
    and array_length(storage.foldername(name), 1) = 2
  );

-- b) Staff at admin ay nakakabasa ng lahat
drop policy if exists "Staff can read request attachments" on storage.objects;
create policy "Staff can read request attachments"
  on storage.objects for select
  to authenticated
  using (bucket_id = 'request-attachments' and public.is_staff());

-- c) Ang may-ari (naka-login) ay nakakabasa ng sarili niyang mga file
drop policy if exists "Owners can read their attachments" on storage.objects;
create policy "Owners can read their attachments"
  on storage.objects for select
  to authenticated
  using (
    bucket_id = 'request-attachments'
    and exists (
      select 1
      from public.request_documents d
      join public.requests r on r.id = d.request_id
      where d.file_path = storage.objects.name
        and r.user_id = (select auth.uid())
    )
  );
