import type { Metadata } from "next";
import { FaFacebookMessenger, FaCakeCandles, FaUsers } from "react-icons/fa6";
import ReserveForm from "@/components/ReserveForm";
import { PageHeader } from "@/components/Sections";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Reserve",
  description: "Reserve a table, a birthday setup or the whole upstairs at Coffee and Cakes, Davao City.",
};

export default function ReservePage() {
  return (
    <div className="pb-24">
      <PageHeader eyebrow="Reservations" title="Save us a seat" intro="Tables, birthdays, meetings or the whole upstairs. We confirm every request by text or Messenger." />

      <section className="container-page grid gap-8 lg:grid-cols-[1fr_320px]">
        <div className="rounded-[2rem] bg-foam p-6 ring-1 ring-line sm:p-10">
          <ReserveForm />
        </div>
        <aside className="space-y-5">
          <a href={site.contact.messenger} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 rounded-[1.75rem] bg-[#0866ff] p-6 text-white transition hover:brightness-110">
            <FaFacebookMessenger className="h-8 w-8 shrink-0" />
            <span>
              <span className="block font-bold">Quicker on Messenger</span>
              <span className="block text-sm text-white/85">We reply within the hour</span>
            </span>
          </a>
          <div className="rounded-[1.75rem] bg-latte/60 p-6">
            <FaCakeCandles className="h-6 w-6 text-mocha" />
            <p className="mt-3 font-serif text-lg font-semibold">Birthday setups</p>
            <p className="mt-1 text-sm leading-relaxed text-muted">Reserved corner, candles and a handwritten message plate, free with any whole cake.</p>
          </div>
          <div className="rounded-[1.75rem] bg-latte/60 p-6">
            <FaUsers className="h-6 w-6 text-mocha" />
            <p className="mt-3 font-serif text-lg font-semibold">Private upstairs</p>
            <p className="mt-1 text-sm leading-relaxed text-muted">Seats up to 30. Great for meetings, workshops and small parties.</p>
          </div>
        </aside>
      </section>
    </div>
  );
}
