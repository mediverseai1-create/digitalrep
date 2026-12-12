import Link from "next/link";
import { notFound } from "next/navigation";
import type { Article } from "@/content/articles";
import { Launch } from "./Chrome";

export function Listing({ base, title, sub, items }: { base: string; title: string; sub: string; items: Article[] }) {
  return (
    <>
      <section className="page-hero"><div className="wrap"><h1>{title}</h1><p>{sub}</p></div></section>
      <section className="sec"><div className="wrap grid3">{items.map((a) => <Link key={a.slug} href={`${base}/${a.slug}`} className="card"><h3>{a.title}</h3><p className="muted mt-3">{a.summary}</p><p className="accent mt-4">Read →</p></Link>)}</div></section>
      <Launch />
    </>
  );
}

export function Reading({ base, items, slug }: { base: string; items: Article[]; slug: string }) {
  const a = items.find((x) => x.slug === slug);
  if (!a) notFound();
  return (
    <>
      <section className="page-hero"><div className="wrap"><h1>{a.title}</h1><p>{a.summary}</p></div></section>
      <article className="wrap prose pb-20">{a.sections.map(([h, b]) => <section key={h}><h2>{h}</h2><p>{b}</p></section>)}<p><Link href={base} className="accent">← Back</Link></p></article>
      <Launch />
    </>
  );
}
