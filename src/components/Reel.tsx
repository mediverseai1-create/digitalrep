"use client";
import { useState } from "react";
import { speak } from "./speech";

const calls = [
  ["Lead Qualification", "Picks up a stalled inquiry, asks what changed and qualifies.", "#8b79c9", "Hi Sam, you asked about us last month. Is slow follow-up still the problem you wanted to solve?"],
  ["Account Expansion", "Learns how a customer is using the product and spots room to grow.", "#7f98c4", "You mentioned a second team. What would they need to do in their first week?"],
  ["Inbound Sales Line", "Answers, understands the need and points the caller the right way.", "#c4708a", "Thanks for calling. Are you comparing options, or do you need help with an existing account?"],
  ["Churn Prevention", "Checks in, listens for friction and escalates early.", "#dd8c62", "Before your renewal, what has been harder than you expected?"],
  ["Appointment Setting", "Confirms the booking and finds another time if needed.", "#6fa08f", "I have you down for Thursday at two. Does that still work, or shall we look at Friday?"],
];

export default function Reel() {
  const [on, setOn] = useState(0);
  return (
    <div className="reel">
      {calls.map(([t, d, color, line], i) => (
        <button type="button" key={t} className={`rec ${on === i ? "on" : ""}`} onClick={(e) => { if (on === i) return speak(line); setOn(i); e.currentTarget.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" }); }}>
          <svg viewBox="0 0 300 200" preserveAspectRatio="none" aria-hidden>
            {[0, 18, 36].map((y) => <path key={y} fill={color} opacity=".45" d={`M0 ${80 + y} C40 ${20 + y} 70 ${20 + y} 110 ${80 + y} S180 ${150 + y} 220 ${70 + y} S280 ${60 + y} 300 ${90 + y} V200 H0Z`} />)}
          </svg>
          <small className="accent font-semibold">Sample line</small>
          <span>
            <h3>{t}</h3><span className="mt-2 block text-sm opacity-80">{d}</span>
            {on === i && <span className="mt-4 block rounded-full border border-white/25 px-4 py-2 text-sm">Select again to play the voice</span>}
          </span>
        </button>
      ))}
    </div>
  );
}
