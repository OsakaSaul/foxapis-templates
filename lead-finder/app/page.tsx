"use client";
import { useState } from "react";

export default function Page() {
  const [website, setWebsite] = useState("");
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);
  const [out, setOut] = useState<any>(null);
  async function go(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setOut(null);
    const r = await fetch("/api/find-email", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ website, name }) });
    setOut(await r.json()); setBusy(false);
  }
  return (
    <main>
      <h1>Lead finder</h1>
      <p>Company website, and the person's name if you know it. We show the best email and whether it checks out.</p>
      <form onSubmit={go}>
        <input value={website} onChange={(e) => setWebsite(e.target.value)} placeholder="stripe.com" required />
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Person's name" required />
        <button disabled={busy}>{busy ? "Looking..." : "Find email"}</button>
      </form>
      {out && out.error && <p className="err">{out.error}</p>}
      {out && !out.error && (out.email ? (
        <p className="ok"><b>{out.email}</b> <span>({out.email_status || "unchecked"})</span></p>
      ) : <p>No email found for that company. You were not charged.</p>)}
    </main>
  );
}
