import { requestDemo } from "./actions";
export const metadata = { title: "Book a demo" };

export default async function Page({ searchParams }: { searchParams: Promise<{ status?: string; email?: string }> }) {
  const { status, email } = await searchParams;
  return (
    <section className="page-hero !text-left"><div className="wrap grid2 items-start">
      <div><h1>See your pipeline with a <span className="accent">prepared agent.</span></h1><p className="!mx-0">Tell us how you sell today. We will walk through the product using your scenario.</p>
        <div className="card"><h3>What happens in the session</h3><ol className="muted mt-3 list-decimal space-y-2 pl-5"><li>You describe one sales motion.</li><li>We draft a playbook together.</li><li>You hear the agent and challenge it.</li></ol></div></div>
      <form action={requestDemo} className="card form">
        {status === "sent" && <p className="note">Thank you. Your request has been saved.</p>}
        {status === "invalid" && <p className="note">Please check the fields and try again.</p>}
        {status === "unavailable" && <p className="note">We could not save your request. Please try again later.</p>}
        <label>First name<input className="field" name="first_name" required maxLength={80} /></label>
        <label>Last name<input className="field" name="last_name" required maxLength={80} /></label>
        <label>Business email<input className="field" name="email" type="email" required defaultValue={email} /></label>
        <label>Monthly call volume<select className="field" name="volume"><option>Under 500</option><option>500 to 2,000</option><option>2,000 to 10,000</option><option>Over 10,000</option></select></label>
        <label>CRM in use<input className="field" name="crm" maxLength={80} /></label>
        <label>How did you hear about us?<input className="field" name="source" maxLength={80} /></label>
        <button className="btn justify-self-start">Book a demo</button>
      </form>
    </div></section>
  );
}
