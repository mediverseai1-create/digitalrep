import Link from "next/link";
import Header from "@/components/Header";
import { Footer } from "@/components/Chrome";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className="announce"><Link href="/demo">NEW: hear a DigitalRep agent handle your own sales scenario →</Link></div>
      <Header />
      <main>{children}</main>
      <Footer />
      <div className="float"><span>Voice agents that prepare every conversation</span><Link href="/demo" className="btn light">Book a demo</Link></div>
    </>
  );
}
