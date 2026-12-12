"use client";

import { useState } from "react";
import { FaCircleCheck, FaPaperPlane, FaMinus, FaPlus } from "react-icons/fa6";
import { site } from "@/config/site";

const ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT;
const times = ["8:00 AM", "10:00 AM", "12:00 PM", "2:00 PM", "4:00 PM", "6:00 PM", "7:00 PM", "8:00 PM"];

type Status = "idle" | "sending" | "sent" | "error";

export default function ReserveForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [guests, setGuests] = useState(2);
  const [type, setType] = useState(site.reserveTypes[0]);
  const today = new Date().toISOString().split("T")[0];

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const data = new FormData(e.currentTarget);
    if (!ENDPOINT) {
      await new Promise((r) => setTimeout(r, 700));
      setStatus("sent");
      return;
    }
    try {
      const res = await fetch(ENDPOINT, { method: "POST", body: data, headers: { Accept: "application/json" } });
      setStatus(res.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="flex flex-col items-center py-14 text-center">
        <FaCircleCheck className="h-14 w-14 text-caramel" />
        <h2 className="mt-5 text-3xl font-semibold">See you soon!</h2>
        <p className="mt-2 max-w-md text-muted">
          We got your request and will confirm through text or Messenger shortly.
          {!ENDPOINT && " (Demo mode: no message was actually sent.)"}
        </p>
        <button onClick={() => setStatus("idle")} className="btn-soft mt-8">Make another reservation</button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
      <fieldset className="sm:col-span-2">
        <legend className="mb-2 text-sm font-bold">What's the occasion?</legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {site.reserveTypes.map((t) => (
            <label key={t} className="flex cursor-pointer items-center gap-2.5 rounded-2xl border border-line bg-foam px-4 py-3 text-sm has-[:checked]:border-caramel has-[:checked]:bg-latte/50">
              <input type="radio" name="type" value={t} checked={type === t} onChange={() => setType(t)} className="accent-[var(--color-caramel)]" />
              {t}
            </label>
          ))}
        </div>
      </fieldset>

      <label className="block">
        <span className="mb-1.5 block text-sm font-bold">Name</span>
        <input name="name" required className="field" placeholder="Your name" autoComplete="name" />
      </label>
      <label className="block">
        <span className="mb-1.5 block text-sm font-bold">Mobile number</span>
        <input name="mobile" required type="tel" className="field" placeholder="09XX XXX XXXX" autoComplete="tel" pattern="[0-9+ ]{10,15}" />
      </label>
      <label className="block">
        <span className="mb-1.5 block text-sm font-bold">Date</span>
        <input name="date" type="date" required min={today} className="field" />
      </label>
      <label className="block">
        <span className="mb-1.5 block text-sm font-bold">Time</span>
        <select name="time" required className="field" defaultValue="">
          <option value="" disabled>Choose a time</option>
          {times.map((t) => <option key={t}>{t}</option>)}
        </select>
      </label>

      <div className="sm:col-span-2">
        <span className="mb-1.5 block text-sm font-bold">Number of guests</span>
        <div className="flex items-center gap-4">
          <button type="button" onClick={() => setGuests((g) => Math.max(1, g - 1))} className="flex h-11 w-11 items-center justify-center rounded-full bg-foam ring-1 ring-line hover:ring-caramel" aria-label="Fewer guests"><FaMinus /></button>
          <span className="w-12 text-center font-serif text-3xl font-semibold">{guests}</span>
          <button type="button" onClick={() => setGuests((g) => Math.min(40, g + 1))} className="flex h-11 w-11 items-center justify-center rounded-full bg-foam ring-1 ring-line hover:ring-caramel" aria-label="More guests"><FaPlus /></button>
          <input type="hidden" name="guests" value={guests} />
          {guests > 12 && <span className="text-xs text-muted">For groups over 12, we suggest booking the whole upstairs.</span>}
        </div>
      </div>

      {type !== site.reserveTypes[0] && (
        <label className="block sm:col-span-2">
          <span className="mb-1.5 block text-sm font-bold">Want to pre-order a whole cake?</span>
          <select name="cake" className="field" defaultValue="No cake, thanks">
            <option>No cake, thanks</option>
            {site.menu.find((c) => c.id === "cakes")?.items.map((i) => <option key={i.name}>{i.name} (whole)</option>)}
          </select>
          <span className="mt-1.5 block text-xs text-muted">Whole cakes need 2 days' notice.</span>
        </label>
      )}

      <label className="block sm:col-span-2">
        <span className="mb-1.5 block text-sm font-bold">Notes (optional)</span>
        <textarea name="notes" rows={4} className="field resize-none" placeholder="Seating preference, decorations, allergies…" />
      </label>

      {status === "error" && (
        <p className="text-sm text-rose-600 sm:col-span-2">Something went wrong. Please message us on Messenger or call {site.contact.phone}.</p>
      )}

      <div className="sm:col-span-2">
        <button type="submit" disabled={status === "sending"} className="btn-primary w-full disabled:opacity-60 sm:w-auto">
          <FaPaperPlane /> {status === "sending" ? "Sending…" : "Request reservation"}
        </button>
        <p className="mt-3 text-xs text-muted">We'll confirm your reservation by text or Messenger.</p>
      </div>
    </form>
  );
}
