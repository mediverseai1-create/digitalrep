import { createHmac, timingSafeEqual } from "node:crypto";

/** Checks the Stripe-Signature header (HMAC-SHA256 of "timestamp.body", 5 minute tolerance). */
export function verifyStripe(body: string, header: string, secret: string, now = Date.now()) {
  const parts = header.split(",").map((p) => p.split("="));
  const t = parts.find(([k]) => k === "t")?.[1];
  if (!t || !(Math.abs(now / 1000 - Number(t)) <= 300)) return false;
  const expected = createHmac("sha256", secret).update(`${t}.${body}`).digest();
  return parts.some(([k, v]) => {
    if (k !== "v1" || !v) return false;
    const given = Buffer.from(v, "hex");
    return given.length === expected.length && timingSafeEqual(given, expected);
  });
}
