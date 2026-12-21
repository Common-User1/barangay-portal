-- WP-4: bayad, pickup, at release.
-- Ligtas itong patakbuhin nang ilang beses.

-- 1. Mga column ng bayad, pickup, at release
alter table public.requests
  add column if not exists payment_status text not null default 'unpaid'
    check (payment_status in ('unpaid', 'paid', 'waived')),
  add column if not exists amount_paid numeric(10, 2),
  add column if not exists receipt_no text,
  add column if not exists payment_note text,
  add column if not exists paid_at timestamptz,
  add column if not exists payment_by_name text,
  add column if not exists pickup_date date,
  add column if not exists pickup_note text,
  add column if not exists released_at timestamptz,
  add column if not exists released_to text,
  add column if not exists released_to_type text
    check (released_to_type in ('resident', 'representative')),
  add column if not exists released_id_checked boolean,
  add column if not exists released_note text,
  add column if not exists released_by_name text;

-- 2. Talaan ng mga aksyon na hindi pagpapalit ng status (bayad, pickup).
--    Hiwalay ito sa request_history para hindi lumabas sa timeline na nakikita ng residente.
create table if not exists public.request_events (
  id uuid primary key default gen_random_uuid(),
  request_id uuid not null references public.requests(id) on delete cascade,
  action text not null,
  detail text,
  actor_id uuid references auth.users(id) on delete set null,
  actor_name text,
  actor_role text,
  created_at timestamptz not null default now()
);

create index if not exists request_events_request_id_idx
  on public.request_events (request_id);

alter table public.request_events enable row level security;

drop policy if exists "Staff can read request events" on public.request_events;
create policy "Staff can read request events"
  on public.request_events for select
  to authenticated
  using (public.is_staff());

grant select on public.request_events to authenticated;

