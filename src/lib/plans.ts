// Monthly prices match the Stripe payment links. Keep call limits in sync with supabase/upgrade.sql.
export type PlanId = "free" | "starter" | "plus" | "pro" | "enterprise";
export const LIMITS: Record<PlanId, number> = { free: 20, starter: 300, plus: 600, pro: 1500, enterprise: 10000 };

export const PAID = [
  { id: "starter", name: "Starter", cents: 4700, price: "$47 / mo", blurb: "For a first agent in regular use." },
  { id: "plus", name: "Plus", cents: 5700, price: "$57 / mo", blurb: "For a small team running more rehearsals." },
  { id: "pro", name: "Pro", cents: 9700, price: "$97 / mo", blurb: "For teams running several motions." },
] as const;
export type PaidId = (typeof PAID)[number]["id"];

export const PRICING = {
  inbound: { title: "DigitalRep Inbound pricing", sub: "Qualify every enquiry with an agent that follows your playbook." },
  outbound: { title: "DigitalRep Outbound pricing", sub: "Prepare, rehearse and measure outreach before it reaches a prospect." },
} as const;

export const planForAmount = (cents: unknown) => PAID.find((p) => p.cents === cents)?.id;

export const paymentLink = (plan: PaidId) =>
  ({ starter: process.env.NEXT_PUBLIC_PAYMENT_LINK_STARTER, plus: process.env.NEXT_PUBLIC_PAYMENT_LINK_PLUS, pro: process.env.NEXT_PUBLIC_PAYMENT_LINK_PRO })[plan];
