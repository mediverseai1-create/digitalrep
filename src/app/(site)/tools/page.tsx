import Checker from "./Checker";
export const metadata = { title: "Free email domain tools" };
export default function Page() {
  return (<><section className="page-hero"><div className="wrap"><h1>Check your sending domain</h1><p>Live DNS lookups for SPF, DMARC, DKIM, MX and BIMI records.</p></div></section><div className="wrap prose pb-20"><Checker /></div></>);
}
