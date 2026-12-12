import { notFound } from "next/navigation";
import { session } from "@/lib/supabase";
import AgentForm from "../AgentForm";

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { s } = await session();
  const { data } = await s.from("agents").select("*").eq("id", (await params).id).maybeSingle();
  if (!data) notFound();
  return <><h1>Edit {data.name}</h1><AgentForm a={data} /></>;
}
