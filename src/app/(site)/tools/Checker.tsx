"use client";
import { useState } from "react";

export default function Checker() {
  const [out, setOut] = useState("");
  return (
    <form className="card form" onSubmit={async (e) => {
      e.preventDefault(); const q = new URLSearchParams(new FormData(e.currentTarget) as unknown as Record<string, string>); setOut("Checking…");
      const d = await fetch(`/api/dns?${q}`).then((r) => r.json()).catch(() => ({ error: "Lookup failed." }));
      setOut(d.error ?? (d.records.length ? d.records.join("\n") : "No matching record found."));
    }}>
      <label>Check<select name="type" className="field"><option value="spf">SPF</option><option value="dmarc">DMARC</option><option value="dkim">DKIM</option><option value="mx">MX</option><option value="bimi">BIMI</option></select></label>
      <label>Domain<input name="domain" className="field" required placeholder="example.com" /></label>
      <label>DKIM selector (DKIM only)<input name="selector" className="field" defaultValue="default" /></label>
      <button className="sbtn justify-self-start">Run check</button>
      <pre className="whitespace-pre-wrap break-all" aria-live="polite">{out}</pre>
    </form>
  );
}
