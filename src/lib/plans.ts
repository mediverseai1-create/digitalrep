// Edit prices and limits here. Keep monthly call limits in sync with supabase/schema.sql.
export type PlanId = "free" | "growth" | "pro" | "enterprise";
export const LIMITS: Record<PlanId, number> = { free: 20, growth: 500, pro: 2000, enterprise: 10000 };

export const PRICING = {
  inbound: { title: "DigitalRep Inbound pricing", sub: "Qualify every enquiry with an agent that follows your playbook.", growth: "$499 / mo", pro: "Custom" },
  outbound: { title: "DigitalRep Outbound pricing", sub: "Prepare, rehearse and measure outreach before it reaches a prospect.", growth: "$399 / mo", pro: "Custom" },
} as const;

export const paymentLink = (plan: "growth" | "pro") =>
  plan === "growth" ? process.env.NEXT_PUBLIC_PAYMENT_LINK_GROWTH : process.env.NEXT_PUBLIC_PAYMENT_LINK_PRO;
