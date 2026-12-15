-- WP-2 (ikalawang bahagi): isara ang direktang pag-insert sa requests
--
-- BABALA: patakbuhin LAMANG pagkatapos ma-deploy ang bagong bersyon ng app (yung gumagamit ng
-- submit_request). Kapag pinatakbo ito habang lumang bersyon pa ang live, hindi makakapag-submit
-- ang mga residente.
--
-- Pagkatapos nito, ang submit_request na lang ang paraan ng pagsusumite, kaya hindi na
-- malalampasan ang consent, honeypot, at limitasyon.

drop policy if exists "Public can create requests" on public.requests;
revoke insert on public.requests from anon, authenticated;

drop policy if exists "Public can create initial history" on public.request_history;
revoke insert on public.request_history from anon, authenticated;
