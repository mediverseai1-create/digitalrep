import { NextResponse } from "next/server";
import { db, supabaseReady } from "@/lib/supabase";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host") ?? url.host;
  const base = `${req.headers.get("x-forwarded-proto") ?? url.protocol.slice(0, -1)}://${host}`;
  const wanted = url.searchParams.get("next") ?? "";
  const next = ["/reset-password", "/app/billing"].includes(wanted) ? wanted : "/app";
  const code = url.searchParams.get("code");
  if (code && supabaseReady()) {
    const { error } = await (await db()).auth.exchangeCodeForSession(code);
    if (!error) return NextResponse.redirect(new URL(next, base));
  }
  return NextResponse.redirect(new URL("/login?msg=If%20you%20have%20confirmed%20your%20email%2C%20log%20in.%20Otherwise%20request%20a%20new%20link.", base));
}
