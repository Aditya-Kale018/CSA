# CSA VIT Pune — Digital Platform

Official web platform for the **Computer Student Association (CSA)**, Department of Computer Engineering, **Vishwakarma Institute of Technology, Pune**.

## Stack
- **Framework**: Next.js 16 (App Router, TypeScript, Cache Components)
- **Styling**: Tailwind CSS v4 + Custom Design Tokens (`#F15A24`, `#090909`, `#17191D`, `#F4F1EC`, `#92949A`)
- **Motion & 3D**: Three.js (6-blade geometric logo assembly), GSAP + ScrollTrigger, Framer Motion
- **Backend & Auth**: Supabase (PostgreSQL, Auth, RLS, Storage) with automatic local server store fallback (`.data/csa-db.json`) when Supabase credentials are not configured

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env.local` and configure credentials:
   ```bash
   cp .env.example .env.local
   ```
3. Run development server:
   ```bash
   npm run dev
   ```
4. Build production bundle:
   ```bash
   npm run build && npm run start
   ```

## Supabase Setup (Production)
1. Create a Supabase project and run [`supabase/schema.sql`](./supabase/schema.sql) in the SQL Editor.
2. Add `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, and `SUPABASE_SERVICE_ROLE_KEY` to `.env.local` (or Vercel Environment Variables).
3. Create admin users in Supabase Auth and assign roles (`super_admin`, `event_manager`, `content_editor`) in `public.admin_profiles`.

## Admin RBAC Roles
- `super_admin`: Full access to Overview, Events, Registrations + CSV Export, Team, Projects, Gallery, Resources, Announcements, Achievements, Recruitment Applications, Contact Messages, and Settings.
- `event_manager`: Access to Overview, Events, Registrations + CSV Export, Announcements, and Gallery.
- `content_editor`: Access to Overview, Team, Projects, Gallery, Resources, Announcements, and Achievements.
