-- 1. Profile ng bawat user (may role)
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  role text not null default 'resident'
    check (role in ('resident', 'staff', 'admin')),
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

-- Awtomatikong gumawa ng profile kapag may nag-register
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'full_name', ''));
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- 2. Tagasuri kung staff o admin ang kasalukuyang user
create or replace function public.is_staff()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.profiles
    where id = (select auth.uid())
      and role in ('staff', 'admin')
  );
$$;

grant execute on function public.is_staff() to authenticated;

-- 3. Profile: sariling profile lang ang mababasa, at walang update
create policy "Users can read own profile"
  on public.profiles for select
  to authenticated
  using (id = (select auth.uid()));

grant select on public.profiles to authenticated;

-- 4. Staff: makita ang lahat ng request at mabago ang status
create policy "Staff can read all requests"
  on public.requests for select
  to authenticated
  using (public.is_staff());

create policy "Staff can update requests"
  on public.requests for update
  to authenticated
  using (public.is_staff())
  with check (public.is_staff());

create policy "Staff can read request history"
  on public.request_history for select
  to authenticated
  using (public.is_staff());

grant update on public.requests to authenticated;