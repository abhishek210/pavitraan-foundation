# Pavitraan Foundation

Website and management app for Pavitraan Foundation, Chauri Chaura, Gorakhpur.
Next.js 15 (App Router) + Tailwind CSS + Supabase, deployed on Vercel.

## What's inside

- **Public website** — Home, About, Team, Join Us (applications), Events & News, Gallery, Donate (UPI QR + campaigns), Documents, Contact, and member verification (`/verify/PF-M-1001`).
- **Admin workspace** (`/admin`) — donations register with PDF receipts (80G details), CSV export, refunds; members with ID card / certificate / appointment letter PDFs; applications (approve + create login); campaigns, events, news, gallery, stories, partners, documents, messages, accounts, settings.
- **Coordinator workspace** — events, news, gallery, messages; read-only donations, members and applications.
- **Member workspace** (`/member`) — own record, ID card, certificate, letter, donations made with their email, profile and password.

Donations are made with the UPI QR code. An admin records each gift (Admin → Donations), which creates a numbered receipt.

## One-time setup

1. Create a free project at [supabase.com](https://supabase.com) (region: Mumbai).
2. Copy `.env.example` to `.env.local` and fill in:
   - `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` — Supabase → Project Settings → API
   - `DATABASE_URL` — Supabase → **Connect** → Session pooler connection string (with your database password)
3. Create the tables, storage and first admin:
   ```bash
   npm run setup -- --email you@example.com --password "ChooseAStrong1" --name "Your Name"
   ```
4. `npm run dev` and sign in at http://localhost:3000/login.

## Deploying on Vercel

In Vercel → Project → Settings → Environment Variables, add the same values as `.env.local`
(**except** `DATABASE_URL`, which is only needed for setup), then redeploy.

Without the Supabase variables the public site still works using the defaults in `data/site.ts`; login is disabled.

## Security notes

- Every table has Row Level Security on with no policies; the browser cannot read or write data directly. All data access runs on the server after a role check.
- `SUPABASE_SERVICE_ROLE_KEY` is a secret — never put it in a `NEXT_PUBLIC_` variable or commit it.
- Files uploaded in Admin (photos, documents) are public. Don't upload anything containing private details.
