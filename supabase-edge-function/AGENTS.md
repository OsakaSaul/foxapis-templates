# Agent notes

To add a FoxAPIs call to a Supabase app, copy `supabase/functions/foxapis-find-email/index.ts`, change the path and body (see https://foxapis.com/openapi.json), and keep the key in the `FOXAPIS_API_KEY` secret. Never put the key in browser code. Do not type credit counts or prices (https://foxapis.com/pricing).
