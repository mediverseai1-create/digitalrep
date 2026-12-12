import Link from "next/link";
import { session } from "@/lib/supabase";
import { remove } from "../actions";
import { Delete, Msg, type Search } from "../ui";
import AgentForm from "./AgentForm";

export default async function Page({ searchParams }: Search) {
  const { s } = await session();
  const { data } = await s.from("agents").select("*").order("created_at");
  return (
    <>
      <h1>Agents</h1><Msg searchParams={searchParams} />
      <div className="grid3">{data?.map((a) => <div className="card" key={a.id}><h3>{a.name}</h3><p className="muted my-2">{a.tone} · {a.language}</p><div className="flex gap-2"><Link className="ghost" href={`/app/agents/${a.id}`}>Edit</Link><Delete action={remove} table="agents" id={a.id} /></div></div>)}</div>
      <h3>New agent</h3><AgentForm />
    </>
  );
}
