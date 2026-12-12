import Link from "next/link";
import { notFound } from "next/navigation";
import { EmailForm, Launch } from "@/components/Chrome";
import { PAGES, findPage } from "@/content/pages";

type Props = { params: Promise<{ slug: string[] }> };
export const dynamicParams = false;
export const generateStaticParams = () => PAGES.map((p) => ({ slug: p.slug.split("/") }));
export async function generateMetadata({ params }: Props) {
  const p = findPage((await params).slug.join("/"));
  return p ? { title: p.title, description: p.intro } : {};
}

export default async function Page({ params }: Props) {
  const p = findPage((await params).slug.join("/"));
  if (!p) notFound();
  const prefix = p.slug.includes("/") ? p.slug.split("/")[0] + "/" : "products/";
  const group = PAGES.filter((x) => x.slug.startsWith(prefix));
  const at = group.findIndex((x) => x.slug === p.slug);
  const more = [1, 2, 3].map((n) => group[(at + n) % group.length]);
  return (
    <>
      <section className="page-hero"><div className="wrap">
        <span className="tag">{p.title}</span>{p.planned && <span className="tag ml-2">Includes planned features</span>}
        <h1 className="mx-auto mt-6 max-w-3xl">{p.tagline}</h1><p>{p.intro}</p>
        <div className="flex justify-center"><EmailForm /></div>
      </div></section>
      <section className="sec sand"><div className="wrap">
        <div className="head"><span className="tag">The gap</span><h2 className="mt-4">{p.problem[0]}</h2></div>
        <div className="grid3">{p.problem[1].map((t, i) => <div className="card" key={t}><p className="stat accent">0{i + 1}</p><p className="mt-4">{t}</p></div>)}</div>
      </div></section>
      <section className="sec"><div className="wrap grid2 items-center">
        <div><span className="tag">The shift</span><h2 className="my-4">{p.answer[0]}</h2><p className="muted mb-8 text-lg">{p.answer[1]}</p><Link href="/signup" className="btn">Start free</Link></div>
        <div className="dark flex flex-col gap-3 p-8">
          <p className="text-sm text-white/60">Example conversation</p>
          <p className="bubble">“Why should I spend time on this?”</p>
          <p className="bubble me">“Good question. What made you start looking into this now?”</p>
          <p className="bubble">“We keep missing people who wanted to talk.”</p>
          <p className="bubble me">“Then let us look at where they drop off. Is Thursday morning open?”</p>
        </div>
      </div></section>
      <section className="sec white"><div className="wrap">
        <div className="head"><h2>How it <span className="accent">works for you</span></h2></div>
        <div className="grid4">{p.features.map(([t, b]) => <div className="card" key={t}><h3>{t}</h3><p className="muted mt-3">{b}</p></div>)}</div>
      </div></section>
      <section className="sec sand"><div className="wrap">
        <div className="head"><h2>Explore more</h2></div>
        <div className="grid3">{more.map((m) => <Link className="card" key={m.slug} href={`/${m.slug}`}><h3>{m.title}</h3><p className="muted mt-3">{m.tagline}</p><p className="accent mt-4">Learn more →</p></Link>)}</div>
      </div></section>
      <Launch />
    </>
  );
}
