-- ============================================================================
-- Boston Premier Living (976 Broadway, Haverhill MA)
-- Supabase PostgreSQL Schema, RLS & Storage Setup (Idempotent)
-- Run in Supabase Dashboard -> SQL Editor
-- ============================================================================

-- 1. Leads & Private Tour Bookings
create table if not exists public.leads (
  id text primary key,
  full_name text not null,
  email text not null,
  phone text not null,
  mortgage_pre_approval text not null default 'Evaluating Options',
  temperature text not null default 'warm' check (temperature in ('hot', 'warm', 'cold')),
  preferred_date text,
  preferred_time text,
  scheduled_date_iso text,
  visit_status text not null default 'pending' check (visit_status in ('pending', 'confirmed', 'completed', 'cancelled')),
  notes text,
  status text not null default 'new' check (status in ('new', 'contacted', 'scheduled')),
  source text not null default 'Hero Landing Form',
  email_preview_url text,
  buyer_email_preview_url text,
  whatsapp_status text check (whatsapp_status in ('sent', 'skipped', 'failed')),
  whatsapp_detail text,
  sms_status text check (sms_status in ('sent', 'skipped', 'failed')),
  sms_detail text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_leads_created_at_desc on public.leads (created_at desc);
create index if not exists idx_leads_scheduled_date_iso on public.leads (scheduled_date_iso);

alter table public.leads enable row level security;

-- Idempotent SMS status columns for existing deployments
alter table public.leads add column if not exists sms_status text check (sms_status in ('sent', 'skipped', 'failed'));
alter table public.leads add column if not exists sms_detail text;

-- 2. Admin Settings (Email Funnel & WhatsApp Cloud Config)
create table if not exists public.app_settings (
  id text primary key default 'default',
  settings jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.app_settings enable row level security;

-- 3. Landing Builder Config
create table if not exists public.landing_configs (
  id text primary key default 'default',
  version integer not null default 1,
  config jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.landing_configs enable row level security;

-- Note: No permissive policies are created for anon/authenticated roles on
-- public.leads, public.app_settings, or public.landing_configs (default-deny).
-- All reads/writes occur strictly on the server via Next.js Route Handlers
-- using SUPABASE_SECRET_KEY / SUPABASE_SERVICE_ROLE_KEY.

-- 4. Public-read Media Storage Bucket for Custom Uploads
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'landing-media',
  'landing-media',
  true,
  15728640,
  array['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'application/pdf']
)
on conflict (id) do nothing;
