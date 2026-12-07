# UdaanBase Website

This repository contains the existing UdaanBase single-page website as a starting point.

## Current status
- Existing React + ReactDOM + Babel CDN + Tailwind CDN implementation is preserved in `index.html`.
- Existing website pages, calculator, ready-made plans, portfolio/reviews sections, and UI are retained.
- The old browser-only `localStorage` content saving is still present temporarily.
- The old client-side admin password check has been disabled. It is not secure authentication.
- Supabase Database, Storage, and Supabase Auth are **not connected yet**.

## Important before publishing
Do not publish this as the final production website yet. The admin panel and content persistence must be migrated to Supabase with Row Level Security (RLS) and Storage policies first.

## Required image asset
The current code refers to `logo.jpg` in the repository root. Add the official UdaanBase logo as:
`logo.jpg`

## Planned project structure
We will gradually organize the project into:
- `index.html` — public website
- `admin/` — protected admin dashboard
- `assets/` — static brand assets
- `js/` — application modules and Supabase integration
- `supabase/` — database schema and setup notes

Do not add Supabase keys or passwords to this repository. The Supabase publishable/anon key may be used in the browser only after RLS policies are correctly configured. Never expose a service-role/secret key.
