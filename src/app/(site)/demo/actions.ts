"use server";
import { redirect } from "next/navigation";
import { z } from "zod";
import { db, supabaseReady } from "@/lib/supabase";

const Lead = z.object({ first_name: z.string().min(1).max(80), last_name: z.string().min(1).max(80), email: z.email(), volume: z.string().max(40), crm: z.string().max(80), source: z.string().max(80) });

export async function requestDemo(form: FormData) {
  const lead = Lead.safeParse(Object.fromEntries(form));
  if (!lead.success) redirect("/demo?status=invalid");
  if (!supabaseReady()) redirect("/demo?status=unavailable");
  const { error } = await (await db()).from("demo_requests").insert(lead.data);
  redirect(`/demo?status=${error ? "unavailable" : "sent"}`);
}
