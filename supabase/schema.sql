-- Run this SQL in the Supabase SQL Editor.
create extension if not exists pgcrypto;

create table if not exists public.countries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  iso_code text unique,
  continent text not null,
  created_at timestamptz default now()
);

create table if not exists public.recipes (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  original_title text not null,
  country_id uuid references public.countries(id),
  region text,
  category text,
  description text,
  image_url text,
  prep_minutes integer default 0,
  cook_minutes integer default 0,
  servings integer default 1,
  difficulty text,
  ingredients jsonb not null default '[]'::jsonb,
  steps jsonb not null default '[]'::jsonb,
  tips jsonb not null default '[]'::jsonb,
  source_url text,
  reviewed boolean not null default false,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists public.recipe_translations (
  id uuid primary key default gen_random_uuid(),
  recipe_id uuid not null references public.recipes(id) on delete cascade,
  language_code text not null,
  title text not null,
  description text,
  ingredients jsonb,
  steps jsonb,
  unique(recipe_id, language_code)
);

create table if not exists public.ingredient_substitutions (
  id uuid primary key default gen_random_uuid(),
  ingredient_name text not null,
  substitute_name text not null,
  ratio text,
  flavor_change text,
  texture_change text,
  recipe_context text,
  reviewed boolean not null default false
);

alter table public.countries enable row level security;
alter table public.recipes enable row level security;
alter table public.recipe_translations enable row level security;
alter table public.ingredient_substitutions enable row level security;

create policy "Public can read countries" on public.countries for select using (true);
create policy "Public can read reviewed recipes" on public.recipes for select using (reviewed = true);
create policy "Public can read translations" on public.recipe_translations for select using (true);
create policy "Public can read reviewed substitutions" on public.ingredient_substitutions for select using (reviewed = true);

-- Admin writes should be performed server-side after adding authentication.
-- Do not expose a Supabase service_role key in browser code.
