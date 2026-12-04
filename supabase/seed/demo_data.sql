-- Demo data para sa Barangay Services Portal
-- BABALA: binubura nito ang LAHAT ng request (at history) bago maglagay ng sample.
-- Patakbuhin sa Supabase SQL Editor kapag gusto mong ibalik ang malinis na demo.

delete from public.requests;

insert into public.requests
  (reference_no, document_type_id, full_name, address, contact_number, purpose)
values
  ('BRG-100001-DEMA','clearance','Maria Santos','Purok 3, Brgy. Poblacion','09171234501','Para sa aplikasyon sa trabaho'),
  ('BRG-100002-DEMB','residency','Pedro Reyes','Purok 5, Brgy. Poblacion','09171234502','Para sa bank account'),
  ('BRG-100003-DEMC','indigency','Ana Cruz','Purok 1, Brgy. Poblacion','09171234503','Para sa scholarship'),
  ('BRG-100004-DEMD','business','Jose Ramos','Purok 7, Brgy. Poblacion','09171234504','Para sa pagbubukas ng sari-sari store'),
  ('BRG-100005-DEME','clearance','Liza Mendoza','Purok 2, Brgy. Poblacion','09171234505','Para sa pag-apply ng ID'),
  ('BRG-100006-DEMF','residency','Carlo Bautista','Purok 4, Brgy. Poblacion','09171234506','Para sa enrollment');

-- Maria: handa na para kunin
update public.requests set status = 'under_review'     where reference_no = 'BRG-100001-DEMA';
update public.requests set status = 'approved'         where reference_no = 'BRG-100001-DEMA';
update public.requests set status = 'ready_for_pickup' where reference_no = 'BRG-100001-DEMA';

-- Pedro: aprubado
update public.requests set status = 'under_review' where reference_no = 'BRG-100002-DEMB';
update public.requests set status = 'approved'     where reference_no = 'BRG-100002-DEMB';

-- Ana: sinusuri
update public.requests set status = 'under_review' where reference_no = 'BRG-100003-DEMC';

-- Liza: hindi naaprubahan
update public.requests set status = 'under_review' where reference_no = 'BRG-100005-DEME';
update public.requests set status = 'rejected'     where reference_no = 'BRG-100005-DEME';

-- Si Jose at Carlo ay mananatiling "Naisumite"

-- Mga komento
update public.request_history set comment = 'Pwede nang kunin sa barangay hall, 8AM hanggang 5PM.'
where status = 'ready_for_pickup'
  and request_id = (select id from public.requests where reference_no = 'BRG-100001-DEMA');

update public.request_history set comment = 'Kulang ang valid ID. Pakidala ang kopya at mag-request ulit.'
where status = 'rejected'
  and request_id = (select id from public.requests where reference_no = 'BRG-100005-DEME');

-- Ikalat ang mga petsa para maganda ang timeline
update public.requests set created_at = now() - interval '5 days' where reference_no = 'BRG-100001-DEMA';
update public.requests set created_at = now() - interval '4 days' where reference_no = 'BRG-100002-DEMB';
update public.requests set created_at = now() - interval '3 days' where reference_no = 'BRG-100003-DEMC';
update public.requests set created_at = now() - interval '2 days' where reference_no = 'BRG-100004-DEMD';
update public.requests set created_at = now() - interval '4 days' where reference_no = 'BRG-100005-DEME';
update public.requests set created_at = now() - interval '1 day'  where reference_no = 'BRG-100006-DEMF';

update public.request_history h
set created_at = r.created_at + case h.status
  when 'submitted'        then interval '0 hours'
  when 'under_review'     then interval '6 hours'
  when 'approved'         then interval '1 day'
  when 'ready_for_pickup' then interval '2 days'
  when 'rejected'         then interval '1 day'
end
from public.requests r
where r.id = h.request_id
  and r.reference_no like 'BRG-1000%-DEM_';
