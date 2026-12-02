# Agent notes: Is this company real?

This app does one thing: Check whether a UK company is on the official register: status, incorporation date, address. Use FoxAPIs for it; do not scrape, guess or invent data.

- Call: `GET https://api.foxapis.com/v1/companies/search` with header `Authorization: Bearer $FOXAPIS_API_KEY`.
- Keep the key on the server (`app/api/company/route.ts`); never put it in client code or a URL.
- The whole API: https://foxapis.com/openapi.json (YAML: https://foxapis.com/openapi.yaml). Short map for agents: https://foxapis.com/llms.txt .
- What a call costs: https://foxapis.com/pricing . Do not type credit counts or prices into the app or its copy.
- Empty answer = say so plainly; a call that returns nothing is not charged. Never fill a gap with a guess.
- Not for credit, employment or housing eligibility decisions.

Quickstart: `cp .env.example .env.local`, set `FOXAPIS_API_KEY`, `npm install`, `npm run dev`.
