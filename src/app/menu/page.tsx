import type { Metadata } from "next";
import { FaMotorcycle } from "react-icons/fa6";
import Photo from "@/components/Photo";
import { PageHeader, ReserveCTA } from "@/components/Sections";
import { site, peso } from "@/config/site";

export const metadata: Metadata = {
  title: "Menu",
  description: "Coffee, non-coffee drinks, cakes, pastries and all-day meals at Coffee and Cakes, Davao City.",
};

export default function MenuPage() {
  return (
    <>
      <PageHeader eyebrow="Menu" title="Brewed, baked and served with care" intro="Prices include VAT. Ask our baristas about today's pastries and seasonal drinks." />

      {/* Category jump links */}
      <nav className="sticky top-[4.25rem] z-30 border-y border-line bg-cream/95 backdrop-blur">
        <div className="container-page flex gap-2 overflow-x-auto py-3">
          {site.menu.map((c) => (
            <a key={c.id} href={`#${c.id}`} className="shrink-0 rounded-full bg-foam px-4 py-2 text-sm font-bold ring-1 ring-line transition hover:bg-espresso hover:text-foam">
              {c.name}
            </a>
          ))}
        </div>
      </nav>

      <div className="container-page mt-12 space-y-20">
        {site.menu.map((cat) => (
          <section key={cat.id} id={cat.id} className="scroll-mt-36">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b-2 border-espresso pb-3">
              <h2 className="text-3xl font-semibold sm:text-4xl">{cat.name}</h2>
              {cat.note && <p className="text-sm text-muted italic">{cat.note}</p>}
            </div>
            <ul className="mt-6 grid gap-x-12 gap-y-1 md:grid-cols-2">
              {cat.items.map((item) => (
                <li key={item.name} className="flex gap-4 border-b border-dashed border-line py-5">
                  {item.image !== undefined && (
                    <Photo src={item.image} alt={item.name} className="h-20 w-20 shrink-0 rounded-2xl" sizes="80px" />
                  )}
                  <div className="flex-1">
                    <div className="flex items-baseline gap-3">
                      <h3 className="font-serif text-lg font-semibold">{item.name}</h3>
                      <span className="flex-1 border-b border-dotted border-mocha/30" />
                      <span className="font-serif text-lg font-semibold">{peso(item.price)}</span>
                    </div>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{item.description}</p>
                    {item.tag && (
                      <span className="mt-2 inline-block rounded-full bg-latte px-2.5 py-0.5 text-[11px] font-bold tracking-wide text-mocha uppercase">{item.tag}</span>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      {/* Delivery */}
      <section className="container-page mt-20">
        <div className="flex flex-col items-start gap-5 rounded-[2rem] bg-foam p-8 ring-1 ring-line sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-latte text-mocha"><FaMotorcycle className="h-5 w-5" /></span>
            <div>
              <p className="font-serif text-xl font-semibold">Craving from home?</p>
              <p className="text-sm text-muted">Order for delivery around Davao City.</p>
            </div>
          </div>
          <div className="flex gap-3">
            <a href={site.contact.foodpanda} target="_blank" rel="noopener noreferrer" className="btn bg-[#d70f64] text-white hover:brightness-110">foodpanda</a>
            <a href={site.contact.grabfood} target="_blank" rel="noopener noreferrer" className="btn bg-[#00b14f] text-white hover:brightness-110">GrabFood</a>
          </div>
        </div>
      </section>

      <ReserveCTA />
    </>
  );
}
