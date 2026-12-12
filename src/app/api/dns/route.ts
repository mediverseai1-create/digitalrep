import { resolveMx, resolveTxt } from "node:dns/promises";
import { z } from "zod";

const Q = z.object({ type: z.enum(["spf", "dmarc", "dkim", "mx", "bimi"]), domain: z.string().max(200).regex(/^([a-z0-9-]+\.)+[a-z]{2,}$/i), selector: z.string().max(60).regex(/^[a-z0-9._-]*$/i).default("default") });

export async function GET(req: Request) {
  const q = Q.safeParse(Object.fromEntries(new URL(req.url).searchParams));
  if (!q.success) return Response.json({ error: "Enter a valid domain, such as example.com." }, { status: 400 });
  const { type, domain, selector } = q.data;
  try {
    if (type === "mx") return Response.json({ records: (await resolveMx(domain)).sort((a, b) => a.priority - b.priority).map((r) => `${r.priority} ${r.exchange}`) });
    const host = type === "spf" ? domain : type === "dmarc" ? `_dmarc.${domain}` : type === "dkim" ? `${selector}._domainkey.${domain}` : `default._bimi.${domain}`;
    const all = (await resolveTxt(host)).map((r) => r.join(""));
    const want = { spf: "v=spf1", dmarc: "v=dmarc1", dkim: "p=", bimi: "v=bimi1" }[type];
    return Response.json({ records: all.filter((r) => r.toLowerCase().includes(want)) });
  } catch (e) {
    if (!["ENOTFOUND", "ENODATA"].includes((e as NodeJS.ErrnoException).code ?? "")) return Response.json({ error: "DNS lookup failed. Please try again." }, { status: 502 });
    return Response.json({ records: [] });
  }
}
