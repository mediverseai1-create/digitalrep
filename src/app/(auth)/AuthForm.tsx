import Link from "next/link";
import Logo from "@/components/Logo";

export default async function AuthForm({ title, action, fields, submit, links, searchParams }: { title: string; action: (f: FormData) => Promise<void>; fields: string[][]; submit: string; links: string[][]; searchParams: Promise<{ msg?: string; plan?: string }> }) {
  const { msg, plan } = await searchParams;
  return (
    <main className="hero grid min-h-screen place-items-center !py-10">
      <div className="card w-[min(420px,92vw)]">
        <Logo className="mb-6" />
        <h2 className="mb-5">{title}</h2>
        {msg && <p className="note mb-4" role="status">{msg.slice(0, 200)}</p>}
        <form action={action} className="form">
          {plan && <input type="hidden" name="plan" value={plan.slice(0, 20)} />}
          {fields.map(([n, l, t]) => <label key={n}>{l}<input className="field" name={n} type={t} required={n !== "company"} minLength={t === "password" ? 8 : undefined} /></label>)}
          <button className="btn justify-self-start">{submit}</button>
        </form>
        <div className="mt-5 flex flex-col gap-1">{links.map(([l, h]) => <Link key={h} href={h} className="accent">{l}</Link>)}</div>
      </div>
    </main>
  );
}
