"use server";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { db, supabaseReady } from "@/lib/supabase";

const back = (page: string, msg: string): never => redirect(`/${page}?msg=${encodeURIComponent(msg)}`);
// Email links must open the site the visitor is on, never a leftover localhost value.
async function site() {
  const h = await headers();
  const host = h.get("x-forwarded-host") ?? h.get("host") ?? "localhost:3000";
  const origin = `${h.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https")}://${host}`;
  const env = process.env.NEXT_PUBLIC_SITE_URL;
  return env && !env.includes("localhost") ? env.replace(/\/$/, "") : origin;
}
const str = (f: FormData, k: string) => String(f.get(k) ?? "").trim();

export async function login(f: FormData) {
  if (!supabaseReady()) back("login", "Sign-in is temporarily unavailable.");
  const { error } = await (await db()).auth.signInWithPassword({ email: str(f, "email"), password: str(f, "password") });
  if (error) back("login", error.message);
  redirect("/app");
}
export async function signup(f: FormData) {
  if (!supabaseReady()) back("signup", "Registration is temporarily unavailable.");
  const next = str(f, "plan") ? "/app/billing" : "/app";
  const { data, error } = await (await db()).auth.signUp({ email: str(f, "email"), password: str(f, "password"), options: { data: { company: str(f, "company") }, emailRedirectTo: `${await site()}/auth/callback${next === "/app" ? "" : "?next=/app/billing"}` } });
  if (error) back("signup", error.message);
  if (data.session) redirect(next);
  back("login", "Check your email to confirm your account.");
}
export async function forgot(f: FormData) {
  if (!supabaseReady()) back("forgot-password", "Password recovery is temporarily unavailable.");
  await (await db()).auth.resetPasswordForEmail(str(f, "email"), { redirectTo: `${await site()}/auth/callback?next=/reset-password` });
  back("forgot-password", "If that address has an account, a reset link is on its way.");
}
export async function reset(f: FormData) {
  if (!supabaseReady()) back("login", "Sign-in is temporarily unavailable.");
  const { error } = await (await db()).auth.updateUser({ password: str(f, "password") });
  if (error) back("reset-password", error.message);
  redirect("/app");
}
export async function logout() {
  await (await db()).auth.signOut();
  redirect("/login");
}
