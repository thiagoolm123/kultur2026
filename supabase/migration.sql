-- kultur: saved_items table + RLS policies
-- Run this in Supabase SQL Editor (Dashboard > SQL Editor > New Query)

create table if not exists public.saved_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users not null,
  destination text not null,
  day int not null,
  slot text not null check (slot in ('morning', 'afternoon', 'night')),
  title text not null,
  type text not null,
  why text not null,
  created_at timestamptz default now()
);

-- Enable RLS
alter table public.saved_items enable row level security;

-- Policy: users can read their own rows
create policy "Users can view own saved items"
  on public.saved_items for select
  using (auth.uid() = user_id);

-- Policy: users can insert their own rows
create policy "Users can insert own saved items"
  on public.saved_items for insert
  with check (auth.uid() = user_id);

-- Policy: users can delete their own rows
create policy "Users can delete own saved items"
  on public.saved_items for delete
  using (auth.uid() = user_id);

-- Index for faster user queries
create index if not exists idx_saved_items_user_id on public.saved_items(user_id);
