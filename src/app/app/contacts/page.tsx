import { session } from "@/lib/supabase";
import { addContact, importContacts, remove } from "../actions";
import { Delete, Msg, type Search } from "../ui";

export default async function Page({ searchParams }: Search) {
  const { s } = await session();
  const q = ((await searchParams).q ?? "").replace(/[^\p{L}\p{N} @.-]/gu, "").slice(0, 60);
  let query = s.from("contacts").select("*").order("created_at", { ascending: false }).limit(200);
  if (q) query = query.or(`name.ilike."%${q}%",company.ilike."%${q}%",email.ilike."%${q}%"`);
  const { data } = await query;
  return (
    <>
      <h1>Contacts</h1><Msg searchParams={searchParams} />
      <div className="flex flex-wrap gap-2"><form className="flex gap-2"><input className="field" name="q" placeholder="Search name, company or email" defaultValue={q} /><button className="ghost">Search</button></form><a download className="ghost" href="/app/export?type=contacts">Export CSV</a></div>
      <div className="card scroll"><table><thead><tr><th>Name</th><th>Company</th><th>Email</th><th>Phone</th><th>Status</th><th /></tr></thead><tbody>{data?.map((c) => <tr key={c.id}><td>{c.name}</td><td>{c.company}</td><td>{c.email}</td><td>{c.phone}</td><td>{c.restricted ? "restricted" : "active"}</td><td><Delete action={remove} table="contacts" id={c.id} /></td></tr>)}</tbody></table>{!data?.length && <p className="muted p-3">No contacts found.</p>}</div>
      <div className="grid2">
        <form action={addContact} className="card form"><h3>Add contact</h3>{["name","company","email","phone"].map((n) => <label key={n} className="capitalize">{n}<input className="field" name={n} required={n === "name"} /></label>)}<label>Notes<textarea className="field" name="notes" /></label><button className="sbtn justify-self-start">Add</button></form>
        <form action={importContacts} className="card form self-start"><h3>Import CSV</h3><p className="muted">Columns: name, email, phone, company, notes. Up to 2,000 rows.</p><input type="file" name="file" accept=".csv" required /><button className="sbtn justify-self-start">Import</button></form>
      </div>
    </>
  );
}
