-- Use cases (homepage cards + /use-cases pages), editable in the CMS.
create table public.use_cases (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  summary text not null default '',
  icon text not null default 'Sparkles',
  audience text not null default '',
  problem text not null default '',
  approach text not null default '',
  example text not null default '',
  before text[] not null default '{}',
  after text[] not null default '{}',
  benefits text[] not null default '{}',
  solution_slugs text[] not null default '{}',
  industry_slugs text[] not null default '{}',
  workflow_json jsonb not null default '[]',
  seo_json jsonb not null default '{}',
  sort_order int not null default 0,
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  updated_by uuid references public.profiles(id) on delete set null
);

create trigger use_cases_touch before update on public.use_cases for each row execute function public.touch_updated_at();

alter table public.use_cases enable row level security;
create policy use_cases_public_read on public.use_cases for select to anon, authenticated using (published);
create policy use_cases_editor_all on public.use_cases for all to authenticated
  using (public.has_perm('content:write')) with check (public.has_perm('content:write'));
