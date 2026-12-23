create table if not exists public.registrations (
  id uuid primary key default gen_random_uuid(),
  nickname text not null check (char_length(nickname) between 2 and 30),
  team text,
  status text not null default 'pending'
    check (status in ('pending','approved','rejected')),
  created_at timestamptz not null default now()
);

alter table public.registrations enable row level security;

create policy "Public can submit registration"
on public.registrations for insert
to anon, authenticated
with check (status = 'pending');

create policy "Public can view approved registrations"
on public.registrations for select
to anon, authenticated
using (status = 'approved');
