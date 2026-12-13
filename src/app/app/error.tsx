"use client";
export default function Error({ reset }: { reset: () => void }) {
  return <div className="note">Something went wrong loading this page. Please try again. <button className="ghost" onClick={reset}>Retry</button></div>;
}
