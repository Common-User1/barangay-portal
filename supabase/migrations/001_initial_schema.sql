create table public.document_types (
  id text primary key,
  name text not null,
  description text not null,
  fee numeric not null default 0,
  requirements text[] not null default '{}',
  is_active boolean not null default true
);

create table public.requests (
  id uuid primary key default gen_random_uuid(),
  reference_no text not null unique,
  document_type_id text not null references public.document_types(id),
  full_name text not null,
  address text not null,
  contact_number text not null,
  purpose text not null,
  status text not null default 'submitted'
    check (status in ('submitted','under_review','approved','ready_for_pickup','rejected')),
  created_at timestamptz not null default now()
);

create table public.request_history (
  id uuid primary key default gen_random_uuid(),
  request_id uuid not null references public.requests(id) on delete cascade,
  status text not null,
  comment text,
  created_at timestamptz not null default now()
);

alter table public.document_types enable row level security;
alter table public.requests enable row level security;
alter table public.request_history enable row level security;

create policy "Public can read document types"
  on public.document_types for select using (true);

create policy "Public can create requests"
  on public.requests for insert with check (status = 'submitted');

create policy "Public can create initial history"
  on public.request_history for insert with check (status = 'submitted');

insert into public.document_types (id, name, description, fee, requirements) values
  ('clearance', 'Barangay Clearance', 'Para sa trabaho, pag-aaral, o iba pang opisyal na gamit.', 50, array['Valid ID','Patunay ng address']),
  ('residency', 'Certificate of Residency', 'Patunay na nakatira ka sa barangay.', 30, array['Valid ID']),
  ('indigency', 'Certificate of Indigency', 'Para sa tulong pinansyal, medikal, o scholarship.', 0, array['Valid ID']),
  ('business', 'Barangay Business Clearance', 'Para sa pagbubukas o pag-renew ng negosyo.', 200, array['Valid ID','DTI registration','Larawan ng negosyo']);