import Link from "next/link";
import Logo from "./Logo";

export const Actions = ({ center = false }: { center?: boolean }) => (
  <div className={`flex flex-wrap gap-3 ${center ? "justify-center" : ""}`}>
    <Link href="/signup" className="btn">Sign up</Link>
    <Link href="/login" className="btn light">Log in</Link>
  </div>
);

export function Launch() {
  return (
    <section className="sec white">
      <div className="wrap launch">
        <h2>Put AI on your revenue conversations</h2>
        <p className="mb-7 mt-3 max-w-md opacity-80">Deploy an agent on your playbook and see scored, coachable conversations today.</p>
        <Actions />
      </div>
    </section>
  );
}

const cols: [string, [string, string][]][] = [
  ["Product", [["Platform","/platform"],["Inbound","/inbound"],["Outbound","/outbound"],["Pricing","/pricing/inbound"]]],
  ["Resources", [["Scenarios","/customers"],["Blog","/blog"],["Guides","/guides"],["Email domain tools","/tools"]]],
  ["Company", [["About","/about-us"],["Security","/security"],["Privacy","/legal/privacy-policy"],["Terms","/legal/terms"],["Calling terms","/legal/calling-terms"]]],
];

export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap grid gap-8 pt-12 sm:grid-cols-4">
        <div><Logo /><p className="muted mt-3 text-xs">© 2026 DigitalRep</p></div>
        {cols.map(([t, c]) => <div key={t}><small>{t}</small>{c.map(([l, h]) => <Link key={h} href={h} className="mb-2 block">{l}</Link>)}</div>)}
      </div>
    </footer>
  );
}
