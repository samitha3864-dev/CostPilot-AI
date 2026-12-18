create table if not exists reports (
 id uuid primary key default gen_random_uuid(),
 public_id text unique not null,
 email text,
 company_name text,
 workload_json jsonb not null,
 result_json jsonb not null,
 created_at timestamptz not null default now()
);
alter table reports enable row level security;
-- Public reports should expose only sanitized fields. Add a server-side RPC/view before enabling public reads.
-- Never put the Supabase service-role key in browser code.
