# FoxAPIs from a Supabase edge function

Why: apps built in Lovable or Bolt are deployed onto Supabase, and the chat connectors used while building do not reach the shipped app. This function is how the shipped app calls FoxAPIs in production, with the key kept as a Supabase secret.

```bash
supabase functions deploy foxapis-find-email
supabase secrets set FOXAPIS_API_KEY=<your key from https://foxapis.com/trial>
```

Call it from the app: `supabase.functions.invoke("foxapis-find-email", { body: { website: "stripe.com" } })`.
Copy the folder and change the URL and body to use any other call; the full list is https://foxapis.com/openapi.json . What a call costs: https://foxapis.com/pricing .
