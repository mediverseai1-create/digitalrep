import { notFound } from "next/navigation";
import { session } from "@/lib/supabase";
import { remove } from "../../actions";
import { Delete, label } from "../../ui";

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { s } = await session();
  const { data: c } = await s.from("calls").select("*").eq("id", (await params).id).maybeSingle();
  if (!c) notFound();
  return (
    <>
      <h1>Call review</h1>
      <div className="grid2"><div className="card"><span className="muted">Outcome</span><h3>{label(c.outcome)}</h3><p className="mt-2">{c.summary}</p></div><div className="card"><span className="muted">AI score</span><p className="text-5xl">{c.score ?? "n/a"}</p></div></div>
      {!!c.improvements?.length && <div className="card"><h3>Coaching points</h3><ul className="mt-2 list-disc pl-5">{c.improvements.map((x: string) => <li key={x}>{x}</li>)}</ul></div>}
      <div className="card flex flex-col gap-3">{c.transcript.map((t: { role: string; text: string }, i: number) => <p key={i} className={`bubble ${t.role === "user" ? "me" : ""}`}>{t.text}</p>)}</div>
      <Delete action={remove} table="calls" id={c.id} />
    </>
  );
}
