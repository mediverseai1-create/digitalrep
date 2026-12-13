// Monthly prices match the Stripe payment links. Keep call limits in sync with supabase/upgrade.sql.
export type PlanId = "free" | "starter" | "plus" | "pro" | "enterprise";
export const LIMITS: Record<PlanId, number> = { free: 20, starter: 300, plus: 600, pro: 1500, enterprise: 10000 };

export const PAID = [
  { id: "starter", name: "Starter", cents: 4700, price: "$47 / mo", blurb: "For teams deploying their first AI agent." },
  { id: "plus", name: "Plus", cents: 5700, price: "$57 / mo", blurb: "For growing revenue teams with higher volume." },
  { id: "pro", name: "Pro", cents: 9700, price: "$97 / mo", blurb: "For organizations running multiple sales motions." },
] as const;
export type PaidId = (typeof PAID)[number]["id"];

export const PRICING = {
  inbound: { title: "DigitalRep Inbound pricing", sub: "AI qualification for every inbound conversation, governed by your playbook." },
  outbound: { title: "DigitalRep Outbound pricing", sub: "Validate and measure AI-led outreach before it reaches your market." },
} as const;

export const planForAmount = (cents: unknown) => PAID.find((p) => p.cents === cents)?.id;

export const paymentLink = (plan: PaidId) =>
  ({ starter: process.env.NEXT_PUBLIC_PAYMENT_LINK_STARTER, plus: process.env.NEXT_PUBLIC_PAYMENT_LINK_PLUS, pro: process.env.NEXT_PUBLIC_PAYMENT_LINK_PRO })[plan];
