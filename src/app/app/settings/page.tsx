import Link from "next/link";
import { session } from "@/lib/supabase";
import { saveSettings } from "../actions";
import { Msg, type Search } from "../ui";

export default async function Page({ searchParams }: Search) {
  const { org, user } = await session();
  return (
    <>
      <h1>Settings</h1><Msg searchParams={searchParams} />
      <form action={saveSettings} className="card form"><label>Workspace name<input className="field" name="name" defaultValue={org.name} required /></label><label>Email<input className="field" value={user.email} disabled readOnly /></label><button className="sbtn justify-self-start">Save</button></form>
      <p><Link className="accent" href="/reset-password">Change password</Link></p>
    </>
  );
}
