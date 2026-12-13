import { logout } from "../(auth)/actions";
import { session } from "@/lib/supabase";
import Nav from "./Nav";
import Logo from "@/components/Logo";

export const dynamic = "force-dynamic";

export default async function Layout({ children }: { children: React.ReactNode }) {
  const { org, user } = await session();
  return (
    <div className="app">
      <aside className="side">
        <Logo className="mb-3 mr-4" />
        <p className="muted mb-3 text-xs">{org.name} · {org.plan} plan<br />{user.email}</p>
        <Nav />
        <form action={logout} className="mt-4"><button className="ghost">Log out</button></form>
      </aside>
      <main className="main">{children}</main>
    </div>
  );
}
