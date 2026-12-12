"use client";
import { useRef, useState } from "react";
import { listen, speak, type Turn } from "./speech";

export default function VoiceDemo() {
  const [turns, setTurns] = useState<Turn[]>([]);
  const [status, setStatus] = useState("");
  const [text, setText] = useState("");
  const [tone, setTone] = useState("confident");
  const ref = useRef<Turn[]>([]);

  async function send(message: string) {
    ref.current = [...ref.current, { role: "user", text: message }];
    setTurns(ref.current); setStatus("Thinking…");
    try {
      const r = await fetch("/api/demo-voice", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ tone, messages: ref.current.slice(-10) }) });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error);
      ref.current = [...ref.current, { role: "agent", text: d.text }];
      setTurns(ref.current); setStatus(""); speak(d.text);
    } catch (e) { setStatus((e as Error).message); }
  }
  const talk = () => { setStatus("Listening…"); listen("en-US", send, () => setStatus("Voice input unavailable. Type below instead.")); };

  return (
    <div className="helmet">
      <div className="visor">
        <small className="tracking-[.2em]">INCOMING CALL</small>
        <strong className="text-xl text-white">DigitalRep voice agent</strong>
        <button type="button" className="call-btn" onClick={talk} aria-label="Tap to talk">✆</button>
        <small className="tracking-[.2em]">TAP TO TALK</small>
        <p className="line-clamp-3 max-w-xs text-sm" aria-live="polite">{status || turns.at(-1)?.text}</p>
        <form className="flex max-w-full gap-2" onSubmit={(e) => { e.preventDefault(); if (text.trim()) { send(text.trim()); setText(""); } }}>
          <input value={text} onChange={(e) => setText(e.target.value)} maxLength={300} placeholder="or type here" aria-label="Message the demo agent" className="w-28 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-sm text-white" />
          <select value={tone} onChange={(e) => setTone(e.target.value)} aria-label="Voice style" className="rounded-full border border-white/20 bg-black px-2 text-sm">
            <option value="confident">Confident</option><option value="warm">Warm</option><option value="concise">Concise</option>
          </select>
        </form>
      </div>
    </div>
  );
}
