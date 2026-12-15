-- Step 24: Publishers & Editorial Masthead Directory for THE TRANSCRIPT
-- Run this idempotent migration in your Supabase SQL Editor.

create table if not exists public.publishers (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid references public.profiles(id) on delete set null,
  full_name text not null,
  position text not null,
  department text not null check (
    department in (
      'Editorial Leadership',
      'Editorial Board',
      'Scientific Review',
      'Publication and Media',
      'Technology'
    )
  ),
  academic_background text,
  affiliation text,
  scientific_interests text[] not null default '{}',
  expertise text[] not null default '{}',
  bio text,
  photo_url text,
  linkedin_url text,
  orcid_url text,
  website_url text,
  is_published boolean not null default true,
  is_placeholder boolean not null default false,
  display_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists publishers_department_order_idx
  on public.publishers (department, display_order, created_at);

create index if not exists publishers_profile_id_idx
  on public.publishers (profile_id);

alter table public.publishers enable row level security;

-- Public visitors can read only published publisher profiles
drop policy if exists "Public can view published publishers" on public.publishers;
create policy "Public can view published publishers"
  on public.publishers
  for select
  using (is_published = true);

-- Admins and editors can view all publisher records (including unpublished / placeholder entries)
drop policy if exists "Staff can view all publishers" on public.publishers;
create policy "Staff can view all publishers"
  on public.publishers
  for select
  using (
    exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role in ('admin', 'editor')
    )
  );

-- Admins and editors can insert, update, and delete publisher profiles
drop policy if exists "Staff can manage publishers" on public.publishers;
create policy "Staff can manage publishers"
  on public.publishers
  for all
  using (
    exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role in ('admin', 'editor')
    )
  )
  with check (
    exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role in ('admin', 'editor')
    )
  );
