import Link from "next/link";
import { notFound } from "next/navigation";
import { Launch } from "@/components/Chrome";
import { STORIES } from "@/content/articles";

export default async function Page({ params }: { params: Promise<{ slug?: string[] }> }) {
  const { slug } = await params;
  const s = slug && STORIES.find((x) => x.slug === slug[0]);
  if (slug && (!s || slug.length > 1)) notFound();
  return (
    <>
      <section className="page-hero"><div className="wrap">
        <span className="tag">{s ? "Illustrative scenario, not a real customer" : "Illustrative scenarios"}</span>
        <h1 className="mt-5">{s ? `How ${s.name} might approach ${s.goal}` : "What could your agent take on?"}</h1>
        <p>{s ? `${s.industry}: a worked example of setting up DigitalRep.` : "DigitalRep is new, so these are worked examples rather than customer claims."}</p>
      </div></section>
      {s ? (
        <article className="wrap prose pb-20">
          <h2>The situation</h2><p>{s.name} is a fictional {s.industry.toLowerCase()} business. Enquiries arrive faster than the team can give each one a thoughtful first conversation, and notes are inconsistent.</p>
          <h2>The setup</h2><p>The team creates an agent focused on {s.goal}. They paste in product notes, write three qualification criteria and add guardrails against discounts and delivery promises.</p>
          <h2>Rehearsal</h2><p>Before trusting it, they run conversations covering price, timing and an unhappy caller. Each review suggests edits, which they apply to the playbook.</p>
          <h2>What to measure</h2><p>Share of conversations marked qualified, meetings agreed, average review score and the objections that still need work.</p>
          <p><Link href="/customers" className="accent">← All scenarios</Link></p>
        </article>
      ) : (
        <section className="sec"><div className="wrap grid3">{STORIES.map((x) => <Link className="card" key={x.slug} href={`/customers/${x.slug}`}><span className="tag">{x.industry}</span><h3 className="mt-4">{x.name}: {x.goal}</h3><p className="accent mt-4">Read scenario →</p></Link>)}</div></section>
      )}
      <Launch />
    </>
  );
}
