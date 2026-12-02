grant insert on public.requests to anon;
grant insert on public.request_history to anon;
grant select on public.document_types to anon;

grant select, insert on public.requests to authenticated;
grant select, insert on public.request_history to authenticated;
grant select on public.document_types to authenticated;