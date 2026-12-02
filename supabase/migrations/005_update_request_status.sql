-- Staff lang ang pwedeng magpalit ng status. Isang hakbang: status at komento.
create or replace function public.update_request_status(
  p_request_id uuid,
  p_status text,
  p_comment text default null
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_old text;
begin
  if not public.is_staff() then
    raise exception 'Hindi ka pinapayagan.' using errcode = '42501';
  end if;

  select status into v_old
  from public.requests
  where id = p_request_id
  for update;

  if not found then
    raise exception 'Walang nahanap na request.';
  end if;

  if v_old is distinct from p_status then
    -- Ang trigger ang gagawa ng history entry; lalagyan natin ng komento
    update public.requests set status = p_status where id = p_request_id;

    update public.request_history
    set comment = nullif(trim(p_comment), '')
    where id = (
      select id from public.request_history
      where request_id = p_request_id
      order by created_at desc, id
      limit 1
    );
  else
    insert into public.request_history (request_id, status, comment)
    values (p_request_id, p_status, nullif(trim(p_comment), ''));
  end if;
end;
$$;

grant execute on function public.update_request_status(uuid, text, text) to authenticated;