create extension if not exists pgcrypto;

create type public.variable_category as enum ('product', 'environment', 'food', 'activity');

create or replace function public.handle_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$;

create table public.profiles (
  id uuid primary key references auth.users on delete cascade,
  display_name text,
  skin_type text,
  diagnosis_note text,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table public.log_entries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users on delete cascade,
  log_date date not null,
  overall_rating int not null check (overall_rating between 1 and 5),
  itch_level int not null check (itch_level between 1 and 10),
  redness_level int not null check (redness_level between 1 and 10),
  dryness_level int not null check (dryness_level between 1 and 10),
  notes text,
  photo_url text,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  unique (user_id, log_date)
);

create table public.log_variables (
  id uuid primary key default gen_random_uuid(),
  log_entry_id uuid not null references public.log_entries on delete cascade,
  user_id uuid not null references auth.users on delete cascade,
  category public.variable_category not null,
  variable_name text not null,
  value text,
  created_at timestamptz not null default timezone('utc', now())
);

create table public.custom_variables (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users on delete cascade,
  category public.variable_category not null,
  variable_name text not null,
  is_favorite boolean not null default false,
  created_at timestamptz not null default timezone('utc', now()),
  unique (user_id, category, variable_name)
);

create index log_entries_user_id_log_date_idx on public.log_entries (user_id, log_date desc);
create index log_variables_user_id_category_idx on public.log_variables (user_id, category);
create index log_variables_log_entry_id_idx on public.log_variables (log_entry_id);
create index custom_variables_user_id_category_idx on public.custom_variables (user_id, category);

alter table public.profiles enable row level security;
alter table public.log_entries enable row level security;
alter table public.log_variables enable row level security;
alter table public.custom_variables enable row level security;

create policy "Profiles are viewable by owner"
on public.profiles
for select
using (auth.uid() = id);

create policy "Profiles are insertable by owner"
on public.profiles
for insert
with check (auth.uid() = id);

create policy "Profiles are updatable by owner"
on public.profiles
for update
using (auth.uid() = id);

create policy "Log entries are viewable by owner"
on public.log_entries
for select
using (auth.uid() = user_id);

create policy "Log entries are insertable by owner"
on public.log_entries
for insert
with check (auth.uid() = user_id);

create policy "Log entries are updatable by owner"
on public.log_entries
for update
using (auth.uid() = user_id);

create policy "Log entries are deletable by owner"
on public.log_entries
for delete
using (auth.uid() = user_id);

create policy "Log variables are viewable by owner"
on public.log_variables
for select
using (auth.uid() = user_id);

create policy "Log variables are insertable by owner"
on public.log_variables
for insert
with check (auth.uid() = user_id);

create policy "Log variables are updatable by owner"
on public.log_variables
for update
using (auth.uid() = user_id);

create policy "Log variables are deletable by owner"
on public.log_variables
for delete
using (auth.uid() = user_id);

create policy "Custom variables are viewable by owner"
on public.custom_variables
for select
using (auth.uid() = user_id);

create policy "Custom variables are insertable by owner"
on public.custom_variables
for insert
with check (auth.uid() = user_id);

create policy "Custom variables are updatable by owner"
on public.custom_variables
for update
using (auth.uid() = user_id);

create policy "Custom variables are deletable by owner"
on public.custom_variables
for delete
using (auth.uid() = user_id);

create trigger profiles_set_updated_at
before update on public.profiles
for each row
execute function public.handle_updated_at();

create trigger log_entries_set_updated_at
before update on public.log_entries
for each row
execute function public.handle_updated_at();

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, display_name)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'display_name', split_part(new.email, '@', 1))
  )
  on conflict (id) do nothing;

  return new;
end;
$$;

create trigger on_auth_user_created
after insert on auth.users
for each row
execute function public.handle_new_user();

insert into storage.buckets (id, name, public)
values ('user_photos', 'user_photos', false)
on conflict (id) do nothing;

create policy "Users can view their own photos"
on storage.objects
for select
using (
  bucket_id = 'user_photos'
  and auth.uid()::text = (storage.foldername(name))[1]
);

create policy "Users can upload their own photos"
on storage.objects
for insert
with check (
  bucket_id = 'user_photos'
  and auth.uid()::text = (storage.foldername(name))[1]
);

create policy "Users can update their own photos"
on storage.objects
for update
using (
  bucket_id = 'user_photos'
  and auth.uid()::text = (storage.foldername(name))[1]
);

create policy "Users can delete their own photos"
on storage.objects
for delete
using (
  bucket_id = 'user_photos'
  and auth.uid()::text = (storage.foldername(name))[1]
);
