import { session } from "@/lib/supabase";
import { saveWebhook } from "../actions";
import { Msg, type Search } from "../ui";

export default async function Page({ searchParams }: Search) {
  const { org } = await session();
  return (
    <>
      <h1>Integrations</h1><Msg searchParams={searchParams} />
      <form action={saveWebhook} className="card form"><h3>Webhook / Slack</h3><p className="muted">Each reviewed call is POSTed as JSON. A Slack incoming-webhook URL also works.</p><input className="field" type="url" name="webhook_url" defaultValue={org.webhook_url ?? ""} placeholder="https://…" aria-label="Webhook URL" /><button className="sbtn justify-self-start">Save</button></form>
      <div className="card"><h3>CSV export</h3><p className="muted my-2">Load contacts and call results into your CRM or reporting tools.</p><div className="flex flex-wrap gap-2"><a download className="ghost" href="/app/export?type=contacts">Export contacts</a><a download className="ghost" href="/app/export?type=calls">Export calls</a></div></div>
    </>
  );
}
