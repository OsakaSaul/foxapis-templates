// Calls FoxAPIs POST /v1/raises/form-d/list from the server so the key never reaches the browser.
export async function POST(req: Request) {
  const key = process.env.FOXAPIS_API_KEY;
  if (!key) return Response.json({ error: "Set FOXAPIS_API_KEY on the server first (see the README)." }, { status: 500 });
  const body = await req.json().catch(() => ({}));
  const r = await fetch("https://api.foxapis.com/v1/raises/form-d/list", {
    method: "POST",
    headers: { Authorization: "Bearer " + key, "Content-Type": "application/json" },
    body: JSON.stringify({ state: body.state || undefined, industry: body.industry || undefined, amount_min: body.amount_min || undefined, limit: 25 }),
  });
  const data = await r.json().catch(() => ({ error: "FoxAPIs sent an answer we could not read." }));
  return Response.json(data, { status: r.ok ? 200 : r.status });
}
