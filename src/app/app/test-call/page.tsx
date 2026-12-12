import Link from "next/link";
import { session } from "@/lib/supabase";
import Call from "./Call";

export default async function Page() {
  const { s } = await session();
  const [a, c] = await Promise.all([s.from("agents").select("id,name,language"), s.from("contacts").select("id,name").eq("restricted", false).limit(200)]);
  return <><h1>Test call</h1>{a.data?.length ? <Call agents={a.data} contacts={c.data ?? []} /> : <p className="note"><Link className="accent" href="/app/agents">Create an agent</Link> first.</p>}</>;
}
