import { connection } from "next/server";
import { session } from "@/lib/supabase";
import { label } from "../ui";

const days = () => Array.from({ length: 30 }, (_, i) => new Date(Date.now() - (29 - i) * 864e5).toISOString().slice(0, 10));

export default async function Page() {
  await connection();
  const { s } = await session();
  const range = days();
  const { data } = await s.from("calls").select("outcome,score,created_at").gte("created_at", range[0]).limit(10000);
  const calls = data ?? [];
  const scored = calls.filter((c) => c.score != null);
  const pct = (o: string) => (scored.length ? Math.round((100 * scored.filter((c) => c.outcome === o).length) / scored.length) : 0);
  const volume = range.map((d) => calls.filter((c) => c.created_at.startsWith(d)).length);
  const max = Math.max(1, ...volume);
  const stats: [string, number | string][] = [["Calls (30 days)", calls.length], ["Average score", scored.length ? Math.round(scored.reduce((a, c) => a + c.score!, 0) / scored.length) : "n/a"], ["Qualified rate", `${pct("qualified")}%`], ["Booking rate", `${pct("meeting_booked")}%`]];
  return (
    <>
      <h1>Analytics</h1>
      <div className="grid4">{stats.map(([l, v]) => <div className="card" key={l}><span className="muted">{l}</span><p className="text-4xl">{v}</p></div>)}</div>
      <div className="card"><h3>Calls per day</h3><div className="mt-4 flex h-44 items-end gap-1">{volume.map((v, i) => <i key={range[i]} title={`${range[i]}: ${v}`} className="flex-1 rounded-t bg-[#c64a2a]" style={{ height: `${(100 * v) / max}%`, minHeight: 2 }} />)}</div><div className="muted flex justify-between text-xs"><span>{range[0]}</span><span>{range[29]}</span></div></div>
      <div className="card"><h3>Outcomes</h3>{["meeting_booked","qualified","follow_up","support","not_interested"].map((o) => <div key={o} className="mt-3"><div className="flex justify-between text-sm"><span>{label(o)}</span><span>{pct(o)}%</span></div><div className="h-2 rounded bg-black/5"><div className="h-2 rounded bg-[#c64a2a]" style={{ width: `${pct(o)}%` }} /></div></div>)}</div>
    </>
  );
}
