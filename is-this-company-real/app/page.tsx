"use client";
import { useState } from "react";

export default function Page() {
  const [q, setQ] = useState("");
  const [busy, setBusy] = useState(false);
  const [out, setOut] = useState<any>(null);
  async function go(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setOut(null);
    const r = await fetch("/api/company?q=" + encodeURIComponent(q));
    setOut(await r.json()); setBusy(false);
  }
  const rows: any[] = Array.isArray(out) ? out : [];
  return (
    <main>
      <h1>Is this company real?</h1>
      <p>UK companies only. We check the official register and show what it says, nothing more.</p>
      <form onSubmit={go}>
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Company name, like Tesco" required />
        <button disabled={busy}>{busy ? "Checking..." : "Check"}</button>
      </form>
      {out && out.error && <p className="err">{String(out.error)}</p>}
      {rows.length > 0 && (
        <div className="scroll"><table><thead><tr><th>Company</th><th>Number</th><th>Status</th><th>Incorporated</th><th>Town</th></tr></thead><tbody>
          {rows.map((r) => (<tr key={r.company_number}><td>{r.company_name}</td><td>{r.company_number}</td><td className={r.company_status === "active" ? "ok" : "err"}>{r.company_status}</td><td>{r.incorporation_date}</td><td>{r.reg_address_locality}</td></tr>))}
        </tbody></table></div>
      )}
      {out && !out.error && rows.length === 0 && <p className="err">Not on the UK register under that name. That is not proof it does not exist elsewhere.</p>}
    </main>
  );
}
