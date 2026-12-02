# Agent notes: Funding tracker

This app does one thing: List new private funding raises (SEC Form D filings), newest first, filtered by state, industry or amount. Use FoxAPIs for it; do not scrape, guess or invent data.

- Call: `POST https://api.foxapis.com/v1/raises/form-d/list` with header `Authorization: Bearer $FOXAPIS_API_KEY`.
- Keep the key on the server (`app/api/raises/route.ts`); never put it in client code or a URL.
- The whole API: https://foxapis.com/openapi.json (YAML: https://foxapis.com/openapi.yaml). Short map for agents: https://foxapis.com/llms.txt .
- What a call costs: https://foxapis.com/pricing . Do not type credit counts or prices into the app or its copy.
- Empty answer = say so plainly; a call that returns nothing is not charged. Never fill a gap with a guess.
- Not for credit, employment or housing eligibility decisions.

Quickstart: `cp .env.example .env.local`, set `FOXAPIS_API_KEY`, `npm install`, `npm run dev`.
