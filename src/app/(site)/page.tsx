import Link from "next/link";
import VoiceDemo from "@/components/VoiceDemo";
import Reel from "@/components/Reel";
import { Actions, Launch } from "@/components/Chrome";
import { STORIES } from "@/content/articles";

const Head = ({ a, b, p }: { a: string; b?: string; p?: string }) => (
  <div className="head"><h2>{a} <span className="accent">{b}</span></h2>{p && <p>{p}</p>}</div>
);
const Lines = ({ rows }: { rows: [string, string][] }) => (
  <div className="rounded-2xl border border-black/5 bg-white p-4 shadow-lg" style={{ color: "var(--ink)" }}>
    {rows.map(([a, b]) => <div key={a} className="flex justify-between gap-3 border-b border-black/5 py-2 last:border-0"><b className="text-sm">{a}</b><span className="muted text-right text-sm">{b}</span></div>)}
  </div>
);
const Tile = ({ title, body, children }: { title: string; body: string; children: React.ReactNode }) => (
  <div><div className="dark mb-4 flex min-h-72 flex-col justify-center p-5">{children}</div><h3>{title}</h3><p className="muted mt-2">{body}</p></div>
);

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <h1>The <span className="accent">AI agent platform</span> that turns sales conversations into pipeline</h1>
            <p className="my-7 max-w-lg text-lg">DigitalRep AI runs discovery from your playbook, decides fit against your criteria, and scores every conversation so revenue leaders act on evidence.</p>
            <Actions />
            <p className="muted mt-8 text-sm">The free plan includes 20 AI calls each month. No card required.</p>
          </div>
          <VoiceDemo />
        </div>
      </section>
      <div className="strip">
        {STORIES.map((s) => <Link key={s.slug} href={`/customers/${s.slug}`}>{s.name}<small>EXAMPLE SCENARIO →</small></Link>)}
      </div>

      <section className="sec sand"><Head a="Hear the AI handle" b="revenue-critical moments" p="Sample lines from five sales motions." /><Reel /></section>

      <section className="sec">
        <div className="wrap">
          <Head a="AI that analyzes, decides" b="and automates" />
          <div className="grid2">
            <div className="card grid gap-6 md:col-span-2 md:grid-cols-2">
              <div><span className="tag">Voice</span><h3 className="mt-4">Voice AI that runs discovery</h3><p className="muted mt-3">The agent questions, answers objections and proposes the next step, live in the browser.</p>
                <div className="mt-8 flex flex-wrap gap-2">{["Discovery & pain","Fit & timing","Objection handling","Book or escalate"].map((t) => <span key={t} className="tag">{t}</span>)}</div></div>
              <div className="dark flex min-h-64 flex-col justify-end p-6">
                <div className="mb-6 flex h-20 items-center gap-[2px]">{Array.from({ length: 48 }, (_, i) => <i key={i} className="flex-1 rounded bg-[#c64a2a]" style={{ height: `${20 + ((i * 37) % 80)}%` }} />)}</div>
                <p className="text-lg">“What happens today when an inquiry arrives after your team has gone home?”</p>
              </div>
            </div>
            <div className="card"><span className="tag">Automation</span><h3 className="my-3">Results delivered without manual entry</h3><p className="muted mb-5">The AI summarizes, scores and labels each reviewed call, then posts it to your webhook or Slack.</p><Lines rows={[["Outcome","Qualified"],["Score","86"],["Summary","Written by AI"],["Delivery","Webhook"]]} /></div>
            <div className="card"><span className="tag">Memory</span><h3 className="my-3">Context before the first word</h3><p className="muted mb-5">Role, company, notes and past outcomes shape each question.</p><Lines rows={[["Priya Nair","Head of Sales"],["Company","Northwind (example)"],["Note","Hiring two reps"]]} /><p className="mt-4">“Priya, with two hires coming, how will you ramp them on objections?”</p></div>
            <div className="card md:col-span-2"><span className="tag">Objections</span><h3 className="my-3">Objections met with a next step</h3><p className="muted mb-5">The AI probes past the first answer and converts concerns into commitments your team can follow up.</p>
              <div className="flex flex-col gap-2"><p className="bubble">“Our reps already cover that.”</p><p className="bubble me">“Fair. Who covers the inquiries that land at nine in the evening?”</p></div></div>
          </div>
        </div>
      </section>

      <section className="sec sand">
        <div className="wrap">
          <Head a="Deploy your selling method" b="as an AI agent" p="Load playbooks, product notes and FAQs. The AI applies them in every conversation." />
          <div className="grid3">
            <Tile title="Codify the playbook" body="Define qualification, positioning and escalation, then validate the agent before it shapes revenue."><Lines rows={[["Tone and pacing","Concise replies"],["Objections","Price answer revised"],["Guardrails","3 active"]]} /></Tile>
            <Tile title="Connect your revenue stack" body="Push outcomes to a webhook or Slack channel and export everything as CSV."><Lines rows={[["CRM","Webhook / CSV"],["Slack","Incoming webhook"],["Export","CSV"],["Internal tools","JSON payload"]]} /></Tile>
            <Tile title="Tune how it sounds" body="Choose tone and language, and keep the persona consistent with your brand."><div className="rounded-2xl bg-white p-4" style={{ color: "var(--ink)" }}><p className="muted text-sm">Voice style</p><div className="mt-3 flex flex-wrap gap-2">{["Warm","Direct","Concise"].map((t) => <span key={t} className="tag">{t}</span>)}</div></div></Tile>
          </div>
        </div>
      </section>

      <section className="sec white">
        <div className="wrap">
          <Head a="An AI coaching loop" b="on every call" />
          <div className="grid4">
            <Tile title="Spot weak replies" body="Each finished call is assessed with concrete coaching points."><Lines rows={[["Turn 4","Needs work"],["Agent","“I can email pricing.”"],["Better","Ask about budget first"]]} /></Tile>
            <Tile title="Revise the playbook" body="Turn feedback into a plain-English change. No code."><Lines rows={[["Before","Email pricing on request"],["After","Tie cost to lost inquiries"]]} /></Tile>
            <Tile title="Set the limits" body="Define what may be said, what may not, and when to hand over."><Lines rows={[["May share","List prices"],["Never","Promise discounts"],["Competitors","Stay factual"]]} /></Tile>
            <Tile title="Rehearse before release" body="Run tough scenarios and compare scores before relying on a change."><Lines rows={[["Price pushback","Example 92"],["Upset customer","Example 88"],["Competitor question","Example 85"]]} /></Tile>
          </div>
        </div>
      </section>

      <section className="sec sand">
        <div className="wrap">
          <Head a="See which conversations" b="create pipeline" />
          <div className="card">
            <div className="mb-4 flex flex-wrap justify-between gap-2"><b>Call analytics</b><span className="tag">Sample data</span></div>
            <div className="grid4">{[["Conversations","248"],["Qualified","97"],["Meetings booked","41"],["Average score","78"]].map(([l, v]) => <div key={l} className="rounded-2xl p-4" style={{ background: "var(--sand)" }}><span className="muted text-sm">{l}</span><p className="text-4xl">{v}</p></div>)}</div>
            <div className="mt-6 flex h-40 items-end gap-2">{[30,48,41,62,55,70,66,84,72,90,81,96].map((h, i) => <i key={i} className="flex-1 rounded-t-lg bg-[#c64a2a]" style={{ height: `${h}%`, opacity: 0.4 + i / 20 }} />)}</div>
          </div>
          <div className="grid3 mt-8">
            {[["Follow the whole funnel","Calls, qualification and bookings from your own records."],["Outcomes on every call","A label, score and summary you can check against the transcript."],["Compare variants","Run agents side by side and keep what works."]].map(([a, b]) => <div key={a}><h3>{a}</h3><p className="muted mt-2">{b}</p></div>)}
          </div>
        </div>
      </section>

      <section className="sec sand">
        <div className="wrap">
          <Head a="Where revenue teams" b="deploy DigitalRep" p="Illustrative scenarios, not customer results." />
          <div className="grid3">
            <div className="dark p-8 md:col-span-2"><p className="stat">24/7</p><p className="mt-3 text-lg">Availability of your AI agent to run conversations and capture what matters.</p><Link href="/customers/home-services" className="accent mt-8 inline-block">After-hours inquiry scenario</Link></div>
            <div className="card"><p className="stat accent">5</p><p className="mt-3">outcome decisions the AI assigns to reviewed calls.</p></div>
            {STORIES.slice(0, 2).map((s) => <Link key={s.slug} href={`/customers/${s.slug}`} className="card"><h3>{s.name}</h3><p className="muted mt-2">An example of {s.goal}.</p></Link>)}
            <div className="card"><p className="stat accent">20</p><p className="mt-3">AI calls a month on the free plan.</p></div>
          </div>
        </div>
      </section>

      <section className="sec white">
        <div className="wrap">
          <Head a="Built for business scale" />
          <div className="grid3">
            <div className="card"><h3>Integrations</h3><ul className="muted mt-3 space-y-2"><li>Webhooks: available</li><li>Slack incoming webhook: available</li><li>CSV import and export: available</li><li>Guardrails on every agent: available</li></ul></div>
            <div className="card"><h3>Trust</h3><p className="muted mt-3">Database row-level security isolates every company workspace.</p><Link href="/security" className="accent mt-4 inline-block">Security details</Link></div>
            <div className="card"><h3>Built on</h3><p className="muted mt-3">Supabase for authentication and data, Google Gemini for conversation and review.</p></div>
          </div>
        </div>
      </section>
      <Launch />
    </>
  );
}