create or replace function public._log_event(
  p_request_id uuid,
  p_action text,
  p_detail text default null
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_name text;
  v_role text;
begin
  select full_name, role into v_name, v_role
  from public.profiles where id = (select auth.uid());

  insert into public.request_events
    (request_id, action, detail, actor_id, actor_name, actor_role)
  values
    (p_request_id, p_action, p_detail, (select auth.uid()), v_name, v_role);
end;
$$;

revoke execute on function public._log_event(uuid, text, text) from public, anon, authenticated;

-- 3. Pagtatala ng bayad
create or replace function public.record_payment(
  p_request_id uuid,
  p_status text,
  p_amount numeric default null,
  p_receipt_no text default null,
  p_note text default null
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_req public.requests%rowtype;
  v_fee numeric;
  v_receipt text := nullif(trim(coalesce(p_receipt_no, '')), '');
  v_note text := left(nullif(trim(coalesce(p_note, '')), ''), 300);
  v_name text;
  v_detail text;
begin
  if not public.is_staff() then
    raise exception 'Not allowed' using errcode = '42501';
  end if;

  select * into v_req from public.requests where id = p_request_id for update;
  if not found then
    raise exception 'Request not found' using errcode = 'P0002';
  end if;

  if v_req.status not in ('under_review', 'approved', 'ready_for_pickup') then
    raise exception 'Payment cannot be changed at this stage' using errcode = '55000';
  end if;

  select fee into v_fee from public.document_types where id = v_req.document_type_id;
  if coalesce(v_fee, 0) = 0 then
    raise exception 'This document is free' using errcode = '22023';
  end if;

  if p_status not in ('unpaid', 'paid', 'waived') then
    raise exception 'Invalid payment status' using errcode = '22023';
  end if;

  -- Hindi pwedeng ibalik sa unpaid kapag handa na ang dokumento
  if v_req.status = 'ready_for_pickup' and p_status = 'unpaid' then
    raise exception 'Payment cannot be changed at this stage' using errcode = '55000';
  end if;

  if p_status = 'paid' then
    if p_amount is null or p_amount <= 0 or p_amount > 100000 then
      raise exception 'Enter the amount received' using errcode = '22023';
    end if;
    if v_receipt is null or char_length(v_receipt) > 50 then
      raise exception 'Enter the receipt number' using errcode = '22023';
    end if;
    v_detail := 'PHP ' || to_char(round(p_amount, 2), 'FM999990.00') || ', receipt ' || v_receipt;
  elsif p_status = 'waived' then
    if v_note is null then
      raise exception 'Enter the reason for the waiver' using errcode = '22023';
    end if;
    v_detail := v_note;
  end if;

  select full_name into v_name from public.profiles where id = (select auth.uid());

  update public.requests
  set payment_status = p_status,
      amount_paid = case when p_status = 'paid' then round(p_amount, 2) else null end,
      receipt_no = case when p_status = 'paid' then v_receipt else null end,
      payment_note = case when p_status in ('paid', 'waived') then v_note else null end,
      paid_at = case when p_status in ('paid', 'waived') then now() else null end,
      payment_by_name = v_name
  where id = p_request_id;

  perform public._log_event(p_request_id, 'payment_' || p_status, v_detail);
end;
$$;

revoke execute on function public.record_payment(uuid, text, numeric, text, text) from public, anon;
grant execute on function public.record_payment(uuid, text, numeric, text, text) to authenticated;

-- 4. Pickup: petsa at tala para sa residente
create or replace function public.set_pickup(
  p_request_id uuid,
  p_date date,
  p_note text default null
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_req public.requests%rowtype;
  v_note text := left(nullif(trim(coalesce(p_note, '')), ''), 300);
begin
  if not public.is_staff() then
    raise exception 'Not allowed' using errcode = '42501';
  end if;

  select * into v_req from public.requests where id = p_request_id for update;
  if not found then
    raise exception 'Request not found' using errcode = 'P0002';
  end if;

  if v_req.status not in ('approved', 'ready_for_pickup') then
    raise exception 'Pickup details can only be set after approval' using errcode = '55000';
  end if;

  if p_date is null or p_date < (now() at time zone 'Asia/Manila')::date then
    raise exception 'Choose a pickup date that is today or later' using errcode = '22023';
  end if;

  update public.requests
  set pickup_date = p_date, pickup_note = v_note
  where id = p_request_id;

  perform public._log_event(
    p_request_id, 'pickup_set',
    'date ' || p_date::text || coalesce(', ' || v_note, '')
  );
end;
$$;

revoke execute on function public.set_pickup(uuid, date, text) from public, anon;
grant execute on function public.set_pickup(uuid, date, text) to authenticated;

-- 5. Pagpapalit ng status: bago maging "ready for pickup", kailangan ng bayad (kung may bayad) at petsa ng pickup.
--    Ang "released" ay hindi na dito; sa release_request na lang.
create or replace function public.transition_request(
  p_request_id uuid,
  p_to text,
  p_comment text default null,
  p_requirements text[] default null
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_req public.requests%rowtype;
  v_comment text := nullif(trim(coalesce(p_comment, '')), '');
  v_allowed boolean;
  v_actor_name text;
  v_actor_role text;
  v_keys text[];
  v_fee numeric;
begin
  if not public.is_staff() then
    raise exception 'Not allowed' using errcode = '42501';
  end if;

  select * into v_req from public.requests where id = p_request_id for update;
  if not found then
    raise exception 'Request not found' using errcode = 'P0002';
  end if;

  v_allowed := case v_req.status
    when 'submitted' then p_to in ('under_review', 'needs_info', 'rejected')
    when 'under_review' then p_to in ('approved', 'needs_info', 'rejected')
    when 'needs_info' then p_to in ('under_review', 'rejected')
    when 'approved' then p_to in ('ready_for_pickup', 'rejected')
    else false
  end;

  if not v_allowed then
    raise exception 'Invalid status change from % to %', v_req.status, p_to
      using errcode = '23514';
  end if;

  if p_to in ('needs_info', 'rejected') and v_comment is null then
    raise exception 'A comment is required' using errcode = '22023';
  end if;

  if p_to = 'needs_info' then
    v_keys := coalesce(p_requirements, '{}');

    if cardinality(v_keys) = 0 then
      raise exception 'Select at least one item' using errcode = '22023';
    end if;

    if exists (
      select 1 from unnest(v_keys) k
      where not exists (
        select 1 from public.document_requirements dr
        where dr.document_type_id = v_req.document_type_id
          and dr.requirement_key = k
          and dr.mode = 'upload'
      )
    ) then
      raise exception 'Unknown requirement' using errcode = '22023';
    end if;
  end if;

  if p_to = 'approved'
     and exists (select 1 from public.request_documents where request_id = p_request_id) then
    if exists (
      select 1 from public.document_requirements dr
      where dr.document_type_id = v_req.document_type_id
        and dr.mode = 'upload'
        and dr.is_required
        and not exists (
          select 1 from public.request_documents d
          where d.request_id = p_request_id
            and d.requirement_key = dr.requirement_key
            and d.review_status = 'accepted'
        )
    ) then
      raise exception 'All required files must be accepted first' using errcode = '55000';
    end if;
  end if;

  if p_to = 'ready_for_pickup' then
    select fee into v_fee from public.document_types where id = v_req.document_type_id;

    if coalesce(v_fee, 0) > 0 and v_req.payment_status not in ('paid', 'waived') then
      raise exception 'Payment must be recorded first' using errcode = '55000';
    end if;

    if v_req.pickup_date is null then
      raise exception 'Set the pickup date first' using errcode = '55000';
    end if;
  end if;

  select full_name, role into v_actor_name, v_actor_role
  from public.profiles where id = (select auth.uid());

  perform public._apply_transition(
    p_request_id, p_to, v_comment, (select auth.uid()), v_actor_name, v_actor_role, v_keys
  );
end;
$$;

revoke execute on function public.transition_request(uuid, text, text, text[]) from public, anon;
grant execute on function public.transition_request(uuid, text, text, text[]) to authenticated;

-- 6. Release: sino ang kumuha, at kumpirmasyon na may sinuring ID
create or replace function public.release_request(
  p_request_id uuid,
  p_claimant_name text,
  p_claimant_type text,
  p_id_checked boolean,
  p_note text default null
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_req public.requests%rowtype;
  v_name text := trim(coalesce(p_claimant_name, ''));
  v_note text := left(nullif(trim(coalesce(p_note, '')), ''), 300);
  v_actor_name text;
  v_actor_role text;
begin
  if not public.is_staff() then
    raise exception 'Not allowed' using errcode = '42501';
  end if;

  select * into v_req from public.requests where id = p_request_id for update;
  if not found then
    raise exception 'Request not found' using errcode = 'P0002';
  end if;

  if v_req.status <> 'ready_for_pickup' then
    raise exception 'Invalid status change from % to released', v_req.status
      using errcode = '23514';
  end if;

  if char_length(v_name) not between 2 and 100 then
    raise exception 'Enter the name of the person claiming' using errcode = '22023';
  end if;

  if p_claimant_type not in ('resident', 'representative') then
    raise exception 'Invalid claimant type' using errcode = '22023';
  end if;

  if p_id_checked is not true then
    raise exception 'Confirm that a valid ID was checked' using errcode = '22023';
  end if;

  select full_name, role into v_actor_name, v_actor_role
  from public.profiles where id = (select auth.uid());

  perform public._apply_transition(
    p_request_id, 'released', null, (select auth.uid()), v_actor_name, v_actor_role, null
  );

  update public.requests
  set released_at = now(),
      released_to = v_name,
      released_to_type = p_claimant_type,
      released_id_checked = true,
      released_note = v_note,
      released_by_name = v_actor_name
  where id = p_request_id;
end;
$$;

revoke execute on function public.release_request(uuid, text, text, boolean, text) from public, anon;
grant execute on function public.release_request(uuid, text, text, boolean, text) to authenticated;

-- 7. Para sa residente: bayad at pickup, limitado lang (walang resibo, halaga, o pangalan ng staff)
create or replace function public.get_pickup_info(p_reference_no text)
returns json
language sql
stable
security definer
set search_path = ''
as $$
  select json_build_object(
    'fee', d.fee,
    'payment_status', r.payment_status,
    'pickup_date', case when r.status in ('approved', 'ready_for_pickup', 'released') then r.pickup_date end,
    'pickup_note', case when r.status in ('approved', 'ready_for_pickup') then r.pickup_note end,
    'released_at', r.released_at
  )
  from public.requests r
  join public.document_types d on d.id = r.document_type_id
  where r.reference_no = upper(trim(coalesce(p_reference_no, '')));
$$;

grant execute on function public.get_pickup_info(text) to anon, authenticated;
