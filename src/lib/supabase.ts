import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export const supabaseReady = () => !!(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);

export async function db() {
  const store = await cookies();
  return createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    cookies: {
      getAll: () => store.getAll(),
      setAll: (list) => { try { list.forEach((c) => store.set(c.name, c.value, c.options)); } catch { /* read-only in server components; proxy refreshes */ } },
    },
  });
}

/** Signed-in user plus their workspace. RLS enforces isolation; this only picks the workspace. */
export async function session() {
  if (!supabaseReady()) redirect("/login");
  const s = await db();
  const { data: { user } } = await s.auth.getUser();
  if (!user) redirect("/login");
  const { data: org, error } = await s.from("organizations").select("*").limit(1).maybeSingle();
  if (error || !org) throw new Error("Workspace not found. Run supabase/schema.sql on your project.");
  return { s, user, org };
}
