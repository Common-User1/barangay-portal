-- 1. Awtomatikong mag-log ng history kapag may bagong request o nagbago ang status
create or replace function public.log_request_status()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if tg_op = 'INSERT' then
    insert into public.request_history (request_id, status)
    values (new.id, new.status);
  elsif new.status is distinct from old.status then
    insert into public.request_history (request_id, status)
    values (new.id, new.status);
  end if;
  return new;
end;
$$;

create trigger on_request_status_change
  after insert or update of status on public.requests
  for each row execute function public.log_request_status();

-- 2. Lagyan ng history ang mga request na ginawa bago ang trigger
insert into public.request_history (request_id, status, created_at)
select r.id, r.status, r.created_at
from public.requests r
where not exists (
  select 1 from public.request_history h where h.request_id = r.id
);

-- 3. Ligtas na paghahanap gamit ang reference number lang
create or replace function public.get_request_by_reference(p_reference_no text)
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
  select jsonb_build_object(
    'reference_no', r.reference_no,
    'status', r.status,
    'created_at', r.created_at,
    'document_name', d.name,
    'history', coalesce((
      select jsonb_agg(
        jsonb_build_object(
          'status', h.status,
          'comment', h.comment,
          'created_at', h.created_at
        )
        order by h.created_at
      )
      from public.request_history h
      where h.request_id = r.id
    ), '[]'::jsonb)
  )
  from public.requests r
  join public.document_types d on d.id = r.document_type_id
  where r.reference_no = upper(trim(p_reference_no))
$$;

grant execute on function public.get_request_by_reference(text) to anon, authenticated;