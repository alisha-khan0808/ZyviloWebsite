-- Explicit table privileges for Supabase API roles.
-- Newer Supabase projects don't auto-grant privileges on tables created by migrations,
-- so the Data API returns "permission denied" without these. Row Level Security
-- (see earlier migrations) still decides which rows each role can see or change.

-- Server-side privileged role (lead intake, notifications, invitations, seeding).
grant usage on schema public to service_role;
grant all on all tables in schema public to service_role;
grant all on all sequences in schema public to service_role;
grant execute on all functions in schema public to service_role;

-- Signed-in admin users: table access is filtered by RLS policies per role.
grant usage on schema public to authenticated;
grant select, insert, update, delete on all tables in schema public to authenticated;
grant usage, select on all sequences in schema public to authenticated;

-- Anonymous visitors: read-only access to public website content (RLS limits to published rows).
grant usage on schema public to anon;
grant select on public.services, public.industries, public.use_cases, public.faqs,
  public.testimonials, public.case_studies, public.site_settings to anon;
-- pages: anon keeps the column-level grant from the initial migration (no draft_json).

-- RLS helper functions are evaluated inside policies for both roles.
grant execute on function public.current_app_role() to anon, authenticated;
grant execute on function public.has_perm(text) to anon, authenticated;

-- Never callable directly by browsers: lead intake goes through the server.
revoke execute on function public.submit_lead(jsonb, jsonb) from anon, authenticated;

-- Future tables/sequences created by migrations get the same baseline.
alter default privileges in schema public grant all on tables to service_role;
alter default privileges in schema public grant all on sequences to service_role;
alter default privileges in schema public grant select, insert, update, delete on tables to authenticated;
alter default privileges in schema public grant usage, select on sequences to authenticated;
