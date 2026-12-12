import Link from "next/link";
import { Launch } from "@/components/Chrome";
export const metadata = { title: "About us" };
export default function Page() {
  return (
    <>
      <section className="page-hero"><div className="wrap"><h1>Sound like you care.</h1><p>DigitalRep exists so that fewer buyers are ignored and more conversations start well.</p></div></section>
      <section className="sec"><div className="wrap grid2">
        <div><h2>Helping teams grow with care</h2><p className="muted mt-4">Most sales problems are attention problems. People ask a question and wait too long, or get an answer that ignores what they said. We build tools that help teams prepare, respond and learn.</p></div>
        <div className="dark p-8"><h2>Good work at any hour</h2><p className="mt-4 opacity-80">An agent does not tire at the fortieth call. People should still decide what it says and when a human takes over.</p></div>
      </div></section>
      <section className="sec sand"><div className="wrap"><div className="head"><h2>What we hold to</h2></div><div className="grid3">
        {[["Say what is true","Planned features are labelled. Sample data is marked."],["Keep people in charge","Guardrails and review come first."],["Respect the buyer","Opt-outs are honoured and pressure is not a tactic."]].map(([a, b]) => <div className="card" key={a}><h3>{a}</h3><p className="muted mt-3">{b}</p></div>)}
      </div></div></section>
      <section className="sec" id="opportunities"><div className="wrap head"><h2>Work with us</h2><p>There are no open roles listed right now. You are welcome to introduce yourself.</p><p><Link href="/demo" className="btn mt-4">Get in touch</Link></p></div></section>
      <Launch />
    </>
  );
}
