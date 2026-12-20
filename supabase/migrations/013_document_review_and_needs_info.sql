-- WP-3c: pagsusuri ng staff sa mga file, paghingi ng kulang na file, at pagtugon ng residente.
-- Ligtas itong patakbuhin nang ilang beses (create or replace / if not exists).

-- 1. Mga bagong column
alter table public.request_documents
  add column if not exists reviewed_by_name text;

alter table public.requests
  add column if not exists needs_info_keys text[] not null default '{}',
  add column if not exists attach_fail_count integer not null default 0,
  add column if not exists attach_locked_until timestamptz;

-- 2. Panloob na tagapagpalit ng status (ginagamit ng staff at ng pagtugon ng residente).
--    Hindi ito pwedeng tawagin ng browser; ang ibang function lang ang tumatawag.
create or replace function public._apply_transition(
  p_request_id uuid,
  p_to text,
  p_comment text,
  p_actor_id uuid,
  p_actor_name text,
  p_actor_role text,
  p_keys text[] default null,
  p_action text default 'status_change'
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_req public.requests%rowtype;
  v_days integer;
  v_started timestamptz;
  v_due timestamptz;
  v_paused timestamptz;
  v_remaining integer;
begin
  select * into v_req from public.requests where id = p_request_id for update;

  v_started := v_req.sla_started_at;
  v_due := v_req.due_at;
  v_paused := v_req.sla_paused_at;
  v_remaining := v_req.sla_remaining_days;

  if p_to = 'under_review' then
    if v_started is null then
      select processing_days into v_days
      from public.document_types where id = v_req.document_type_id;
      v_started := now();
      v_due := public.add_working_days(now(), coalesce(v_days, 3));
    elsif v_paused is not null then
      v_due := public.add_working_days(now(), coalesce(v_remaining, 0));
      v_paused := null;
      v_remaining := null;
    end if;
  elsif p_to = 'needs_info' and v_due is not null and v_paused is null then
    v_paused := now();
    v_remaining := public.working_days_between(now(), v_due);
  end if;

  perform set_config('app.skip_history_log', 'on', true);

  update public.requests
  set status = p_to,
      sla_started_at = v_started,
      due_at = v_due,
      sla_paused_at = v_paused,
      sla_remaining_days = v_remaining,
      needs_info_keys = case when p_to = 'needs_info' then coalesce(p_keys, '{}') else '{}' end
  where id = p_request_id;

  insert into public.request_history
    (request_id, status, comment, actor_id, actor_name, actor_role, action)
  values
    (p_request_id, p_to, nullif(trim(coalesce(p_comment, '')), ''),
     p_actor_id, p_actor_name, p_actor_role, p_action);
end;
$$;

revoke execute on function public._apply_transition(uuid, text, text, uuid, text, text, text[], text)
  from public, anon, authenticated;

-- 3. Pagpapalit ng status ng staff (may listahan ng hihilinging requirement)
drop function if exists public.transition_request(uuid, text, text);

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

  if p_to in ('needs_info', 'rejected') and v_comment is null then
    raise exception 'A comment is required' using errcode = '22023';
  end if;

  -- Sa paghingi ng impormasyon: kailangan ng kahit isang item, at galing lang sa listahan ng dokumento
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

  -- Bago mag-apruba: tanggap na dapat ang lahat ng kailangang file (kung may mga file ang request)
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

  select full_name, role into v_actor_name, v_actor_role
  from public.profiles where id = (select auth.uid());

  perform public._apply_transition(
    p_request_id, p_to, v_comment, (select auth.uid()), v_actor_name, v_actor_role, v_keys
  );
end;
$$;

revoke execute on function public.transition_request(uuid, text, text, text[]) from public, anon;
grant execute on function public.transition_request(uuid, text, text, text[]) to authenticated;

-- Ang lumang function ay patuloy na gumagana (tumatawag sa bago)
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

-- 4. Desisyon ng staff sa bawat file
create or replace function public.review_document(
  p_document_id uuid,
  p_decision text,
  p_note text default null
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_note text := nullif(trim(coalesce(p_note, '')), '');
  v_name text;
begin
  if not public.is_staff() then
    raise exception 'Not allowed' using errcode = '42501';
  end if;

  if p_decision not in ('accepted', 'rejected') then
    raise exception 'Invalid decision' using errcode = '22023';
  end if;

  if p_decision = 'rejected' and v_note is null then
    raise exception 'A note is required' using errcode = '22023';
  end if;

  select full_name into v_name from public.profiles where id = (select auth.uid());

  update public.request_documents
  set review_status = p_decision,
      review_note = v_note,
      reviewed_by = (select auth.uid()),
      reviewed_by_name = v_name,
      reviewed_at = now()
  where id = p_document_id;

  if not found then
    raise exception 'Document not found' using errcode = 'P0002';
  end if;
end;
$$;

revoke execute on function public.review_document(uuid, text, text) from public, anon;
grant execute on function public.review_document(uuid, text, text) to authenticated;

-- 5. Para sa residente: ano ang hinihiling ng barangay (mga susi lang, walang personal na datos)
create or replace function public.get_missing_requirements(p_reference_no text)
returns text[]
language sql
stable
security definer
set search_path = ''
as $$
  select coalesce(
    (select r.needs_info_keys
     from public.requests r
     where r.reference_no = upper(trim(p_reference_no))
       and r.status = 'needs_info'),
    '{}'::text[]
  );
$$;

grant execute on function public.get_missing_requirements(text) to anon, authenticated;

-- 6. Pagtugon ng residente: mag-upload ng mga hiniling na file at bumalik sa pagsusuri.
--    Kailangan ang reference number at ang mobile number (maliban kung ang naka-login ay ang may-ari).
--    Ang mali ay binibilang; pagkatapos ng 5 mali, naka-lock nang isang oras.
--    Nagbabalik ng 'ok', 'denied', 'locked', o 'not_needed'.
create or replace function public.attach_documents(
  p_reference_no text,
  p_contact_number text,
  p_upload_session uuid,
  p_files jsonb
)
returns text
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_req public.requests%rowtype;
  v_owner boolean;
  v_file jsonb;
  v_key text;
  v_count integer;
begin
  select * into v_req
  from public.requests
  where reference_no = upper(trim(coalesce(p_reference_no, '')))
  for update;

  -- Hindi ibinubunyag kung may ganitong reference
  if not found then
    return 'denied';
  end if;

  if v_req.attach_locked_until is not null and v_req.attach_locked_until > now() then
    return 'locked';
  end if;

  v_owner := v_req.user_id is not null and v_req.user_id = (select auth.uid());

  if not v_owner
     and trim(coalesce(p_contact_number, '')) is distinct from v_req.contact_number then
    update public.requests
    set attach_fail_count = attach_fail_count + 1,
        attach_locked_until = case
          when attach_fail_count + 1 >= 5 then now() + interval '1 hour'
          else attach_locked_until
        end
    where id = v_req.id;
    -- Hindi nag-raise: para manatili ang pagbilang ng mali
    return 'denied';
  end if;

  if v_req.status <> 'needs_info' then
    return 'not_needed';
  end if;

  if p_files is null
     or jsonb_typeof(p_files) <> 'array'
     or jsonb_array_length(p_files) = 0
     or jsonb_array_length(p_files) > 20 then
    raise exception 'Invalid files' using errcode = '22023';
  end if;

  for v_file in select value from jsonb_array_elements(p_files) loop
    if not ((v_file ->> 'requirement_key') = any (v_req.needs_info_keys)) then
      raise exception 'Unknown requirement' using errcode = '22023';
    end if;

    if p_upload_session is null
       or coalesce(v_file ->> 'path', '') !~ ('^incoming/' || p_upload_session::text || '/[^/]+$') then
      raise exception 'Invalid file path' using errcode = '22023';
    end if;

    if not exists (
      select 1 from storage.objects
      where bucket_id = 'request-attachments' and name = v_file ->> 'path'
    ) then
      raise exception 'File not found' using errcode = '22023';
    end if;
  end loop;

  -- Bawat hiniling na item ay dapat may bagong file
  foreach v_key in array v_req.needs_info_keys loop
    select count(*) into v_count
    from jsonb_array_elements(p_files) f
    where f ->> 'requirement_key' = v_key;

    if v_count = 0 then
      raise exception 'Missing requirement: %', v_key using errcode = '23502';
    end if;

    if v_count > 3 then
      raise exception 'Too many files' using errcode = '22023';
    end if;
  end loop;

  insert into public.request_documents
    (request_id, requirement_key, file_path, file_name, mime_type, size_bytes)
  select
    v_req.id,
    f ->> 'requirement_key',
    f ->> 'path',
    left(regexp_replace(coalesce(nullif(f ->> 'name', ''), 'file'), '[^[:alnum:] ._()-]', '_', 'g'), 120),
    coalesce(o.metadata ->> 'mimetype', 'application/octet-stream'),
    greatest(coalesce((o.metadata ->> 'size')::integer, 1), 1)
  from jsonb_array_elements(p_files) f
  join storage.objects o
    on o.bucket_id = 'request-attachments' and o.name = f ->> 'path';

  update public.requests
  set attach_fail_count = 0, attach_locked_until = null
  where id = v_req.id;

  -- Awtomatikong bumalik sa pagsusuri; ang pag-pause ng bilang ay ipinagpapatuloy
  perform public._apply_transition(
    v_req.id, 'under_review', null, null, null, 'resident', null, 'resident_upload'
  );

  return 'ok';
end;
$$;

grant execute on function public.attach_documents(text, text, uuid, jsonb) to anon, authenticated;
