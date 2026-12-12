import { saveAgent } from "../actions";
type A = { id: string; name: string; language: string; tone: string; playbook: string; criteria: string; guardrails: string };

export default function AgentForm({ a }: { a?: A }) {
  return (
    <form action={saveAgent} className="card form">
      {a && <input type="hidden" name="id" value={a.id} />}
      <label>Name<input className="field" name="name" required maxLength={80} defaultValue={a?.name} /></label>
      <label>Language<select className="field" name="language" defaultValue={a?.language ?? "en-US"}>{["en-US","en-GB","es-ES","fr-FR","de-DE","pt-BR","hi-IN"].map((l) => <option key={l}>{l}</option>)}</select></label>
      <label>Tone<select className="field" name="tone" defaultValue={a?.tone ?? "warm"}>{["warm","direct","concise","confident"].map((l) => <option key={l}>{l}</option>)}</select></label>
      <label>Playbook<textarea className="field" name="playbook" rows={7} maxLength={8000} defaultValue={a?.playbook} placeholder="How to open, what to ask, how to handle pushback, how to close" /></label>
      <label>Qualification criteria<textarea className="field" name="criteria" rows={3} maxLength={2000} defaultValue={a?.criteria} /></label>
      <label>Guardrails<textarea className="field" name="guardrails" rows={3} maxLength={2000} defaultValue={a?.guardrails} placeholder="Never promise discounts…" /></label>
      <button className="sbtn justify-self-start">Save agent</button>
    </form>
  );
}
