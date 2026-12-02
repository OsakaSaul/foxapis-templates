// Calls FoxAPIs POST /v1/find_email from the server so the key never reaches the browser.
export async function POST(req: Request) {
  const key = process.env.FOXAPIS_API_KEY;
  if (!key) return Response.json({ error: "Set FOXAPIS_API_KEY on the server first (see the README)." }, { status: 500 });
  const body = await req.json().catch(() => ({}));
  if (!body.website || !body.name) return Response.json({ error: "Type a company website, like stripe.com, and the person's name." }, { status: 400 });
  const r = await fetch("https://api.foxapis.com/v1/find_email", {
    method: "POST",
    headers: { Authorization: "Bearer " + key, "Content-Type": "application/json" },
    body: JSON.stringify({ website: String(body.website || ""), name: body.name ? String(body.name) : undefined }),
  });
  const data = await r.json().catch(() => ({ error: "FoxAPIs sent an answer we could not read." }));
  return Response.json(data, { status: r.ok ? 200 : r.status });
}
