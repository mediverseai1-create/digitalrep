import Link from "next/link";
import { session } from "@/lib/supabase";
import { LIMITS, type PlanId } from "@/lib/plans";
import { label } from "./ui";

export default async function Page() {
  const { s, org } = await session();
  const month = new Date(); month.setUTCDate(1); month.setUTCHours(0, 0, 0, 0);
  const count = (t: string) => s.from(t).select("*", { count: "exact", head: true });
  const [agents, contacts, calls, used, recent] = await Promise.all([count("agents"), count("contacts"), count("calls"), count("usage_events").gte("created_at", month.toISOString()), s.from("calls").select("id,outcome,score,summary,created_at").order("created_at", { ascending: false }).limit(5)]);
  const stats: [string, number | string][] = [["Agents", agents.count ?? 0], ["Contacts", contacts.count ?? 0], ["Calls", calls.count ?? 0], ["Used this month", `${used.count ?? 0} / ${LIMITS[org.plan as PlanId]}`]];
  return (
    <>
      <h1>Overview</h1>
      {!agents.count && <p className="note">Start by <Link className="accent" href="/app/agents">creating your first agent</Link>, then run a <Link className="accent" href="/app/test-call">test call</Link>.</p>}
      <div className="grid4">{stats.map(([l, v]) => <div className="card" key={l}><span className="muted">{l}</span><p className="text-4xl">{v}</p></div>)}</div>
      <div className="card scroll"><h3>Recent calls</h3>
        {recent.data?.length ? <table><tbody>{recent.data.map((c) => <tr key={c.id}><td><Link className="accent" href={`/app/calls/${c.id}`}>{new Date(c.created_at).toLocaleString("en-GB")}</Link></td><td>{label(c.outcome)}</td><td>{c.score ?? "n/a"}</td><td>{c.summary}</td></tr>)}</tbody></table> : <p className="muted mt-2">No calls yet.</p>}
      </div>
    </>
  );
}
