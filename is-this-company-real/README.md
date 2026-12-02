# Is this company real?

Type a UK company name and see whether it is on the official register: status, incorporation date, address and who controls it.

Built on [FoxAPIs](https://foxapis.com). One call: `GET /v1/companies/search`. What a call costs is on https://foxapis.com/pricing .

## Run it

```bash
cp .env.example .env.local   # put your FoxAPIs key in FOXAPIS_API_KEY
npm install
npm run dev            # http://localhost:3000
```

No key yet? https://foxapis.com/trial gives you one. The key is read on the server only (`app/api/company/route.ts`).

## Deploy and import

- [Deploy on Vercel](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FOsakaSaul%2Ffoxapis-templates&root-directory=is-this-company-real&env=FOXAPIS_API_KEY&envDescription=Your%20FoxAPIs%20key%20(starts%20fxp_live_)&envLink=https%3A%2F%2Ffoxapis.com%2Ftrial) (asks for your key)
- Bolt: `https://bolt.new/~/github.com/OsakaSaul/foxapis-templates` , then set `FOXAPIS_API_KEY` and open the `is-this-company-real` folder
- Replit: `https://replit.com/github/OsakaSaul/foxapis-templates` , then add `FOXAPIS_API_KEY` as a Secret and run in `is-this-company-real`
- Lovable and v0: use their "Import from GitHub" and paste `https://github.com/OsakaSaul/foxapis-templates` , choose the `is-this-company-real` folder; add `FOXAPIS_API_KEY` as a server-side secret (a Lovable or Bolt app deployed onto Supabase can use the edge-function starter in `../supabase-edge-function`).

## For coding agents

Read `AGENTS.md` in this folder.
