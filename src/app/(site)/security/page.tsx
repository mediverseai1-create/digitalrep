import { Launch } from "@/components/Chrome";
export const metadata = { title: "Security" };
const Cards = ({ items }: { items: string[][] }) => items.map(([a, b]) => <div className="card" key={a}><h3>{a}</h3><p className="muted mt-3">{b}</p></div>);
export default function Page() {
  return (
    <>
      <section className="page-hero"><div className="wrap"><h1>Security built into the platform</h1><p>The controls that protect company data in DigitalRep.</p></div></section>
      <section className="sec"><div className="wrap grid4"><Cards items={[["Row-level security","The database checks ownership on every query."],["Private files","Uploads live in a private bucket, separated per workspace."],["Server-side keys","AI credentials never reach the browser."],["Verified payments","Plan changes require a signed confirmation from the payment provider."]]} /></div></section>
      <section className="sec sand"><div className="wrap"><div className="head"><h2>How your information is handled</h2></div><div className="grid2"><Cards items={[["Infrastructure","Data is stored in Supabase-managed PostgreSQL. Backup frequency depends on the Supabase plan in use."],["Encryption","Traffic is served over HTTPS and the database provider encrypts data at rest."],["AI processing","Conversation text, playbooks and notes are sent to Google Gemini to produce replies and reviews."],["Your controls","Export contacts and calls at any time, delete records, and control what your agents may say."]]} /></div></div></section>
      <Launch />
    </>
  );
}
