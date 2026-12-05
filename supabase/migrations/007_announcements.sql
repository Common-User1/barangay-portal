-- Mga abiso ng barangay: publiko ang nakakabasa ng nailathala,
-- staff lang ang nakakagawa, nakakapag-edit, at nakakapagbura.
create table public.announcements (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 3 and 100),
  body text not null check (char_length(body) between 5 and 500),
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  created_by uuid references auth.users(id) on delete set null default auth.uid()
);

alter table public.announcements enable row level security;

create policy "Public can read published announcements"
  on public.announcements for select
  to anon, authenticated
  using (is_published);

create policy "Staff can read all announcements"
  on public.announcements for select
  to authenticated
  using (public.is_staff());

create policy "Staff can create announcements"
  on public.announcements for insert
  to authenticated
  with check (public.is_staff());

create policy "Staff can update announcements"
  on public.announcements for update
  to authenticated
  using (public.is_staff())
  with check (public.is_staff());

create policy "Staff can delete announcements"
  on public.announcements for delete
  to authenticated
  using (public.is_staff());

grant select on public.announcements to anon, authenticated;
grant insert, update, delete on public.announcements to authenticated;
