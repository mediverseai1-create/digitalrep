import Link from "next/link";
import Header from "@/components/Header";
import { Footer } from "@/components/Chrome";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className="announce">DigitalRep: AI agents that converse, qualify and coach your revenue team</div>
      <Header />
      <main>{children}</main>
      <Footer />
      <div className="float"><span>AI agents for every revenue conversation</span><Link href="/signup" className="btn light">Sign up</Link></div>
    </>
  );
}
