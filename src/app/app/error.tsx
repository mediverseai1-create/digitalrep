"use client";
export default function Error({ reset }: { reset: () => void }) {
  return <div className="note">Something went wrong loading this page. If this is a new installation, check that supabase/schema.sql has been run. <button className="ghost" onClick={reset}>Retry</button></div>;
}
