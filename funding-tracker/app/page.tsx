"use client";
import { useState } from "react";

export default function Page() {
  const [state, setState] = useState("");
  const [industry, setIndustry] = useState("");
  const [min, setMin] = useState("");
  const [busy, setBusy] = useState(false);
  const [out, setOut] = useState<any>(null);
  async function go(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setOut(null);
    const r = await fetch("/api/raises", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ state, industry, amount_min: min }) });
    setOut(await r.json()); setBusy(false);
  }
  const rows: any[] = Array.isArray(out) ? out : out && (out.rows || out.results || out.filings) || [];
  return (
    <main>
      <h1>Funding tracker</h1>
      <p>Private raises filed with the SEC (Form D), newest first. Leave a box empty to skip that filter.</p>
      <form onSubmit={go}>
        <input value={state} onChange={(e) => setState(e.target.value)} placeholder="State, like CA" />
        <input value={industry} onChange={(e) => setIndustry(e.target.value)} placeholder="Industry" />
        <input value={min} onChange={(e) => setMin(e.target.value)} placeholder="Smallest amount" />
        <button disabled={busy}>{busy ? "Loading..." : "Show raises"}</button>
      </form>
      {out && out.error && <p className="err">{String(out.error)}</p>}
      {rows.length > 0 && (
        <div className="scroll"><table><thead><tr><th>Company</th><th>Filed</th><th>Amount</th><th>Source</th></tr></thead><tbody>
          {rows.map((r, i) => (<tr key={i}><td>{r.issuer}</td><td>{r.filed}</td><td>{typeof r.sold_usd === "number" ? "$" + r.sold_usd.toLocaleString("en-US") : ""}</td><td>{r.source_url ? <a href={r.source_url} target="_blank" rel="noopener">filing</a> : ""}</td></tr>))}
        </tbody></table></div>
      )}
      {out && !out.error && rows.length === 0 && <p>No raises match. You were not charged.</p>}
    </main>
  );
}
