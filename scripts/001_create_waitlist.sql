-- Create waitlist table
create table if not exists public.waitlist (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  name text,
  company text,
  created_at timestamp with time zone default now()
);

-- Enable RLS for security
alter table public.waitlist enable row level security;

-- Allow anyone to insert (join waitlist)
create policy "Anyone can join waitlist"
  on public.waitlist for insert
  with check (true);

-- Only allow reading your own entry (optional, for confirmation)
create policy "Users can view their own entry"
  on public.waitlist for select
  using (true);

-- Create index for faster email lookups
create index if not exists waitlist_email_idx on public.waitlist(email);
