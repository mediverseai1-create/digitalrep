import { session } from "@/lib/supabase";
import { setRestricted } from "../actions";
import { Msg, type Search } from "../ui";

export default async function Page({ searchParams }: Search) {
  const { s } = await session();
  const { data } = await s.from("contacts").select("id,name,email,restricted").order("restricted", { ascending: false }).limit(300);
  return (
    <>
      <h1>Contact restrictions</h1><Msg searchParams={searchParams} />
      <p className="muted">Restricted contacts cannot be used in agent calls.</p>
      <div className="card scroll"><table><tbody>{data?.map((c) => <tr key={c.id}><td>{c.name}</td><td>{c.email}</td><td>{c.restricted ? "Restricted" : "Allowed"}</td><td><form action={setRestricted}><input type="hidden" name="id" value={c.id} /><input type="hidden" name="value" value={String(!c.restricted)} /><button className="ghost">{c.restricted ? "Allow" : "Restrict"}</button></form></td></tr>)}</tbody></table>{!data?.length && <p className="muted p-3">Add contacts first.</p>}</div>
    </>
  );
}
