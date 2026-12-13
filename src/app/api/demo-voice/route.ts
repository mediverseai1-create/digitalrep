import { z } from "zod";
import { reply } from "@/lib/ai";

const Body = z.object({
  tone: z.enum(["confident", "warm", "concise"]),
  messages: z.array(z.object({ role: z.enum(["user", "agent"]), text: z.string().max(600) })).min(1).max(10),
});
// Per-process limits protect the AI key on this public endpoint.
const hits = new Map<string, number[]>();
let all: number[] = [];

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 3600_000);
  all = all.filter((t) => now - t < 3600_000);
  if (recent.length >= 12 || all.length >= 300) return Response.json({ error: "Demo limit reached. Sign up to continue." }, { status: 429 });
  const body = Body.safeParse(await req.json().catch(() => null));
  if (!body.success) return Response.json({ error: "Invalid request." }, { status: 400 });
  if (hits.size > 5000) hits.clear();
  hits.set(ip, [...recent, now]); all.push(now);
  try {
    const text = await reply(`You are the demo voice agent for DigitalRep, an AI-native B2B platform for sales agents. Be ${body.data.tone}, authoritative and concise. Agents converse in the browser and do not place telephone calls; say so if asked. Never use emojis or em dashes.`, body.data.messages);
    return Response.json({ text });
  } catch (e) {
    console.error((e as Error).message);
    return Response.json({ error: "The voice demo is unavailable right now." }, { status: 503 });
  }
}
