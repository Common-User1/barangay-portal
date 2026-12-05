-- Iugnay ang request sa account ng residente.
-- Opsyonal ito: puwede pa ring mag-request ang bisita nang walang account.
alter table public.requests
  add column if not exists user_id uuid references auth.users(id) on delete set null;

create index if not exists requests_user_id_idx on public.requests (user_id);

-- Palitan ang patakaran sa pag-insert:
-- ang user_id ay dapat walang laman, o kapareho ng naka-login na user.
drop policy if exists "Public can create requests" on public.requests;

create policy "Public can create requests"
  on public.requests for insert
  to anon, authenticated
  with check (
    status = 'submitted'
    and (user_id is null or user_id = (select auth.uid()))
  );

-- Makikita ng residente ang sarili niyang mga request lang.
create policy "Residents can read own requests"
  on public.requests for select
  to authenticated
  using (user_id = (select auth.uid()));
