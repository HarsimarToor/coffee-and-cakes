"use client";

import { useEffect, useState } from "react";
import { site } from "@/config/site";

type State = { open: boolean; text: string } | null;

const toMinutes = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
};

const label = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  const suffix = h >= 12 ? "PM" : "AM";
  const hour = h % 12 === 0 ? 12 : h % 12;
  return `${hour}${m ? ":" + String(m).padStart(2, "0") : ""} ${suffix}`;
};

/** Live "Open now / Closed" badge, based on the current time in the Philippines. */
export function getStatus(now = new Date()): { open: boolean; text: string } {
  const ph = new Date(now.toLocaleString("en-US", { timeZone: "Asia/Manila" }));
  const minutes = ph.getHours() * 60 + ph.getMinutes();
  const today = site.hours.find((h) => h.day === ph.getDay());
  if (today && minutes >= toMinutes(today.open) && minutes < toMinutes(today.close)) {
    return { open: true, text: `Open now · until ${label(today.close)}` };
  }
  if (today && minutes < toMinutes(today.open)) {
    return { open: false, text: `Closed · opens ${label(today.open)}` };
  }
  const tomorrow = site.hours.find((h) => h.day === (ph.getDay() + 1) % 7);
  return { open: false, text: tomorrow ? `Closed · opens ${label(tomorrow.open)} tomorrow` : "Closed" };
}

export default function OpenNow({ className = "" }: { className?: string }) {
  const [status, setStatus] = useState<State>(null);

  useEffect(() => {
    setStatus(getStatus());
    const id = setInterval(() => setStatus(getStatus()), 60_000);
    return () => clearInterval(id);
  }, []);

  return (
    <span className={`inline-flex items-center gap-2 rounded-full bg-foam px-3.5 py-1.5 text-xs font-bold ring-1 ring-line ${className}`}>
      <span className={`h-2 w-2 rounded-full ${status ? (status.open ? "bg-emerald-500" : "bg-rose-400") : "bg-latte"}`} />
      {status ? status.text : "Checking hours…"}
    </span>
  );
}
