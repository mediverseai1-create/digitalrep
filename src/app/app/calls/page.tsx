import Link from "next/link";
import { session } from "@/lib/supabase";
import { label, Msg, type Search } from "../ui";

export default async function Page({ searchParams }: Search) {
  const { s } = await session();
  const { outcome } = await searchParams;
  let q = s.from("calls").select("id,outcome,score,summary,created_at,agents(name),contacts(name)").order("created_at", { ascending: false }).limit(200);
  if (outcome) q = q.eq("outcome", outcome);
  const { data } = await q;
  return (
    <>
      <h1>Call logs</h1><Msg searchParams={searchParams} />
      <div className="flex flex-wrap gap-2"><form className="flex gap-2"><select className="field" name="outcome" defaultValue={outcome}><option value="">All outcomes</option>{["meeting_booked","qualified","follow_up","support","not_interested"].map((o) => <option key={o} value={o}>{label(o)}</option>)}</select><button className="ghost">Filter</button></form><a download className="ghost" href="/app/export?type=calls">Export CSV</a></div>
      <div className="card scroll"><table><thead><tr><th>When</th><th>Agent</th><th>Contact</th><th>Outcome</th><th>Score</th></tr></thead><tbody>{data?.map((c) => <tr key={c.id}><td><Link className="accent" href={`/app/calls/${c.id}`}>{new Date(c.created_at).toLocaleString("en-GB")}</Link></td><td>{(c.agents as unknown as { name: string } | null)?.name}</td><td>{(c.contacts as unknown as { name: string } | null)?.name ?? "n/a"}</td><td>{label(c.outcome)}</td><td>{c.score ?? "n/a"}</td></tr>)}</tbody></table>{!data?.length && <p className="muted p-3">No calls yet.</p>}</div>
    </>
  );
}
