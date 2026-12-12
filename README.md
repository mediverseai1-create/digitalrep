# DigitalRep
Next.js + Supabase + Gemini. Build, test and review AI voice sales agents.

## Setup
1. Create a Supabase project and run `supabase/schema.sql` in the SQL editor.
2. In Supabase Auth, set the Site URL and add `<site>/auth/callback` to the redirect URLs.
3. Copy `.env.example` to `.env.local` and fill it in.
4. `npm install` then `npm run dev`

## Hostinger (managed Node.js Web App; check your plan includes it, normally Business or Cloud)
- Import the GitHub repository, framework Next.js, Node 22 or 24.
- Install `npm install`, build `npm run build`, start `npm start`.
- Add the variables from `.env.example` in hPanel. `NEXT_PUBLIC_*` values are read at build time, so redeploy after changing them.
- Domain: attach it to the site in hPanel, point DNS as hPanel shows, enable SSL, then update `NEXT_PUBLIC_SITE_URL` and the Supabase URLs.

## Activating paid plans
Confirm the payment in your provider, then run the `update organizations` statement at the end of `supabase/schema.sql`.

## Limits
No telephone, SMS, email sending or native CRM connectors. The public voice demo is rate-limited in memory, per server process.
See `docs/AUDIT.md` for what was and was not replicated.
