create table if not exists public.website_mailing_list (
  email text primary key,
  consented_at timestamptz not null,
  source text not null
);

create table if not exists public.website_deletion_requests (
  email text primary key,
  requested_at timestamptz not null
);

alter table public.website_mailing_list enable row level security;
alter table public.website_deletion_requests enable row level security;

revoke all on public.website_mailing_list, public.website_deletion_requests from public, anon, authenticated;
grant select, insert, delete on public.website_mailing_list, public.website_deletion_requests to service_role;
