import { session } from "@/lib/supabase";
import { addDocument, remove } from "../actions";
import { Delete, Msg, type Search } from "../ui";

export default async function Page({ searchParams }: Search) {
  const { s } = await session();
  const { data } = await s.from("documents").select("id,title,content").order("created_at", { ascending: false });
  return (
    <>
      <h1>Knowledge base</h1><Msg searchParams={searchParams} />
      <p className="muted">Your agents use these documents as reference during test calls.</p>
      <div className="grid3">{data?.map((d) => <div className="card" key={d.id}><h3>{d.title}</h3><p className="muted my-3 line-clamp-4">{d.content}</p><Delete action={remove} table="documents" id={d.id} /></div>)}</div>
      <form action={addDocument} className="card form"><h3>Add document</h3><label>Title<input className="field" name="title" maxLength={160} /></label><label>Text<textarea className="field" name="content" rows={6} /></label><label>Or upload (.txt, .md, .csv)<input type="file" name="file" accept=".txt,.md,.csv" /></label><button className="sbtn justify-self-start">Save</button></form>
    </>
  );
}
