// Supabase edge function (Deno). Calls FoxAPIs from the server with the key kept in a Supabase secret.
// Deploy: supabase functions deploy foxapis-find-email   Secret: supabase secrets set FOXAPIS_API_KEY=<your key>
const CORS = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type" };

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  const key = Deno.env.get("FOXAPIS_API_KEY");
  if (!key) return Response.json({ error: "Set the FOXAPIS_API_KEY secret first (see the README)." }, { status: 500, headers: CORS });
  const body = await req.json().catch(() => ({}));
  if (!body.website || !body.name) return Response.json({ error: "Send { website: \"stripe.com\", name: \"Person Name\" }." }, { status: 400, headers: CORS });
  const r = await fetch("https://api.foxapis.com/v1/find_email", {
    method: "POST",
    headers: { Authorization: "Bearer " + key, "Content-Type": "application/json" },
    body: JSON.stringify({ website: String(body.website), name: body.name ? String(body.name) : undefined }),
  });
  const data = await r.json().catch(() => ({ error: "FoxAPIs sent an answer we could not read." }));
  return Response.json(data, { status: r.ok ? 200 : r.status, headers: CORS });
});
