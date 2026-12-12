"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { listen, speak, type Turn } from "@/components/speech";
import { endCall, sendTurn, startCall } from "./actions";

type Option = { id: string; name: string; language?: string };
export default function Call({ agents, contacts }: { agents: Option[]; contacts: Option[] }) {
  const router = useRouter();
  const [agent, setAgent] = useState(agents[0].id);
  const [contact, setContact] = useState("");
  const [call, setCall] = useState("");
  const [turns, setTurns] = useState<Turn[]>([]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const lang = agents.find((a) => a.id === agent)?.language ?? "en-US";

  async function run(fn: () => Promise<void>) { setBusy(true); setError(""); try { await fn(); } catch { setError("Connection problem. Please retry."); } finally { setBusy(false); } }
  const send = (message: string) => run(async () => {
    if (!message.trim()) return;
    const r = await sendTurn(call, message);
    if (!r.turns) return setError(r.error ?? "Failed.");
    setTurns(r.turns); setText(""); speak(r.turns[r.turns.length - 1].text, lang);
  });

  if (!call) return (
    <div className="card form">
      <label>Agent<select className="field" value={agent} onChange={(e) => setAgent(e.target.value)}>{agents.map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}</select></label>
      <label>Contact (optional)<select className="field" value={contact} onChange={(e) => setContact(e.target.value)}><option value="">No contact</option>{contacts.map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}</select></label>
      {error && <p className="note">{error}</p>}
      <button className="sbtn justify-self-start" disabled={busy} onClick={() => run(async () => { const r = await startCall(agent, contact); if (r.id) setCall(r.id); else setError(r.error ?? "Failed."); })}>Start call</button>
    </div>
  );
  return (
    <div className="card flex flex-col gap-3">
      <p className="muted">You play the buyer. Speak or type.</p>
      {turns.map((t, i) => <p key={i} className={`bubble ${t.role === "user" ? "me" : ""}`}>{t.text}</p>)}
      {busy && <p className="muted" aria-live="polite">Working…</p>}
      {error && <p className="note">{error}</p>}
      <form className="flex flex-wrap gap-2" onSubmit={(e) => { e.preventDefault(); send(text); }}>
        <input className="field flex-1" value={text} onChange={(e) => setText(e.target.value)} maxLength={1000} placeholder="Say something as the buyer" aria-label="Your message" />
        <button className="sbtn" disabled={busy}>Send</button>
        <button type="button" className="ghost" disabled={busy} onClick={() => listen(lang, send, () => setError("Voice input is not available in this browser."))}>Speak</button>
        <button type="button" className="ghost" disabled={busy || !turns.length} onClick={() => run(async () => { const r = await endCall(call); if (r.id) router.push(`/app/calls/${r.id}`); else setError(r.error ?? "Failed."); })}>End and review</button>
      </form>
    </div>
  );
}
