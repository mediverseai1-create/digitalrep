import { notFound } from "next/navigation";
import { Listing, Reading } from "@/components/Article";
import { POSTS } from "@/content/articles";

export default async function Page({ params }: { params: Promise<{ slug?: string[] }> }) {
  const { slug } = await params;
  if (!slug) return <Listing base="/blog" title="Field Notes" sub="Practical writing on voice agents and sales conversations." items={POSTS} />;
  if (slug.length > 1) notFound();
  return <Reading base="/blog" items={POSTS} slug={slug[0]} />;
}
