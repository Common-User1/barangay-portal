-- WP-2: Privacy at proteksyon laban sa abuso
-- Ang pagsusumite ng request ay dadaan na sa submit_request: sinusuri ang consent, honeypot,
-- haba ng mga field, at limitasyon kada mobile number kada 24 oras.
-- Ligtas itong patakbuhin bago i-deploy ang bagong app (hindi nito binabago ang kasalukuyang pagsusumite).

alter table public.requests
  add column if not exists consent_at timestamptz,
  add column if not exists consent_version text;

create or replace function public.submit_request(
  p_document_type_id text,
  p_full_name text,
  p_address text,
  p_contact_number text,
  p_purpose text,
  p_consent boolean,
  p_consent_version text default null,
  p_website text default null
)
returns text
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_name text := trim(coalesce(p_full_name, ''));
  v_address text := trim(coalesce(p_address, ''));
  v_contact text := trim(coalesce(p_contact_number, ''));
  v_purpose text := trim(coalesce(p_purpose, ''));
  v_recent integer;
  v_ref text;
  v_attempt integer := 0;
begin
  -- Honeypot: ang tunay na tao ay hindi pinupunan ang nakatagong field.
  -- Kunwaring matagumpay para hindi malaman ng bot, pero walang sine-save.
  if nullif(trim(coalesce(p_website, '')), '') is not null then
    return 'BRG-000000-0000';
  end if;

  if p_consent is not true then
    raise exception 'Consent is required' using errcode = '22023';
  end if;

  if char_length(v_name) not between 2 and 100
     or char_length(v_address) not between 5 and 200
     or char_length(v_purpose) not between 5 and 300
     or v_contact !~ '^09[0-9]{9}$' then
    raise exception 'Invalid request details' using errcode = '22023';
  end if;

  if not exists (
    select 1 from public.document_types
    where id = p_document_type_id and is_active
  ) then
    raise exception 'Unknown document type' using errcode = '22023';
  end if;

  -- Hanggang 5 request kada mobile number kada 24 oras
  select count(*) into v_recent
  from public.requests
  where contact_number = v_contact
    and created_at > now() - interval '24 hours';

  if v_recent >= 5 then
    raise exception 'Too many requests' using errcode = '54000';
  end if;

  loop
    v_attempt := v_attempt + 1;
    v_ref := 'BRG-'
      || lpad(floor(random() * 1000000)::integer::text, 6, '0')
      || '-'
      || upper(substr(md5(random()::text || clock_timestamp()::text), 1, 4));

    begin
      insert into public.requests (
        reference_no, document_type_id, full_name, address,
        contact_number, purpose, user_id, consent_at, consent_version
      )
      values (
        v_ref, p_document_type_id, v_name, v_address,
        v_contact, v_purpose, (select auth.uid()), now(),
        nullif(trim(coalesce(p_consent_version, '')), '')
      );
      return v_ref;
    exception when unique_violation then
      -- Bihirang magkapareho ang reference number; subukan ulit
      if v_attempt >= 5 then
        raise;
      end if;
    end;
  end loop;
end;
$$;

grant execute on function public.submit_request(text, text, text, text, text, boolean, text, text)
  to anon, authenticated;
