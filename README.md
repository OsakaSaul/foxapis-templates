# FoxAPIs templates

Small open-source starter apps wired to [FoxAPIs](https://foxapis.com?ref=gh-templates). Each runs on Next.js, deploys to Vercel, keeps your key on the server and ships an `AGENTS.md` so a coding agent uses FoxAPIs for the job.

| Starter | What it does | Call |
|---|---|---|
| [Lead finder](lead-finder) | Type a company website and a person's name and get their best work email with its verification status. | `POST /v1/find_email` |
| [Funding tracker](funding-tracker) | New private raises (SEC Form D filings), newest first, filtered by state, industry or size. | `POST /v1/raises/form-d/list` |
| [Is this company real?](is-this-company-real) | Type a UK company name and see whether it is on the official register: status, incorporation date, address and who controls it. | `GET /v1/companies/search` |
| [Supabase edge function](supabase-edge-function) | Calls FoxAPIs from a Supabase function with the key in a secret | `POST /v1/find_email` |

Get a key: https://foxapis.com/trial?ref=gh-templates . Costs: https://foxapis.com/pricing?ref=gh-templates . All calls: https://foxapis.com/openapi.json .

Status: private until its owner approves making it public.

---

Part of the Fox family, made by one developer: [FoxAPIs](https://foxapis.com), [FoxPlug](https://foxplug.com), [GetFoxChat](https://getfoxchat.com) and [MentionFox](https://mentionfox.com). Every product is listed at https://github.com/OsakaSaul/OsakaSaul .
