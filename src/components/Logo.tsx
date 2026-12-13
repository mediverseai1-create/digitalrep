import Link from "next/link";

export default function Logo({ className = "" }: { className?: string }) {
  return <Link href="/" className={`logo ${className}`}><i />DigitalRep</Link>;
}
