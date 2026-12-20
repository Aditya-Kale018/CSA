-- CSA VIT Pune — Supabase PostgreSQL + Storage Schema
-- Run this in Supabase SQL Editor when provisioning production database.

-- 1. Primary JSONB state store (supports atomic sync with Next.js store)
CREATE TABLE IF NOT EXISTS public.csa_state (
  id TEXT PRIMARY KEY DEFAULT 'primary',
  payload JSONB NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Relational normalized tables for querying & RLS policies
CREATE TABLE IF NOT EXISTS public.events (
  id TEXT PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  tagline TEXT NOT NULL,
  category TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('upcoming', 'completed', 'closed')),
  featured BOOLEAN NOT NULL DEFAULT FALSE,
  event_date TEXT NOT NULL,
  event_time TEXT NOT NULL,
  venue TEXT NOT NULL,
  team_size_min INT NOT NULL DEFAULT 1,
  team_size_max INT NOT NULL DEFAULT 1,
  fee TEXT NOT NULL DEFAULT 'Free',
  registration_open BOOLEAN NOT NULL DEFAULT FALSE,
  poster_url TEXT,
  summary TEXT NOT NULL,
  description TEXT NOT NULL,
  metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.registrations (
  id TEXT PRIMARY KEY,
  confirmation_code TEXT UNIQUE NOT NULL,
  event_id TEXT NOT NULL REFERENCES public.events(id) ON DELETE CASCADE,
  registration_type TEXT NOT NULL CHECK (registration_type IN ('individual', 'team')),
  team_name TEXT,
  leader_name TEXT NOT NULL,
  leader_email TEXT NOT NULL,
  leader_phone TEXT NOT NULL,
  branch TEXT NOT NULL,
  year TEXT NOT NULL,
  prn TEXT NOT NULL,
  members JSONB NOT NULL DEFAULT '[]'::jsonb,
  status TEXT NOT NULL DEFAULT 'confirmed' CHECK (status IN ('confirmed', 'waitlisted', 'cancelled')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.contact_messages (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  resolved BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.admin_profiles (
  user_id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT UNIQUE NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('super_admin', 'event_manager', 'content_editor')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.secretary_verticals (
  id TEXT PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  display_order INT NOT NULL DEFAULT 1,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.management_secretaries (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  designation TEXT NOT NULL,
  vertical_id TEXT NOT NULL REFERENCES public.secretary_verticals(id) ON DELETE CASCADE,
  photo_url TEXT,
  display_order INT NOT NULL DEFAULT 1,
  published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Enable Row Level Security on all tables
ALTER TABLE public.csa_state ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.registrations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.secretary_verticals ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.management_secretaries ENABLE ROW LEVEL SECURITY;

-- Public read access for published events & management secretaries
CREATE POLICY "Public read events" ON public.events
  FOR SELECT USING (true);

CREATE POLICY "Public read secretary_verticals" ON public.secretary_verticals
  FOR SELECT USING (true);

CREATE POLICY "Public read published secretaries" ON public.management_secretaries
  FOR SELECT USING (published = true);

-- Admin policies for secretary tables
CREATE POLICY "Admin manage secretary_verticals" ON public.secretary_verticals
  FOR ALL USING (
    EXISTS (SELECT 1 FROM public.admin_profiles WHERE user_id = auth.uid())
  );

CREATE POLICY "Admin manage management_secretaries" ON public.management_secretaries
  FOR ALL USING (
    EXISTS (SELECT 1 FROM public.admin_profiles WHERE user_id = auth.uid())
  );

-- Public insert access for event registrations & contact messages
CREATE POLICY "Public create registration" ON public.registrations
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Public create contact message" ON public.contact_messages
  FOR INSERT WITH CHECK (true);

-- Admin policies (service_role bypasses RLS; authenticated admins verified via admin_profiles)
CREATE POLICY "Admin manage csa_state" ON public.csa_state
  FOR ALL USING (
    EXISTS (SELECT 1 FROM public.admin_profiles WHERE user_id = auth.uid())
  );

CREATE POLICY "Admin manage events" ON public.events
  FOR ALL USING (
    EXISTS (SELECT 1 FROM public.admin_profiles WHERE user_id = auth.uid())
  );

CREATE POLICY "Admin manage registrations" ON public.registrations
  FOR ALL USING (
    EXISTS (SELECT 1 FROM public.admin_profiles WHERE user_id = auth.uid())
  );

CREATE POLICY "Admin manage contact_messages" ON public.contact_messages
  FOR ALL USING (
    EXISTS (SELECT 1 FROM public.admin_profiles WHERE user_id = auth.uid())
  );

CREATE POLICY "Admin read own profile" ON public.admin_profiles
  FOR SELECT USING (user_id = auth.uid());

-- Storage bucket for event posters & gallery uploads
INSERT INTO storage.buckets (id, name, public)
VALUES ('csa-media', 'csa-media', true)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Public read csa-media" ON storage.objects
  FOR SELECT USING (bucket_id = 'csa-media');

CREATE POLICY "Admin upload csa-media" ON storage.objects
  FOR INSERT WITH CHECK (
    bucket_id = 'csa-media'
    AND EXISTS (SELECT 1 FROM public.admin_profiles WHERE user_id = auth.uid())
  );
