-- WP-5: sertipiko na may QR, pag-verify, at mga setting ng barangay.
-- Ligtas itong patakbuhin nang ilang beses.

-- 1. Mga setting ng barangay (isang row lang). Mga halimbawang laman ito; palitan ng totoong datos mamaya.
create table if not exists public.barangay_settings (
  id integer primary key default 1 check (id = 1),
  barangay_name text not null,
  municipality text not null,
  province text not null,
  captain_name text not null,
  secretary_name text not null
);

insert into public.barangay_settings
  (id, barangay_name, municipality, province, captain_name, secretary_name)
values
  (1, 'Poblacion', 'Lungsod ng Halimbawa', 'Lalawigan ng Halimbawa', 'Hon. Juan Dela Cruz', 'Maria Santos')
on conflict (id) do nothing;

alter table public.barangay_settings enable row level security;

drop policy if exists "Staff can read barangay settings" on public.barangay_settings;
create policy "Staff can read barangay settings"
  on public.barangay_settings for select
  to authenticated
  using (public.is_staff());

grant select on public.barangay_settings to authenticated;

-- 2. Mga column ng sertipiko
alter table public.requests
  add column if not exists certificate_code text,
  add column if not exists issued_at timestamptz,
  add column if not exists issued_by_name text,
  add column if not exists revoked_at timestamptz,
  add column if not exists revoked_by_name text,
  add column if not exists revoked_reason text;

create unique index if not exists requests_certificate_code_key
  on public.requests (certificate_code)
  where certificate_code is not null;

-- 3. Pag-isyu ng sertipiko (isang beses lang; ang ikalawang tawag ay nagbabalik ng parehong code)
create or replace function public.issue_certificate(p_request_id uuid)
returns text
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_req public.requests%rowtype;
  v_code text;
  v_name text;
begin
  if not public.is_staff() then
    raise exception 'Not allowed' using errcode = '42501';
  end if;

  select * into v_req from public.requests where id = p_request_id for update;
  if not found then
    raise exception 'Request not found' using errcode = 'P0002';
  end if;

  if v_req.status not in ('approved', 'ready_for_pickup') then
    raise exception 'Certificate can only be issued after approval' using errcode = '55000';
  end if;

  if v_req.revoked_at is not null then
    raise exception 'Certificate was revoked' using errcode = '55000';
  end if;

  if v_req.certificate_code is not null then
    return v_req.certificate_code;
  end if;

  -- Random at mahirap hulaan: 12 titik (48 bit)
  v_code := upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 12));

  select full_name into v_name from public.profiles where id = (select auth.uid());

  update public.requests
  set certificate_code = v_code,
      issued_at = now(),
      issued_by_name = v_name
  where id = p_request_id;

  perform public._log_event(p_request_id, 'certificate_issued', null);

  return v_code;
end;
$$;

revoke execute on function public.issue_certificate(uuid) from public, anon;
grant execute on function public.issue_certificate(uuid) to authenticated;

-- 4. Pagbawi ng sertipiko (kailangan ng dahilan)
create or replace function public.revoke_certificate(p_request_id uuid, p_reason text)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_req public.requests%rowtype;
  v_reason text := left(nullif(trim(coalesce(p_reason, '')), ''), 300);
  v_name text;
begin
  if not public.is_staff() then
    raise exception 'Not allowed' using errcode = '42501';
  end if;

  if v_reason is null then
    raise exception 'A reason is required' using errcode = '22023';
  end if;

  select * into v_req from public.requests where id = p_request_id for update;
  if not found then
    raise exception 'Request not found' using errcode = 'P0002';
  end if;

  if v_req.certificate_code is null or v_req.revoked_at is not null then
    raise exception 'Nothing to revoke' using errcode = '55000';
  end if;

  select full_name into v_name from public.profiles where id = (select auth.uid());

  update public.requests
  set revoked_at = now(), revoked_by_name = v_name, revoked_reason = v_reason
  where id = p_request_id;

  perform public._log_event(p_request_id, 'certificate_revoked', v_reason);
end;
$$;

revoke execute on function public.revoke_certificate(uuid, text) from public, anon;
grant execute on function public.revoke_certificate(uuid, text) to authenticated;

-- 5. Pampublikong pag-verify. Kailangan ang reference number AT ang code; ang mali ay laging "not_found".
--    Ang ibinabalik ay limitado: uri ng dokumento, pangalang may takip (unang pangalan at inisyal ng apelyido),
--    petsa, at barangay. Walang address, mobile number, layunin, o dahilan ng pagbawi.
create or replace function public.verify_certificate(p_reference_no text, p_code text)
returns json
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  v_req public.requests%rowtype;
  v_doc text;
  v_set public.barangay_settings%rowtype;
  v_name text;
  v_first text;
  v_last text;
  v_masked text;
begin
  select * into v_req
  from public.requests
  where reference_no = upper(trim(coalesce(p_reference_no, '')))
    and certificate_code is not null
    and certificate_code = upper(trim(coalesce(p_code, '')));

  if not found then
    return json_build_object('status', 'not_found');
  end if;

  select name into v_doc from public.document_types where id = v_req.document_type_id;
  select * into v_set from public.barangay_settings where id = 1;

  v_name := regexp_replace(trim(v_req.full_name), '\s+', ' ', 'g');
  v_first := split_part(v_name, ' ', 1);
  v_last := (regexp_match(v_name, '(\S+)$'))[1];
  v_masked := case
    when position(' ' in v_name) > 0 then v_first || ' ' || upper(left(v_last, 1)) || '.'
    else v_first
  end;

  return json_build_object(
    'status', case
      when v_req.revoked_at is not null or v_req.status = 'rejected' then 'revoked'
      else 'valid'
    end,
    'reference_no', v_req.reference_no,
    'document_name', v_doc,
    'holder', v_masked,
    'issued_at', v_req.issued_at,
    'revoked_at', v_req.revoked_at,
    'barangay', v_set.barangay_name,
    'municipality', v_set.municipality,
    'province', v_set.province
  );
end;
$$;

grant execute on function public.verify_certificate(text, text) to anon, authenticated;

-- 6. Pagpapalit ng status: bago "ready for pickup", kailangan din ng naka-isyung sertipiko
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

    if v_req.certificate_code is null or v_req.revoked_at is not null then
      raise exception 'Issue the certificate first' using errcode = '55000';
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
