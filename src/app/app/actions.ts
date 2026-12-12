"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { session } from "@/lib/supabase";

const text = (max: number) => z.string().trim().max(max).default("");
const Agent = z.object({ name: z.string().trim().min(1).max(80), language: text(10), tone: z.enum(["warm", "direct", "concise", "confident"]), playbook: text(8000), criteria: text(2000), guardrails: text(2000) });
const Contact = z.object({ name: z.string().trim().min(1).max(120), email: text(200), phone: text(40), company: text(120), notes: text(2000) });

function done(path: string, msg: string): never { revalidatePath(path); redirect(`${path}?msg=${encodeURIComponent(msg)}`); }
const id = (f: FormData) => z.uuid().parse(f.get("id"));

export async function saveAgent(f: FormData) {
  const { s } = await session();
  const a = Agent.safeParse(Object.fromEntries(f));
  if (!a.success) done("/app/agents", "Please give the agent a name.");
  const { error } = f.get("id") ? await s.from("agents").update(a.data).eq("id", id(f)) : await s.from("agents").insert(a.data);
  done("/app/agents", error ? "Could not save the agent." : "Agent saved.");
}
export async function addContact(f: FormData) {
  const { s } = await session();
  const c = Contact.safeParse(Object.fromEntries(f));
  const error = !c.success || (await s.from("contacts").insert(c.data)).error;
  done("/app/contacts", error ? "Could not add contact." : "Contact added.");
}

function parseCsv(src: string) {
  const rows: string[][] = [[""]];
  let quoted = false;
  for (let i = 0; i < src.length; i++) {
    const ch = src[i], row = rows[rows.length - 1];
    if (quoted) {
      if (ch === '"' && src[i + 1] === '"') { row[row.length - 1] += '"'; i++; }
      else if (ch === '"') quoted = false;
      else row[row.length - 1] += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === ",") row.push("");
    else if (ch === "\n") rows.push([""]);
    else if (ch !== "\r") row[row.length - 1] += ch;
  }
  return rows.filter((r) => r.some(Boolean));
}

export async function importContacts(f: FormData) {
  const { s } = await session();
  const file = f.get("file");
  if (!(file instanceof File) || !file.size || file.size > 500_000) done("/app/contacts", "Choose a CSV file under 500 KB.");
  const [head, ...rows] = parseCsv((await file.text()).replace(/^﻿/, ""));
  const cols = head?.map((h) => h.trim().toLowerCase()) ?? [];
  if (!cols.includes("name")) done("/app/contacts", "The CSV needs a 'name' column.");
  const list = rows.slice(0, 2000).map((r) => Contact.safeParse(Object.fromEntries(cols.map((c, i) => [c, r[i] ?? ""])))).flatMap((p) => (p.success ? [p.data] : []));
  const { error } = list.length ? await s.from("contacts").insert(list) : { error: true };
  done("/app/contacts", error ? "Nothing was imported." : `Imported ${list.length} contacts.`);
}

export async function addDocument(f: FormData) {
  const { s, org } = await session();
  let title = String(f.get("title") ?? "").trim().slice(0, 160);
  let content = String(f.get("content") ?? "").trim();
  let file_path: string | null = null;
  const file = f.get("file");
  if (file instanceof File && file.size) {
    if (file.size > 200_000 || !/\.(txt|md|csv)$/i.test(file.name)) done("/app/knowledge", "Upload a .txt, .md or .csv file under 200 KB.");
    content = await file.text();
    title ||= file.name;
    file_path = `${org.id}/${crypto.randomUUID()}-${file.name.replace(/[^\w.-]/g, "_")}`;
    const { error } = await s.storage.from("knowledge").upload(file_path, file);
    if (error) done("/app/knowledge", "File upload failed.");
  }
  if (!title || !content) done("/app/knowledge", "Add a title with some text, or choose a file.");
  const { error } = await s.from("documents").insert({ title, content: content.slice(0, 40000), file_path });
  done("/app/knowledge", error ? "Could not save the document." : "Document saved.");
}

const PATHS = { agents: "/app/agents", contacts: "/app/contacts", documents: "/app/knowledge", calls: "/app/calls" } as const;
export async function remove(f: FormData) {
  const { s } = await session();
  const table = z.enum(["agents", "contacts", "documents", "calls"]).parse(f.get("table"));
  if (table === "documents") {
    const { data } = await s.from("documents").select("file_path").eq("id", id(f)).maybeSingle();
    if (data?.file_path) await s.storage.from("knowledge").remove([data.file_path]);
  }
  const { error } = await s.from(table).delete().eq("id", id(f));
  done(PATHS[table], error ? "Could not delete." : "Deleted.");
}
export async function setRestricted(f: FormData) {
  const { s } = await session();
  const { error } = await s.from("contacts").update({ restricted: f.get("value") === "true" }).eq("id", id(f));
  done("/app/restrictions", error ? "Could not update." : "Restriction list updated.");
}
export async function saveSettings(f: FormData) {
  const { s, org } = await session();
  const name = z.string().trim().min(1).max(80).safeParse(f.get("name"));
  const { error } = name.success ? await s.from("organizations").update({ name: name.data }).eq("id", org.id) : { error: true };
  done("/app/settings", error ? "Could not save." : "Saved.");
}
export async function saveWebhook(f: FormData) {
  const { s, org } = await session();
  const url = String(f.get("webhook_url") ?? "").trim();
  if (url && !/^https:\/\//.test(url)) done("/app/integrations", "Use an https:// URL.");
  const { error } = await s.from("organizations").update({ webhook_url: url || null }).eq("id", org.id);
  done("/app/integrations", error ? "Could not save." : "Saved.");
}
