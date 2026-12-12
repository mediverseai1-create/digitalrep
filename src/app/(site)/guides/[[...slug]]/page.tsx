import { notFound } from "next/navigation";
import { Listing, Reading } from "@/components/Article";
import { GUIDES } from "@/content/articles";

export default async function Page({ params }: { params: Promise<{ slug?: string[] }> }) {
  const { slug } = await params;
  if (!slug) return <Listing base="/guides" title="Guides" sub="Honest comparisons to help you choose an approach." items={GUIDES} />;
  if (slug.length > 1) notFound();
  return <Reading base="/guides" items={GUIDES} slug={slug[0]} />;
}
