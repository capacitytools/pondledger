create extension if not exists "pgcrypto";
create extension if not exists "pg_trgm";

create table public.authors (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  role text not null,
  bio text not null,
  credentials text not null,
  avatar_url text not null,
  created_at timestamptz not null default now()
);

create table public.categories (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  description text not null,
  created_at timestamptz not null default now()
);

create table public.clusters (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  description text not null,
  pillar_post_id uuid,
  created_at timestamptz not null default now()
);

create type post_status as enum (
  'idea',
  'draft',
  'review',
  'scheduled',
  'published',
  'noindex',
  'archived'
);

create table public.posts (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  seo_title text not null,
  seo_description text not null,
  excerpt text not null,
  direct_answer text not null,
  body_md text not null,
  status post_status not null default 'draft',
  category_id uuid references public.categories(id) on delete restrict not null,
  tags text[] not null default '{}',
  cluster_id uuid references public.clusters(id) on delete set null,
  is_pillar boolean not null default false,
  author_id uuid references public.authors(id) on delete restrict not null,
  cover_url text not null,
  cover_alt text not null,
  cover_width int not null default 1200,
  cover_height int not null default 630,
  faq jsonb not null default '[]'::jsonb,
  sources jsonb not null default '[]'::jsonb,
  experience_note text not null,
  my_photos jsonb not null default '[]'::jsonb,
  word_count int not null default 0,
  reading_time int not null default 1,
  published_at timestamptz,
  updated_at timestamptz not null default now(),
  scheduled_for timestamptz,
  redirect_to text,
  canonical_override text,
  created_at timestamptz not null default now()
);

alter table public.clusters
  add constraint fk_pillar_post
  foreign key (pillar_post_id)
  references public.posts(id)
  on delete set null;

create table public.post_revisions (
  id uuid primary key default gen_random_uuid(),
  post_id uuid references public.posts(id) on delete cascade not null,
  title text not null,
  body_md text not null,
  saved_at timestamptz not null default now()
);

create table public.redirects (
  id uuid primary key default gen_random_uuid(),
  from_path text unique not null,
  to_path text,
  code int not null check (code in (301, 410)),
  created_at timestamptz not null default now()
);

create table public.affiliate_links (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  product_name text not null,
  destination_url text not null,
  category_slug text not null,
  price_note text,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.affiliate_clicks (
  id uuid primary key default gen_random_uuid(),
  link_id uuid references public.affiliate_links(id) on delete cascade not null,
  source_post_slug text,
  clicked_at timestamptz not null default now()
);

create table public.leads (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  phone text,
  consent boolean not null default true,
  source_post text,
  created_at timestamptz not null default now()
);

create type comment_status AS ENUM (
  'pending',
  'approved',
  'spam'
);

create table public.comments (
  id uuid primary key default gen_random_uuid(),
  post_id uuid references public.posts(id) on delete cascade not null,
  author_name text not null,
  body text not null,
  status comment_status not null default 'pending',
  created_at timestamptz not null default now()
);

create table public.topic_backlog (
  id uuid primary key default gen_random_uuid(),
  keyword text not null,
  intent text not null,
  cluster_slug text not null,
  priority int not null default 2,
  status text not null default 'queued',
  created_at timestamptz not null default now()
);

alter table public.authors enable row level security;
alter table public.categories enable row level security;
alter table public.clusters enable row level security;
alter table public.posts enable row level security;
alter table public.post_revisions enable row level security;
alter table public.redirects enable row level security;
alter table public.affiliate_links enable row level security;
alter table public.affiliate_clicks enable row level security;
alter table public.leads enable row level security;
alter table public.comments enable row level security;
alter table public.topic_backlog enable row level security;

create policy "Public reads authors"
on public.authors
for select
using (true);

create policy "Public reads categories"
on public.categories
for select
using (true);

create policy "Public reads clusters"
on public.clusters
for select
using (true);

create policy "Public reads published or noindex posts"
on public.posts
for select
using (status in ('published', 'noindex'));

create policy "Public reads redirects"
on public.redirects
for select
using (true);

create policy "Public reads active affiliate links"
on public.affiliate_links
for select
using (is_active = true);

create policy "Public reads approved comments"
on public.comments
for select
using (status = 'approved');

create policy "Public inserts leads"
on public.leads
for insert
with check (consent = true);

create policy "Public submits pending comments"
on public.comments
for insert
with check (status = 'pending');

create policy "Public logs affiliate clicks"
on public.affiliate_clicks
for insert
with check (true);