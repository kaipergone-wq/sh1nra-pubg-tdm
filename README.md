# SH1NRA PUBG TDM

Next.js + Supabase starter website for the SH1NRA PUBG TDM tournament.

## Setup
1. Create a Supabase project.
2. Run `supabase/schema.sql` in Supabase SQL Editor.
3. Copy `.env.example` to `.env.local` and add your Supabase Project URL and publishable key.
4. Install dependencies with `npm install`.
5. Run locally with `npm run dev`.

## Deploy
Push this project to GitHub, import the repository into Vercel, and add:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

This starter currently supports public registration and viewing approved participants. Admin approval/login needs to be added before public launch.
