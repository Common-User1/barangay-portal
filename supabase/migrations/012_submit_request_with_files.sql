-- WP-3b: ang submit_request ay tumatanggap na ng mga file (nasa pribadong storage na)
--
-- Ligtas itong patakbuhin bago i-deploy ang bagong app: ang lumang bersyon ng app ay tumatawag
-- nang walang mga file at gumagana pa rin (walang pagsusuri ng file kapag p_files ay null).
-- Ang bagong app ay laging nagpapadala ng listahan ng mga file, kaya sinusuri ang mga required.

drop function if exists public.submit_request(text, text, text, text, text, boolean, text, text);

create or replace function public.submit_request(
  p_document_type_id text,
  p_full_name text,
  p_address text,
  p_contact_number text,
  p_purpose text,
  p_consent boolean,
  p_consent_version text default null,
  p_website text default null,
  p_upload_session uuid default null,
  p_files jsonb default null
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
  v_id uuid;
  v_file jsonb;
  v_req record;
  v_count integer;
begin
  -- Honeypot: kunwaring matagumpay para hindi malaman ng bot, pero walang sine-save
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

  -- Pagsusuri ng mga file (kung ipinadala)
  if p_files is not null then
    if jsonb_typeof(p_files) <> 'array' or jsonb_array_length(p_files) > 20 then
      raise exception 'Invalid files' using errcode = '22023';
    end if;

    for v_file in select value from jsonb_array_elements(p_files) loop
      -- Dapat ang requirement ay para sa dokumentong ito at para sa pag-upload
      if not exists (
        select 1 from public.document_requirements
        where document_type_id = p_document_type_id
          and requirement_key = v_file ->> 'requirement_key'
          and mode = 'upload'
      ) then
        raise exception 'Unknown requirement' using errcode = '22023';
      end if;

      -- Dapat nasa incoming/<session>/<file> ng parehong session ang path
      if p_upload_session is null
         or coalesce(v_file ->> 'path', '') !~ ('^incoming/' || p_upload_session::text || '/[^/]+$') then
        raise exception 'Invalid file path' using errcode = '22023';
      end if;

      -- Dapat umiiral talaga ang file sa storage
      if not exists (
        select 1 from storage.objects
        where bucket_id = 'request-attachments' and name = v_file ->> 'path'
      ) then
        raise exception 'File not found' using errcode = '22023';
      end if;
    end loop;

    for v_req in
      select requirement_key, is_required
      from public.document_requirements
      where document_type_id = p_document_type_id and mode = 'upload'
    loop
      select count(*) into v_count
      from jsonb_array_elements(p_files) f
      where f ->> 'requirement_key' = v_req.requirement_key;

      if v_count > 3 then
        raise exception 'Too many files' using errcode = '22023';
      end if;

      if v_req.is_required and v_count = 0 then
        raise exception 'Missing requirement: %', v_req.requirement_key
          using errcode = '23502';
      end if;
    end loop;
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
      )
      returning id into v_id;

      -- Itala ang mga file laban sa request (ang laki at uri ay galing sa storage mismo)
      if p_files is not null then
        insert into public.request_documents
          (request_id, requirement_key, file_path, file_name, mime_type, size_bytes)
        select
          v_id,
          f ->> 'requirement_key',
          f ->> 'path',
          left(regexp_replace(coalesce(nullif(f ->> 'name', ''), 'file'), '[^[:alnum:] ._()-]', '_', 'g'), 120),
          coalesce(o.metadata ->> 'mimetype', 'application/octet-stream'),
          greatest(coalesce((o.metadata ->> 'size')::integer, 1), 1)
        from jsonb_array_elements(p_files) f
        join storage.objects o
          on o.bucket_id = 'request-attachments' and o.name = f ->> 'path';
      end if;

      return v_ref;
    exception when unique_violation then
      if v_attempt >= 5 then
        raise;
      end if;
    end;
  end loop;
end;
$$;

grant execute on function public.submit_request(text, text, text, text, text, boolean, text, text, uuid, jsonb)
  to anon, authenticated;
