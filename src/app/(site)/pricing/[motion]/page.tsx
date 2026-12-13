import Link from "next/link";
import { notFound } from "next/navigation";
import { Launch } from "@/components/Chrome";
import { LIMITS, PAID, PRICING } from "@/lib/plans";

const all = (v: string) => [v, v, v];
const rows: string[][] = [
  ["AI test calls per month", ...PAID.map((p) => String(LIMITS[p.id]))],
  ...["Agents, playbooks and guardrails", "Knowledge base", "Contacts and CSV import/export", "Call assessment and coaching", "Analytics", "Webhooks and Slack"].map((f) => [f, ...all("✓")]),
  ["Live telephony", ...all("Planned")],
];

export default async function Page({ params }: { params: Promise<{ motion: string }> }) {
  const { motion } = await params;
  if (motion !== "inbound" && motion !== "outbound") notFound();
  const p = PRICING[motion], other = motion === "inbound" ? "outbound" : "inbound";
  return (
    <>
      <section className="page-hero"><div className="wrap"><h1>{p.title}</h1><p>{p.sub}</p></div></section>
      <section className="pb-20"><div className="wrap grid3">{PAID.map((plan, i) => (
        <div className={`card ${i === 1 ? "!border-[#c64a2a]" : ""}`} key={plan.id}>
          <h3>{plan.name} {i === 1 && <span className="tag">Most popular</span>}</h3><p className="my-4 text-4xl">{plan.price}</p><p className="muted mb-4">{plan.blurb}</p>
          <ul className="mb-6 space-y-2">{rows.slice(0, 7).map((r, n) => <li key={r[0]}>✓ {r[0]}{n === 0 ? `: ${r[i + 1]}` : ""}</li>)}</ul>
          <Link href="/signup" className="btn">Get started</Link>
        </div>))}</div>
        <p className="wrap muted mt-6 text-center">Need custom limits or terms? <Link href="/demo" className="accent">Talk to us about Enterprise →</Link></p></section>
      <section className="sec sand"><div className="wrap">
        <div className="head"><h2>Add {other} to your plan</h2><p>Use the same workspace, contacts and knowledge for both motions.</p><p><Link className="btn mt-4" href={`/pricing/${other}`}>See {other} pricing</Link></p></div>
        <div className="card scroll"><table><thead><tr><th>Compare plans</th><th>Starter</th><th>Plus</th><th>Pro</th></tr></thead><tbody>{rows.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i}>{c}</td>)}</tr>)}</tbody></table></div>
      </div></section>
      <section className="sec"><div className="wrap prose">
        <h2>Frequently asked questions</h2>
        {[["Is there a free plan?", `Yes. It includes ${LIMITS.free} test calls a month.`],["What counts as a call?","Each conversation you start counts once against the monthly allowance."],["Can it phone my prospects?","Not yet. Conversations run in the browser; telephone delivery is planned."],["When is a paid plan activated?","Once Stripe confirms your payment to our server. A redirect back to the site does not unlock anything by itself."]].map(([q, a]) => <details key={q} className="card mb-3"><summary className="cursor-pointer font-semibold">{q}</summary><p className="mt-3">{a}</p></details>)}
      </div></section>
      <Launch />
    </>
  );
}
