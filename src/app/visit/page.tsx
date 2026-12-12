import type { Metadata } from "next";
import { FaLocationDot, FaDiamondTurnRight, FaWifi, FaPlug, FaSquareParking, FaBookOpen, FaPhone } from "react-icons/fa6";
import OpenNow from "@/components/OpenNow";
import { PageHeader, ReserveCTA } from "@/components/Sections";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Visit Us",
  description: "Hours, directions, parking and Wi-Fi at Coffee and Cakes, Matina, Davao City.",
};

const icons = [FaWifi, FaPlug, FaSquareParking, FaBookOpen];

export default function VisitPage() {
  return (
    <>
      <PageHeader eyebrow="Visit us" title="Find your seat in Matina" />
      <div className="-mt-4 mb-12 text-center"><OpenNow /></div>

      <section className="container-page grid gap-8 lg:grid-cols-[1fr_1.2fr]">
        <div className="space-y-6">
          <div className="rounded-[2rem] bg-foam p-7 ring-1 ring-line">
            <h2 className="text-2xl font-semibold">Address</h2>
            <p className="mt-3 flex gap-2"><FaLocationDot className="mt-1 shrink-0 text-caramel" /> {site.contact.address}</p>
            <p className="mt-2 pl-6 text-sm text-muted">{site.contact.landmark}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a href={site.contact.mapLink} target="_blank" rel="noopener noreferrer" className="btn-primary"><FaDiamondTurnRight /> Get directions</a>
              <a href={site.contact.phoneHref} className="btn-soft"><FaPhone /> {site.contact.phone}</a>
            </div>
          </div>
          <div className="rounded-[2rem] bg-foam p-7 ring-1 ring-line">
            <h2 className="text-2xl font-semibold">Opening hours</h2>
            <ul className="mt-4 space-y-2.5">
              {site.hoursSummary.map((h) => (
                <li key={h.days} className="flex items-baseline gap-3 text-sm">
                  <span className="font-bold">{h.days}</span>
                  <span className="flex-1 border-b border-dotted border-mocha/30" />
                  <span>{h.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <iframe
          title="Map to Coffee and Cakes"
          src={site.contact.mapEmbed}
          className="h-[420px] w-full rounded-[2rem] ring-1 ring-line lg:h-full"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>

      <section className="container-page mt-16">
        <h2 className="text-center text-3xl font-semibold">Good to know</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {site.amenities.map((a, i) => {
            const Icon = icons[i];
            return (
              <div key={a.title} className="rounded-[1.75rem] bg-latte/60 p-6">
                <Icon className="h-6 w-6 text-mocha" />
                <p className="mt-4 font-serif text-lg font-semibold">{a.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted">{a.text}</p>
              </div>
            );
          })}
        </div>
      </section>

      <ReserveCTA />
    </>
  );
}
