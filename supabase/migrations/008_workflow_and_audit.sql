-- WP-1: Workflow at audit
-- Mga bagong status, talaan kung sino ang gumawa ng aksyon, at due date ayon sa working days.

-- 1. Bagong status: needs_info at released
alter table public.requests drop constraint if exists requests_status_check;
alter table public.requests
  add constraint requests_status_check
  check (status in ('submitted','under_review','needs_info','approved','ready_for_pickup','released','rejected'));

-- 2. Oras ng pagproseso kada uri ng dokumento (working days)
alter table public.document_types
  add column if not exists processing_days integer not null default 3
  check (processing_days between 1 and 30);

-- 3. Mga field ng processing clock
alter table public.requests
  add column if not exists sla_started_at timestamptz,
  add column if not exists due_at timestamptz,
  add column if not exists sla_paused_at timestamptz,
  add column if not exists sla_remaining_days integer;

-- 4. Talaan ng aktibidad: sino ang gumawa ng aksyon
alter table public.request_history
  add column if not exists actor_id uuid references auth.users(id) on delete set null,
  add column if not exists actor_name text,
  add column if not exists actor_role text,
  add column if not exists action text not null default 'status_change';

update public.request_history set action = 'submitted' where status = 'submitted';

-- 5. Working days (Sabado at Linggo ay hindi binibilang; oras sa Pilipinas)
create or replace function public.add_working_days(p_from timestamptz, p_days integer)
returns timestamptz
language plpgsql
stable
set search_path = ''
as $$
declare
  d date := (p_from at time zone 'Asia/Manila')::date;
  remaining integer := p_days;
begin
  while remaining > 0 loop
    d := d + 1;
    if extract(isodow from d) < 6 then
      remaining := remaining - 1;
    end if;
  end loop;
  -- Hanggang katapusan ng araw ang takdang oras
  return ((d + time '23:59:59') at time zone 'Asia/Manila');
end;
$$;

create or replace function public.working_days_between(p_from timestamptz, p_to timestamptz)
returns integer
language plpgsql
stable
set search_path = ''
as $$
declare
  d date := (p_from at time zone 'Asia/Manila')::date;
  last_day date := (p_to at time zone 'Asia/Manila')::date;
  n integer := 0;
begin
  while d < last_day loop
    d := d + 1;
    if extract(isodow from d) < 6 then
      n := n + 1;
    end if;
  end loop;
  return n;
end;
$$;

-- 6. Ang trigger ay para na lang sa unang pagsusumite at sa direktang pag-update (halimbawa demo data).
--    Kapag ang transition_request ang gumawa ng pagbabago, ito na ang nagtatala.
create or replace function public.log_request_status()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if coalesce(current_setting('app.skip_history_log', true), '') = 'on' then
    return new;
  end if;

  if tg_op = 'INSERT' then
    insert into public.request_history (request_id, status, action)
    values (new.id, new.status, 'submitted');
  elsif new.status is distinct from old.status then
    insert into public.request_history (request_id, status, action)
    values (new.id, new.status, 'status_change');
  end if;

  return new;
end;
$$;

-- 7. Ang nag-iisang paraan para magpalit ng status: sinusuri ang mga patakaran at itinatala kung sino
create or replace function public.transition_request(
  p_request_id uuid,
  p_to text,
  p_comment text default null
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
  v_days integer;
  v_actor_name text;
  v_actor_role text;
  v_started timestamptz;
  v_due timestamptz;
  v_paused timestamptz;
  v_remaining integer;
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
    when 'ready_for_pickup' then p_to = 'released'
    else false
  end;

  if not v_allowed then
    raise exception 'Invalid status change from % to %', v_req.status, p_to
      using errcode = '23514';
  end if;

  -- Kailangan ng dahilan o mensahe para sa residente
  if p_to in ('needs_info', 'rejected') and v_comment is null then
    raise exception 'A comment is required' using errcode = '22023';
  end if;

  v_started := v_req.sla_started_at;
  v_due := v_req.due_at;
  v_paused := v_req.sla_paused_at;
  v_remaining := v_req.sla_remaining_days;

  if p_to = 'under_review' then
    if v_started is null then
      -- Magsisimula ang bilang kapag nagsimula ang pagsusuri
      select processing_days into v_days
      from public.document_types where id = v_req.document_type_id;
      v_started := now();
      v_due := public.add_working_days(now(), coalesce(v_days, 3));
    elsif v_paused is not null then
      -- Ipinagpatuloy pagkatapos maghintay sa residente: ang natirang araw ang gagamitin
      v_due := public.add_working_days(now(), coalesce(v_remaining, 0));
      v_paused := null;
      v_remaining := null;
    end if;
  elsif p_to = 'needs_info' and v_due is not null and v_paused is null then
    -- Naka-pause ang bilang habang naghihintay sa residente
    v_paused := now();
    v_remaining := public.working_days_between(now(), v_due);
  end if;

  select full_name, role into v_actor_name, v_actor_role
  from public.profiles where id = (select auth.uid());

  -- Huwag nang gumawa ng dobleng tala ang trigger
  perform set_config('app.skip_history_log', 'on', true);

  update public.requests
  set status = p_to,
      sla_started_at = v_started,
      due_at = v_due,
      sla_paused_at = v_paused,
      sla_remaining_days = v_remaining
  where id = p_request_id;

  insert into public.request_history
    (request_id, status, comment, actor_id, actor_name, actor_role, action)
  values
    (p_request_id, p_to, v_comment, (select auth.uid()), v_actor_name, v_actor_role, 'status_change');
end;
$$;

revoke execute on function public.transition_request(uuid, text, text) from public, anon;
grant execute on function public.transition_request(uuid, text, text) to authenticated;

-- 8. Ang lumang function ay sumusunod na rin sa mga patakaran (para gumana pa ang lumang bersyon ng app)
create or replace function public.update_request_status(
  p_request_id uuid,
  p_status text,
  p_comment text default null
)
returns void
language sql
security definer
set search_path = ''
as $$
  select public.transition_request(p_request_id, p_status, p_comment);
$$;

-- 9. Backfill: due date para sa mga request na kasalukuyang sinusuri o aprubado
update public.requests r
set sla_started_at = coalesce(
  (select min(h.created_at) from public.request_history h
   where h.request_id = r.id and h.status = 'under_review'),
  r.created_at)
where r.status in ('under_review', 'approved') and r.sla_started_at is null;

update public.requests r
set due_at = public.add_working_days(
  r.sla_started_at,
  coalesce((select d.processing_days from public.document_types d where d.id = r.document_type_id), 3))
where r.sla_started_at is not null and r.due_at is null;
