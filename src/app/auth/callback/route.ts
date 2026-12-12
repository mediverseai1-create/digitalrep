import { NextResponse } from "next/server";
import { db, supabaseReady } from "@/lib/supabase";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const base = process.env.NEXT_PUBLIC_SITE_URL || url.origin;
  const next = url.searchParams.get("next") === "/reset-password" ? "/reset-password" : "/app";
  const code = url.searchParams.get("code");
  if (code && supabaseReady()) {
    const { error } = await (await db()).auth.exchangeCodeForSession(code);
    if (!error) return NextResponse.redirect(new URL(next, base));
  }
  return NextResponse.redirect(new URL("/login?msg=That%20link%20is%20invalid%20or%20expired.", base));
}
