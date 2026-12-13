"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { NAV } from "@/content/site";
import Logo from "./Logo";

export default function Header() {
  const path = usePathname();
  const [openAt, setOpenAt] = useState<string | null>(null);
  const open = openAt === path;
  return (
    <header className={`hdr ${open ? "open" : ""}`}>
      <Logo />
      <nav className="nav" onClick={(e) => { if ((e.target as HTMLElement).closest("a")) { setOpenAt(null); (document.activeElement as HTMLElement | null)?.blur(); } }}>
        {NAV.map((n) => n.href ? <Link key={n.label} href={n.href} style={{ alignSelf: "center" }}>{n.label}</Link> : (
          <div className="drop" key={n.label}>
            <button type="button">{n.label} <span className="caret" aria-hidden /></button>
            <div className="menu">
              {n.cols!.map((c) => (
                <div key={c.title}><small>{c.title}</small>{c.links.map(([l, h]) => <Link key={h} href={h}>{l}</Link>)}</div>
              ))}
            </div>
          </div>
        ))}
        <Link href="/login" className="mob">Log in</Link>
        <Link href="/signup" className="mob">Sign up</Link>
      </nav>
      <div className="flex items-center gap-4 text-sm">
        <Link href="/login" className="login">Log in</Link>
        <button type="button" className="burger" aria-expanded={open} onClick={() => setOpenAt(open ? null : path)}>Menu</button>
        <Link href="/signup" className="btn light">Sign up</Link>
      </div>
    </header>
  );
}
