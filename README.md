# ProspectWell

B2B prospecting and outbound workspace. Next.js 16 · React 19 · TypeScript · Tailwind 4 · Supabase.

## Setup
1. `npm install`
2. Copy `.env.example` to `.env.local` and fill in the values.
3. **Run `supabase/schema.sql` once** in Supabase Dashboard → SQL Editor. All tables use the `pw_` prefix (the project is shared with other apps). Until you do, signed-in users see a setup notice in `/app`.
4. `npm run dev`

## Deploy to Vercel
Import the repo and add every variable from `.env.example` (never commit `.env.local`). `SUPABASE_SERVICE_ROLE_KEY`, `ADMIN_ACTIVATION_SECRET` and `GEMINI_API_KEY` are server-only.
In Supabase → Authentication → URL Configuration, add your Vercel URL to Site URL and Redirect URLs (needed for password-reset links).

## Payments (Selar)
Plan links come from `NEXT_PUBLIC_PAY_*`. Mapping assumed: **Basic $47, Professional $57, Organization $97** (change in `src/content/site.ts` if different).
A redirect from Selar never unlocks a plan. After you verify a payment, activate the user:
```bash
curl -X POST https://YOUR_DOMAIN/api/admin/activate -H "Authorization: Bearer $ADMIN_ACTIVATION_SECRET" -H "Content-Type: application/json" -d '{"email":"buyer@example.com","plan":"professional"}'
```
Automated activation would need a verified Selar webhook, which is not implemented.

## Implemented
Public site (home, pricing, 13 product/feature pages, 12 solution pages, 14 use-case pages, resources, partners, customers, about, careers, contact, legal) · Auth (sign-up, log-in, log-out, forgot/reset password, protected `/app`) · App: dashboard, prospects (add, CSV import, search, stages, bulk list-add/delete, email verification via MX lookup), lists, sequences (enroll a list → scheduled tasks), tasks, AI assistant (Gemini, structured output, zod-validated), analytics, billing/credits, settings, notifications · RLS on every table, credits spent atomically in SQL.

## Known limitations
- **No bundled contact database.** The "240M contacts" figures on the marketing site describe the product vision, not data shipped here; users add or import their own contacts. Adjust that copy before launch if you do not license a data source.
- AI needs `GEMINI_API_KEY` (not supplied): without it the endpoint returns a clear 503.
- Sequences schedule tasks; they do not send email (no mailbox/SMTP integration yet). Dialer, Chrome extension, MCP, API, integrations and waterfall enrichment are described on feature pages but not built.
- Google/Microsoft sign-in is not offered (providers are disabled in the Supabase project).
- Visual fidelity: built from apollo.io's page structure, navigation, section order and footer, but with original copy, SVG illustrations and a warm-neutral palette. Pixel-level comparison, their full pricing tables (rendered client-side) and logged-in app screens were not available.
- Legal pages are templates needing counsel review. No customer logos, testimonials or certifications are claimed.
