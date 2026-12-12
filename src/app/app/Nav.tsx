"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [["Overview",""],["Agents","/agents"],["Test call","/test-call"],["Call logs","/calls"],["Contacts","/contacts"],["Knowledge","/knowledge"],["Analytics","/analytics"],["Integrations","/integrations"],["Restrictions","/restrictions"],["Billing","/billing"],["Settings","/settings"]];
export default function Nav() {
  const path = usePathname();
  return items.map(([l, h]) => <Link key={l} href={`/app${h}`} aria-current={(h ? path.startsWith(`/app${h}`) : path === "/app") ? "page" : undefined}>{l}</Link>);
}
