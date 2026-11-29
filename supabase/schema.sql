-- ─────────────────────────────────────────────────────────────
--  Pavitraan Foundation — database schema (Supabase / Postgres)
--  Safe to run more than once.
--
--  Security model: Row Level Security is ON for every table with NO
--  policies, so the browser (anon/authenticated keys) cannot read or
--  write any table directly. All data access happens on the server
--  with the service-role key, after the app checks the user's role.
-- ─────────────────────────────────────────────────────────────

create extension if not exists pgcrypto;

-- Organisation settings (single row) ---------------------------------
create table if not exists settings (
  id int primary key default 1 check (id = 1),
  org_name text not null default 'Pavitraan Foundation',
  tagline text,
  short_about text,
  about text,
  phone text,
  whatsapp text,
  email text,
  address text,
  upi_id text,
  upi_qr_url text,
  pan text,
  reg_number text,
  urn_80g text,
  approval_80g_date text,
  approval_80g_validity text,
  reg_12a text,
  darpan text,
  signatory_name text,
  signatory_title text,
  established_year text,
  receipt_note text,
  show_80g boolean not null default true,
  facebook text,
  instagram text,
  youtube text,
  x text,
  updated_at timestamptz not null default now()
);

-- Login profiles (one per Supabase auth user) ------------------------
create table if not exists profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  name text not null default '',
  email text not null,
  phone text,
  role text not null default 'member' check (role in ('admin', 'coordinator', 'member')),
  status text not null default 'active' check (status in ('active', 'suspended')),
  created_at timestamptz not null default now()
);

-- Members / team / volunteers ----------------------------------------
create sequence if not exists member_code_seq start 1001;

create table if not exists members (
  id uuid primary key default gen_random_uuid(),
  code text unique not null default ('PF-M-' || nextval('member_code_seq')),
  user_id uuid references profiles (id) on delete set null,
  name text not null,
  email text,
  phone text,
  designation text not null default 'Volunteer',
  team text not null default 'volunteer' check (team in ('leadership', 'member', 'volunteer')),
  status text not null default 'active' check (status in ('active', 'inactive')),
  city text,
  state text,
  blood_group text,
  dob date,
  joined_on date not null default current_date,
  valid_until date,
  address text,
  photo_url text,
  is_public boolean not null default true,
  sort_order int not null default 100,
  created_at timestamptz not null default now()
);
create index if not exists members_user_idx on members (user_id);

-- Volunteer / membership applications --------------------------------
create table if not exists applications (
  id uuid primary key default gen_random_uuid(),
  kind text not null default 'volunteer' check (kind in ('volunteer', 'member')),
  name text not null,
  email text,
  phone text not null,
  city text,
  message text,
  status text not null default 'pending' check (status in ('pending', 'approved', 'declined')),
  member_id uuid references members (id) on delete set null,
  reviewed_at timestamptz,
  created_at timestamptz not null default now()
);

-- Campaigns ----------------------------------------------------------
create table if not exists campaigns (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  location text,
  goal numeric(12, 2),
  image_url text,
  summary text,
  story text,
  is_active boolean not null default true,
  sort_order int not null default 100,
  created_at timestamptz not null default now()
);

-- Donations register -------------------------------------------------
create sequence if not exists receipt_seq start 1;

create table if not exists donations (
  id uuid primary key default gen_random_uuid(),
  receipt_no text unique,
  donor_name text not null,
  email text,
  phone text,
  pan text,
  address text,
  city text,
  amount numeric(12, 2) not null check (amount > 0),
  campaign_id uuid references campaigns (id) on delete set null,
  mode text not null default 'UPI' check (mode in ('UPI', 'CASH', 'BANK', 'CHEQUE', 'OTHER')),
  reference text,
  donated_on date not null default current_date,
  status text not null default 'paid' check (status in ('paid', 'refunded')),
  is_80g boolean not null default true,
  anonymous boolean not null default false,
  show_publicly boolean not null default false,
  note text,
  created_by uuid references profiles (id) on delete set null,
  created_at timestamptz not null default now()
);
create index if not exists donations_email_idx on donations (lower(email));

create or replace function set_receipt_no() returns trigger language plpgsql as $$
begin
  if new.receipt_no is null then
    new.receipt_no := 'PF-R-' || to_char(new.donated_on, 'YYYY') || '-' || lpad(nextval('receipt_seq')::text, 4, '0');
  end if;
  return new;
end $$;

drop trigger if exists donations_receipt_no on donations;
create trigger donations_receipt_no before insert on donations
  for each row execute function set_receipt_no();

-- Events -------------------------------------------------------------
create table if not exists events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  starts_at timestamptz not null,
  location text,
  image_url text,
  summary text,
  details text,
  status text not null default 'upcoming' check (status in ('upcoming', 'held', 'cancelled')),
  created_at timestamptz not null default now()
);

-- News / updates -----------------------------------------------------
create table if not exists news (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null default 'Update',
  published_at timestamptz not null default now(),
  image_url text,
  excerpt text,
  body text,
  is_published boolean not null default true,
  created_at timestamptz not null default now()
);

-- Gallery ------------------------------------------------------------
create table if not exists gallery (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  album text,
  kind text not null default 'photo' check (kind in ('photo', 'video')),
  image_url text,
  youtube_url text,
  is_published boolean not null default true,
  created_at timestamptz not null default now()
);

-- Stories from the field (real quotes only) --------------------------
create table if not exists stories (
  id uuid primary key default gen_random_uuid(),
  quote text not null,
  person text not null,
  context text,
  is_published boolean not null default true,
  created_at timestamptz not null default now()
);

-- Partners -----------------------------------------------------------
create table if not exists partners (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  url text,
  sort_order int not null default 100,
  created_at timestamptz not null default now()
);

-- Public documents (certificates, reports) ---------------------------
create table if not exists documents (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null default 'Certification',
  year text,
  file_url text not null,
  summary text,
  created_at timestamptz not null default now()
);

-- Contact messages ---------------------------------------------------
create table if not exists messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text,
  phone text,
  message text not null,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

-- Lock every table down (server uses the service-role key) -----------
do $$
declare t text;
begin
  foreach t in array array['settings','profiles','members','applications','campaigns','donations',
                           'events','news','gallery','stories','partners','documents','messages']
  loop
    execute format('alter table %I enable row level security', t);
  end loop;
end $$;

insert into settings (id) values (1) on conflict (id) do nothing;

-- Explicit privileges (newer Supabase projects no longer grant these by default).
-- Only the server's service role may touch these tables; browser roles get nothing.
grant usage on schema public to service_role;
grant all on all tables in schema public to service_role;
grant all on all sequences in schema public to service_role;
grant execute on all functions in schema public to service_role;
revoke all on all tables in schema public from anon, authenticated;
revoke all on all sequences in schema public from anon, authenticated;

-- Make PostgREST see the new tables immediately
notify pgrst, 'reload schema';
