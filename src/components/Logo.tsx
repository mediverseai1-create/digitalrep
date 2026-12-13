import Link from "next/link";

export default function Logo({ className = "" }: { className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <Link href="/" className={`logo ${className}`}><img src="/logo.png" alt="" width={34} height={34} />DigitalRep</Link>;
}
