# SKY GROUND RESIDENCE 38 – HVAC 1st FIX Plan Sheets

Everyone can VIEW. Editing needs a password (set on the server).

## Setup (once)
1. Supabase: create a project → SQL Editor → run `schema.sql`.
2. GitHub: push this folder (index.html at the repo root).
3. Vercel: Add New → Project → import the repo (Framework: Other, no build command).
4. Vercel → Settings → Environment Variables (Production):
   - `SUPABASE_URL`          e.g. https://xxxx.supabase.co
   - `SUPABASE_SERVICE_KEY`  Supabase → Settings → API → service_role key (secret, server only)
   - (no EDIT_PASSWORD needed: the edit password hash is in api/_lib.js)
5. Redeploy.

Files: `index.html` app · `drawings/` preloaded drawings · `api/` password-checked endpoints · `schema.sql`.
