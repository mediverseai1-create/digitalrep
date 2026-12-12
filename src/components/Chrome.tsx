import Link from "next/link";

export const EmailForm = () => (
  <form action="/demo" className="pillform">
    <input type="email" name="email" required placeholder="Work email" aria-label="Work email" />
    <button className="btn">Get a demo</button>
  </form>
);

export function Launch() {
  return (
    <section className="sec white">
      <div className="wrap launch">
        <span className="tag">Countdown: 30 minutes</span>
        <h2 className="mt-5">Cleared for liftoff?</h2>
        <p className="mb-7 mt-3 max-w-md opacity-80">Bring one real sales scenario. In half an hour you can hear an agent work through it.</p>
        <EmailForm />
      </div>
    </section>
  );
}

const cols: [string, [string, string][]][] = [
  ["Quicklinks", [["Home","/"],["Outbound","/outbound"],["Voice agents","/platform/ai-phone-agent"],["Platform","/platform"]]],
  ["Company", [["About us","/about-us"],["Blog","/blog"],["Customers","/customers"],["Contact","/demo"]]],
  ["Resources", [["Guides","/guides"],["Email tools","/tools"],["Inbound pricing","/pricing/inbound"],["Outbound pricing","/pricing/outbound"]]],
  ["Compare", [["vs manual dialling","/guides/digitalrep-vs-manual-dialing"],["vs phone menus","/guides/digitalrep-vs-phone-menus"],["vs chat widgets","/guides/digitalrep-vs-chat-widgets"],["vs outsourcing","/guides/digitalrep-vs-outsourced-calling"]]],
];

export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap foot-grid">
        <div><Link href="/" className="logo"><i />DigitalRep</Link></div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {cols.map(([t, c]) => <div key={t}><small>{t}</small>{c.map(([l, h]) => <Link key={h} href={h} className="mb-2 block">{l}</Link>)}</div>)}
        </div>
        <div><small>Account</small><Link href="/login" className="block">Log in</Link><Link href="/signup" className="mt-2 block">Create account</Link></div>
        <div><small>Legal</small>{[["Privacy Policy","/legal/privacy-policy"],["Terms","/legal/terms"],["Automated calling terms","/legal/calling-terms"],["Security","/security"]].map(([l, h]) => <Link key={h} href={h} className="mb-2 block">{l}</Link>)}<p className="muted mt-4 text-xs">© 2026 DigitalRep</p></div>
        <div><h3>Speak with us</h3><p className="muted mt-2">Send your details through the contact form and we will reply by email.</p></div>
        <div><small>Get started</small><Link href="/demo">Book a demo →</Link></div>
      </div>
    </footer>
  );
}
