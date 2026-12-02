// Calls FoxAPIs GET /v1/companies/search from the server so the key never reaches the browser.
export async function GET(req: Request) {
  const key = process.env.FOXAPIS_API_KEY;
  if (!key) return Response.json({ error: "Set FOXAPIS_API_KEY on the server first (see the README)." }, { status: 500 });
  const q = new URL(req.url).searchParams.get("q") || "";
  if (!q) return Response.json({ error: "Type a company name." }, { status: 400 });
  const r = await fetch("https://api.foxapis.com/v1/companies/search?q=" + encodeURIComponent(q) + "&page_size=10", { headers: { Authorization: "Bearer " + key } });
  const data = await r.json().catch(() => ({ error: "FoxAPIs sent an answer we could not read." }));
  return Response.json(data, { status: r.ok ? 200 : r.status });
}
