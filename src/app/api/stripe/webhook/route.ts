import { createClient } from "@supabase/supabase-js";
import { planForAmount } from "@/lib/plans";
import { verifyStripe } from "@/lib/stripe";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function POST(req: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!secret || !url || !key) return new Response("Not configured", { status: 503 });
  const body = await req.text();
  if (!verifyStripe(body, req.headers.get("stripe-signature") ?? "", secret)) return new Response("Bad signature", { status: 400 });

  const event = JSON.parse(body);
  // Test-mode payments use fake cards, so they must never unlock a plan on a live site.
  if (!event.livemode && process.env.STRIPE_ALLOW_TEST !== "true") return new Response("Test event ignored");
  const o = event.data.object;
  const db = createClient(url, key, { auth: { persistSession: false } });
  let error = null;

  if (event.type === "checkout.session.completed" || event.type === "checkout.session.async_payment_succeeded") {
    const plan = planForAmount(o.amount_total);
    if (o.payment_status === "paid" && o.currency === "usd" && plan && UUID.test(o.client_reference_id ?? "")) {
      ({ error } = await db.from("organizations").update({ plan, plan_note: `stripe ${o.id}`, stripe_customer_id: o.customer, stripe_subscription_id: o.subscription }).eq("id", o.client_reference_id));
    } else console.warn("Stripe checkout not applied; review manually:", o.id);
  } else if (event.type === "customer.subscription.updated" || event.type === "customer.subscription.deleted") {
    const ended = event.type.endsWith("deleted") || ["canceled", "unpaid", "incomplete_expired"].includes(o.status);
    const plan = ended ? "free" : o.status === "active" ? planForAmount(o.items?.data?.[0]?.price?.unit_amount) : undefined;
    if (plan) ({ error } = await db.from("organizations").update({ plan }).eq("stripe_subscription_id", o.id));
  }
  // A non-2xx reply makes Stripe retry later.
  return error ? new Response("Database error", { status: 500 }) : new Response("ok");
}
