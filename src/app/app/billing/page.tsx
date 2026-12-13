import { session } from "@/lib/supabase";
import { LIMITS, PAID, paymentLink, type PlanId } from "@/lib/plans";

export default async function Page() {
  const { s, org, user } = await session();
  const month = new Date(); month.setUTCDate(1); month.setUTCHours(0, 0, 0, 0);
  const { count } = await s.from("usage_events").select("*", { count: "exact", head: true }).gte("created_at", month.toISOString());
  const cap = LIMITS[org.plan as PlanId];
  const checkout = (link: string) => `${link}?${new URLSearchParams({ client_reference_id: org.id, prefilled_email: user.email ?? "" })}`;
  return (
    <>
      <h1>Billing</h1>
      <div className="card"><h3 className="capitalize">{org.plan} plan</h3><p className="my-2">{count ?? 0} of {cap} calls used this month</p><div className="h-2 rounded bg-black/5"><div className="h-2 rounded bg-[#c64a2a]" style={{ width: `${Math.min(100, (100 * (count ?? 0)) / cap)}%` }} /></div></div>
      <div className="grid3">{PAID.map((p) => { const link = paymentLink(p.id); return (
        <div className="card" key={p.id}><h3>{p.name}</h3><p className="my-2 text-3xl">{p.price}</p><p className="muted mb-3">{LIMITS[p.id]} calls a month</p>
          {org.plan === p.id ? <span className="tag">Current plan</span>
            : org.plan === "free" && link ? <a className="sbtn inline-block" href={checkout(link)} rel="noreferrer">Subscribe</a>
            : <p className="muted text-sm">{org.plan === "free" ? "Checkout is temporarily unavailable." : "To move to this plan, cancel your current subscription first."}</p>}
        </div>); })}</div>
      <p className="note">Your plan changes once Stripe confirms the payment to our server, usually within a minute. Returning from checkout does not activate anything by itself.</p>
    </>
  );
}
