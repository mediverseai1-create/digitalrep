import { notFound } from "next/navigation";

const docs: Record<string, [string, [string, string][]]> = {
  "privacy-policy": ["Privacy Policy", [["What we collect","Account details, the content you add (contacts, documents, conversations)."],["Why","To provide the service and keep the platform secure."],["Processors","Supabase stores data. Google Gemini processes conversation content."],["Your choices","You may access, export and delete your contacts, documents and conversations inside the application."]]],
  terms: ["Terms of Service", [["The service","DigitalRep provides software for preparing and testing AI sales conversations."],["Your responsibilities","You must have the right to the data you upload and comply with the law in your markets."],["Plans","Paid access begins once payment is confirmed. Usage limits apply per calendar month."],["Liability","AI output can be wrong. Review it before relying on it."]]],
  "calling-terms": ["Automated Calling Terms", [["Consent","Do not use DigitalRep to prepare automated outreach to people who have not consented where consent is required."],["Disclosure","Tell people when they are speaking with an AI."],["Opt-out","Honor every request to stop and record it in the restriction list."],["Scope","DigitalRep does not place telephone calls."]]],
};

export default async function Page({ params }: { params: Promise<{ doc: string }> }) {
  const d = docs[(await params).doc];
  if (!d) notFound();
  return (
    <><section className="page-hero"><div className="wrap"><h1>{d[0]}</h1><p>How DigitalRep operates and what it requires of customers.</p></div></section>
      <article className="wrap prose pb-20">{d[1].map(([h, b]) => <section key={h}><h2>{h}</h2><p>{b}</p></section>)}</article></>
  );
}
