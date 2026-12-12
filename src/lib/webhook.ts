import { lookup } from "node:dns/promises";

const PRIVATE = /^(0\.|10\.|127\.|169\.254\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|100\.(6[4-9]|[7-9]\d|1[01]\d|12[0-7])\.|::|f[cd]|fe80)/i;

/** Best-effort delivery. Refuses private addresses and redirects so user URLs cannot reach internal services. */
export async function deliver(url: string, payload: object) {
  try {
    const u = new URL(url);
    if (u.protocol !== "https:") return false;
    const addresses = await lookup(u.hostname, { all: true });
    if (addresses.some((a) => PRIVATE.test(a.address))) return false;
    const res = await fetch(u, { method: "POST", redirect: "error", headers: { "content-type": "application/json" }, body: JSON.stringify(payload), signal: AbortSignal.timeout(5000) });
    return res.ok;
  } catch { return false; }
}
