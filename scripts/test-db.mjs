// Integration test for database rules. Creates two temporary users and removes them afterwards.
// Run: node --env-file=.env.local scripts/test-db.mjs
import { createClient } from "@supabase/supabase-js";
import { randomUUID } from "node:crypto";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const opts = { auth: { persistSession: false } };
const admin = createClient(url, process.env.SUPABASE_SERVICE_ROLE_KEY, opts);
let failed = 0;
const check = (name, ok, extra = "") => { if (!ok) failed++; console.log(ok ? "PASS" : "FAIL", name, ok ? "" : extra); };

const users = [];
async function makeUser() {
  const email = `test-${randomUUID().slice(0, 8)}@example.com`, password = randomUUID();
  const { data, error } = await admin.auth.admin.createUser({ email, password, email_confirm: true, user_metadata: { company: "Test Co" } });
  if (error) throw error;
  users.push(data.user.id);
  const c = createClient(url, anon, opts);
  const signIn = await c.auth.signInWithPassword({ email, password });
  if (signIn.error) throw signIn.error;
  return c;
}

try {
  const a = await makeUser(), b = await makeUser();
  const orgA = await a.from("organizations").select("*").single();
  check("signup creates a workspace", orgA.data?.name === "Test Co", orgA.error?.message);
  const agent = await a.from("agents").insert({ name: "A agent" }).select().single();
  check("owner can create an agent", !!agent.data, agent.error?.message);
  const contact = await a.from("contacts").insert({ name: "A contact" }).select().single();
  check("owner can create a contact", !!contact.data, contact.error?.message);
  check("other user sees no agents", (await b.from("agents").select()).data?.length === 0);
  check("other user sees only own workspace", (await b.from("organizations").select()).data?.length === 1);
  const steal = await b.from("contacts").update({ name: "x" }).eq("id", contact.data?.id).select();
  check("other user cannot edit a contact", !steal.data?.length);
  const forge = await b.from("agents").insert({ name: "x", org_id: orgA.data?.id });
  check("cannot insert into another workspace", !!forge.error);
  const upgrade = await a.from("organizations").update({ plan: "pro" }).eq("id", orgA.data?.id).select();
  check("user cannot change own plan", !!upgrade.error);
  check("user cannot delete usage", !!(await a.from("usage_events").delete().gt("id", 0)).error);
  check("user cannot read demo requests", !!(await a.from("demo_requests").select()).error);
  const results = [];
  for (let i = 0; i < 21; i++) results.push((await a.rpc("consume_call")).data);
  check("free plan stops after 20 calls", results.filter(Boolean).length === 20 && results[20] === false, JSON.stringify(results));
  const path = `${orgA.data?.id}/t.txt`;
  const up = await a.storage.from("knowledge").upload(path, new Blob(["hi"], { type: "text/plain" }));
  check("owner can upload a file", !up.error, up.error?.message);
  check("other user cannot download it", !!(await b.storage.from("knowledge").download(path)).error);
  await a.storage.from("knowledge").remove([path]);
} catch (e) {
  failed++; console.log("FAIL setup", e.message);
} finally {
  for (const id of users) await admin.auth.admin.deleteUser(id);
  console.log(`${failed} failed, ${users.length} temporary users removed`);
  process.exitCode = failed ? 1 : 0;
}
