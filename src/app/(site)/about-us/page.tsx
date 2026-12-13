import { Launch } from "@/components/Chrome";
export const metadata = { title: "About us" };
export default function Page() {
  return (
    <>
      <section className="page-hero"><div className="wrap"><h1>The AI layer for revenue conversations.</h1><p>DigitalRep builds AI agents that help businesses respond faster, qualify consistently and learn from every conversation.</p></div></section>
      <section className="sec"><div className="wrap grid2">
        <div><h2>Revenue is won in the conversation</h2><p className="muted mt-4">Slow response, inconsistent discovery and unreviewed calls cost businesses pipeline. DigitalRep applies AI to all three: agents converse, the system analyzes, and leaders decide with evidence.</p></div>
        <div className="dark p-8"><h2>AI executes. Leaders govern.</h2><p className="mt-4 opacity-80">Agents apply your playbook consistently. Your team sets the guardrails and decides when a person takes over.</p></div>
      </div></section>
      <section className="sec sand"><div className="wrap"><div className="head"><h2>What we hold to</h2></div><div className="grid3">
        {[["Say what is true","Sample data and illustrative scenarios are always marked."],["Keep people in charge","Guardrails and review come first."],["Respect the buyer","Opt-outs are honored and pressure is not a tactic."]].map(([a, b]) => <div className="card" key={a}><h3>{a}</h3><p className="muted mt-3">{b}</p></div>)}
      </div></div></section>
      <Launch />
    </>
  );
}
