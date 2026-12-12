import { session } from "@/lib/supabase";

// Prefix formula characters so spreadsheets do not execute cell content.
const cell = (v: unknown) => `"${String(v ?? "").replace(/^([=+\-@\t\r])/, "'$1").replace(/"/g, '""')}"`;

export async function GET(req: Request) {
  const { s } = await session();
  const calls = new URL(req.url).searchParams.get("type") === "calls";
  const cols = calls ? ["created_at", "outcome", "score", "summary"] : ["name", "email", "phone", "company", "notes", "restricted"];
  const { data } = await s.from(calls ? "calls" : "contacts").select(cols.join(",")).order("created_at").limit(10000);
  const rows = (data ?? []) as unknown as Record<string, unknown>[];
  const csv = [cols.join(","), ...rows.map((r) => cols.map((c) => cell(r[c])).join(","))].join("\r\n");
  return new Response(csv, { headers: { "content-type": "text/csv", "content-disposition": `attachment; filename="${calls ? "calls" : "contacts"}.csv"` } });
}
