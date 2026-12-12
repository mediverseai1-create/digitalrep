import Link from "next/link";
import { notFound } from "next/navigation";
import { Launch } from "@/components/Chrome";
import { LIMITS, PRICING } from "@/lib/plans";

const rows: [string, string, string, string][] = [
  ["AI test calls per month", `${LIMITS.growth}`, `${LIMITS.pro}`, `${LIMITS.enterprise}`],
  ["Agents, playbooks and guardrails", "✓", "✓", "✓"],["Knowledge base", "✓", "✓", "✓"],["Contacts and CSV import/export", "✓", "✓", "✓"],
  ["Call assessment and coaching", "✓", "✓", "✓"],["Analytics", "✓", "✓", "✓"],["Webhooks and Slack", "✓", "✓", "✓"],
  ["Onboarding", "Self-serve", "Guided", "Tailored"],["Custom terms", "—", "—", "✓"],["Live telephony", "Planned", "Planned", "Planned"],
];

export default async function Page({ params }: { params: Promise<{ motion: string }> }) {
  const { motion } = await params;
  if (motion !== "inbound" && motion !== "outbound") notFound();
  const p = PRICING[motion], other = motion === "inbound" ? "outbound" : "inbound";
  const plans = [["Growth", p.growth, "For a first agent in regular use.", "/signup"], ["Pro", p.pro, "For teams running several motions.", "/demo"], ["Enterprise", "Custom", "For organisations with specific controls.", "/demo"]];
  return (
    <>
      <section className="page-hero"><div className="wrap"><h1>{p.title}</h1><p>{p.sub}</p></div></section>
      <section className="pb-20"><div className="wrap grid3">{plans.map(([n, price, d, href], i) => (
        <div className={`card ${i === 1 ? "!border-[#c64a2a]" : ""}`} key={n}>
          <h3>{n} {i === 1 && <span className="tag">Most popular</span>}</h3><p className="my-4 text-4xl">{price}</p><p className="muted mb-4">{d}</p>
          <ul className="mb-6 space-y-2">{rows.slice(0, 7).map((r) => <li key={r[0]}>✓ {r[0]}{r === rows[0] ? `: ${r[i + 1]}` : ""}</li>)}</ul>
          <Link href={href} className="btn">{i === 0 ? "Get started" : "Talk to sales"}</Link>
        </div>))}</div></section>
      <section className="sec sand"><div className="wrap">
        <div className="head"><h2>Add {other} to your plan</h2><p>Use the same workspace, contacts and knowledge for both motions.</p><p><Link className="btn mt-4" href={`/pricing/${other}`}>See {other} pricing</Link></p></div>
        <div className="card scroll"><table><thead><tr><th>Compare plans</th><th>Growth</th><th>Pro</th><th>Enterprise</th></tr></thead><tbody>{rows.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i}>{c}</td>)}</tr>)}</tbody></table></div>
      </div></section>
      <section className="sec"><div className="wrap prose">
        <h2>Frequently asked questions</h2>
        {[["Is there a free plan?", `Yes. It includes ${LIMITS.free} test calls a month.`],["What counts as a call?","Each conversation you start counts once against the monthly allowance."],["Can it phone my prospects?","Not yet. Conversations run in the browser; telephone delivery is planned."],["When is a paid plan activated?","After we confirm your payment. A redirect back to the site does not unlock anything by itself."]].map(([q, a]) => <details key={q} className="card mb-3"><summary className="cursor-pointer font-semibold">{q}</summary><p className="mt-3">{a}</p></details>)}
      </div></section>
      <Launch />
    </>
  );
}
