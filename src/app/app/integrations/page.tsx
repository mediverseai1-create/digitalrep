import { session } from "@/lib/supabase";
import { saveWebhook } from "../actions";
import { Msg, type Search } from "../ui";

export default async function Page({ searchParams }: Search) {
  const { org } = await session();
  return (
    <>
      <h1>Integrations</h1><Msg searchParams={searchParams} />
      <form action={saveWebhook} className="card form"><h3>Webhook / Slack</h3><p className="muted">Each reviewed call is POSTed as JSON. A Slack incoming-webhook URL also works.</p><input className="field" type="url" name="webhook_url" defaultValue={org.webhook_url ?? ""} placeholder="https://…" aria-label="Webhook URL" /><button className="sbtn justify-self-start">Save</button></form>
      <div className="grid3">{["Salesforce","HubSpot","Telephony","Gmail","Outlook","Calendar"].map((n) => <div className="card" key={n}><h3>{n}</h3><span className="tag mt-3">Planned</span></div>)}</div>
    </>
  );
}
