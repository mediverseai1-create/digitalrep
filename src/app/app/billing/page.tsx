import Link from "next/link";
import { session } from "@/lib/supabase";
import { LIMITS, paymentLink, type PlanId } from "@/lib/plans";

export default async function Page() {
  const { s, org, user } = await session();
  const month = new Date(); month.setUTCDate(1); month.setUTCHours(0, 0, 0, 0);
  const { count } = await s.from("usage_events").select("*", { count: "exact", head: true }).gte("created_at", month.toISOString());
  const cap = LIMITS[org.plan as PlanId];
  return (
    <>
      <h1>Billing</h1>
      <div className="card"><h3 className="capitalize">{org.plan} plan</h3><p className="my-2">{count ?? 0} of {cap} calls used this month</p><div className="h-2 rounded bg-black/5"><div className="h-2 rounded bg-[#c64a2a]" style={{ width: `${Math.min(100, (100 * (count ?? 0)) / cap)}%` }} /></div></div>
      <div className="grid2">{(["growth","pro"] as const).map((p) => { const link = paymentLink(p); return (
        <div className="card" key={p}><h3 className="capitalize">{p}</h3><p className="muted my-2">{LIMITS[p]} calls a month</p>
          {org.plan === p ? <span className="tag">Current plan</span> : link ? <a className="sbtn inline-block" href={`${link}${link.includes("?") ? "&" : "?"}prefilled_email=${encodeURIComponent(user.email ?? "")}`} rel="noreferrer">Upgrade</a> : <Link className="ghost inline-block" href="/demo">Contact us to upgrade</Link>}
        </div>); })}</div>
      <p className="note">Plans change only after payment is confirmed by our team. Returning from checkout does not activate anything by itself.</p>
    </>
  );
}
