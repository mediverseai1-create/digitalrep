// Sends signed Stripe-shaped events to a local server and checks the plan changes.
// Server needs STRIPE_WEBHOOK_SECRET=whsec_local and STRIPE_ALLOW_TEST=true.
// Run: node --env-file=.env.local scripts/test-webhook.mjs http://localhost:3001
import { createClient } from "@supabase/supabase-js";
import { createHmac, randomUUID } from "node:crypto";

const base = process.argv[2] ?? "http://localhost:3001";
const admin = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } });
let failed = 0;
const check = (name, ok, extra = "") => { if (!ok) failed++; console.log(ok ? "PASS" : "FAIL", name, ok ? "" : extra); };

async function send(type, object, secret = "whsec_local") {
  const body = JSON.stringify({ type, livemode: false, data: { object } });
  const t = Math.floor(Date.now() / 1000);
  const sig = createHmac("sha256", secret).update(`${t}.${body}`).digest("hex");
  return (await fetch(`${base}/api/stripe/webhook`, { method: "POST", headers: { "stripe-signature": `t=${t},v1=${sig}` }, body })).status;
}

const { data, error } = await admin.auth.admin.createUser({ email: `hook-${randomUUID().slice(0, 8)}@example.com`, password: randomUUID(), email_confirm: true });
if (error) throw error;
try {
  const org = (await admin.from("organizations").select("id").eq("owner_id", data.user.id).single()).data;
  const plan = async () => (await admin.from("organizations").select("plan").eq("id", org.id).single()).data.plan;
  const paid = (amount_total, extra) => ({ id: "cs_test", payment_status: "paid", currency: "usd", amount_total, client_reference_id: org.id, customer: "cus_test", subscription: `sub_${org.id}`, ...extra });

  check("bad signature rejected", (await send("checkout.session.completed", paid(4700), "wrong")) === 400);
  await send("checkout.session.completed", paid(4700, { payment_status: "unpaid" }));
  check("unpaid checkout ignored", (await plan()) === "free");
  await send("checkout.session.completed", paid(100));
  check("unknown amount ignored", (await plan()) === "free");
  for (const [cents, want] of [[4700, "starter"], [5700, "plus"], [9700, "pro"]]) {
    const status = await send("checkout.session.completed", paid(cents));
    check(`$${cents / 100} activates ${want}`, status === 200 && (await plan()) === want, `status ${status}`);
  }
  await send("customer.subscription.deleted", { id: "sub_other", status: "canceled" });
  check("another subscription ending changes nothing", (await plan()) === "pro");
  await send("customer.subscription.deleted", { id: `sub_${org.id}`, status: "canceled" });
  check("cancellation returns to free", (await plan()) === "free");
} finally {
  await admin.auth.admin.deleteUser(data.user.id);
  console.log(`${failed} failed, temporary user removed`);
  process.exitCode = failed ? 1 : 0;
}
