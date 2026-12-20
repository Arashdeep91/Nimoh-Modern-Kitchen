-- Nimoh – planned Supabase schema (not yet applied).
create table public.dishes (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  category text not null check (category in ('chicken','lamb-beef','vegetarian','rice-breads','sides','drinks')),
  is_signature boolean not null default false,
  description text not null default '',
  price_cents integer,
  dietary text[] not null default '{}',   -- vegetarian | vegan | gluten-free
  allergens text[] not null default '{}', -- dairy | nuts | gluten | soy | sesame
  image_url text, image_alt text,
  available boolean not null default true,
  sort_order integer not null default 0,
  updated_at timestamptz not null default now()
);
create table public.reviews (
  id uuid primary key default gen_random_uuid(),
  author text not null, body text not null, source text,
  approved boolean not null default false,   -- moderate before publishing
  created_at timestamptz not null default now()
);
create table public.bookings (
  id uuid primary key default gen_random_uuid(),
  name text not null, phone text, email text,
  party_size integer not null, requested_at timestamptz not null,
  status text not null default 'pending', created_at timestamptz not null default now()
);
create table public.admins (user_id uuid primary key references auth.users);

alter table public.dishes enable row level security;
alter table public.reviews enable row level security;
alter table public.bookings enable row level security;
alter table public.admins enable row level security;

create policy "public reads available dishes" on public.dishes for select using (available);
create policy "public reads approved reviews" on public.reviews for select using (approved);
create policy "anyone can request a booking" on public.bookings for insert with check (true);
create policy "admins manage dishes" on public.dishes for all using (exists (select 1 from public.admins a where a.user_id = auth.uid()));
create policy "admins manage reviews" on public.reviews for all using (exists (select 1 from public.admins a where a.user_id = auth.uid()));
create policy "admins read bookings" on public.bookings for select using (exists (select 1 from public.admins a where a.user_id = auth.uid()));
-- Storage: create a public bucket `dish-images`; admins-only write policy.
