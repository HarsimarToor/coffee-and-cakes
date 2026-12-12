import Link from "next/link";
import { FaArrowRight, FaWifi, FaPlug, FaSquareParking, FaBookOpen, FaLocationDot } from "react-icons/fa6";
import Photo from "@/components/Photo";
import OpenNow from "@/components/OpenNow";
import { ReserveCTA, SectionTitle, Wave } from "@/components/Sections";
import { ReviewCard, Stars, averageRating, SampleBadge } from "@/components/Reviews";
import { site, peso } from "@/config/site";

const amenityIcons = [FaWifi, FaPlug, FaSquareParking, FaBookOpen];

export default function HomePage() {
  const signatures = site.menu.flatMap((c) => c.items).filter((i) => i.image !== undefined);
  const avg = averageRating();

  return (
    <>
      {/* Hero */}
      <section className="container-page grid items-center gap-12 pt-12 pb-16 md:grid-cols-[1.05fr_1fr] md:pt-20">
        <div>
          <OpenNow />
          <h1 className="mt-6 text-5xl leading-[1.02] font-semibold tracking-tight sm:text-7xl">
            Coffee worth <span className="text-caramel italic">slowing down</span> for.
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">{site.tagline}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href="/menu" className="btn-primary">See the menu <FaArrowRight /></Link>
            <Link href="/reserve" className="btn-soft">Reserve a table</Link>
          </div>
          <div className="mt-10 flex items-center gap-3 text-sm">
            <Stars rating={avg} />
            <span className="font-bold">{avg.toFixed(1)}</span>
            <span className="text-muted">from our regulars</span>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-md">
          <Photo
            src={site.images.hero}
            alt="A latte with latte art on a wooden table by the window"
            label="Hero photo: latte or cafe interior"
            className="aspect-[4/5] rounded-t-[999px] rounded-b-[2.5rem] shadow-[0_30px_60px_-25px_rgba(43,29,22,0.45)]"
            priority
          />
          <div className="absolute -bottom-5 -left-5 rotate-[-4deg] rounded-2xl bg-foam px-5 py-4 shadow-lg ring-1 ring-line">
            <p className="font-serif text-sm text-caramel italic">Baked this morning</p>
            <p className="font-serif text-lg font-semibold">Burnt Basque Cheesecake</p>
          </div>
        </div>
      </section>

      {/* Signatures */}
      <section className="text-foam">
        <Wave className="text-latte" />
        <div className="bg-latte pt-8 pb-20 text-espresso">
          <div className="container-page">
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <SectionTitle eyebrow="Our favorites" title="What regulars order" />
              <Link href="/menu" className="flex items-center gap-2 text-sm font-bold text-mocha transition-all hover:gap-3">Full menu <FaArrowRight /></Link>
            </div>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {signatures.map((item) => (
                <article key={item.name} className="group">
                  <Photo src={item.image} alt={item.name} label={item.name} className="aspect-square rounded-[2rem] transition duration-500 group-hover:-translate-y-1" sizes="(max-width: 640px) 100vw, 25vw" />
                  <div className="mt-4 flex items-start justify-between gap-3">
                    <div>
                      {item.tag && <p className="text-xs font-bold tracking-wide text-caramel uppercase">{item.tag}</p>}
                      <h3 className="mt-0.5 text-xl font-semibold">{item.name}</h3>
                    </div>
                    <p className="shrink-0 font-serif text-lg font-semibold">{peso(item.price)}</p>
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
        <Wave className="text-latte" flip />
      </section>

      {/* Story */}
      <section className="container-page mt-20 grid items-center gap-12 md:grid-cols-2">
        <Photo src={site.images.story} alt="Our baker preparing cakes in the kitchen" label="Story photo: baker or barista at work" className="aspect-[5/4] rounded-[2.5rem]" />
        <div>
          <SectionTitle eyebrow="Our story" title="Started with one oven and a lot of coffee" />
          <div className="mt-5 space-y-4 leading-relaxed text-muted">
            <p>Coffee and Cakes began as a home bakery taking cake orders on Facebook. Our neighbors in Matina kept asking where they could sit down with a slice, so we opened a small cafe.</p>
            <p>Today we roast with beans from Mt. Apo farms, bake everything in-house every morning, and keep the music low enough for good conversations.</p>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="container-page mt-28">
        <div className="text-center">
          <SectionTitle eyebrow="Kind words" title="Our regulars say it best" center />
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <Stars rating={avg} />
            <span className="text-sm font-bold">{avg.toFixed(1)} out of 5</span>
            <SampleBadge />
          </div>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {site.reviews.slice(0, 3).map((r, i) => (
            <ReviewCard key={r.name} review={r} tilt={[-1.5, 1, -0.8][i]} />
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link href="/reviews" className="btn-soft">Read all reviews</Link>
        </div>
      </section>

      {/* Visit */}
      <section className="container-page mt-28 grid items-center gap-12 md:grid-cols-2">
        <div>
          <SectionTitle eyebrow="Come by" title="Made for long stays" />
          <p className="mt-4 flex gap-2 text-muted"><FaLocationDot className="mt-1 shrink-0 text-caramel" /> {site.contact.address}</p>
          <div className="mt-8 grid grid-cols-2 gap-4">
            {site.amenities.map((a, i) => {
              const Icon = amenityIcons[i];
              return (
                <div key={a.title} className="rounded-2xl bg-foam p-5 ring-1 ring-line">
                  <Icon className="h-5 w-5 text-caramel" />
                  <p className="mt-3 font-bold">{a.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-muted">{a.text}</p>
                </div>
              );
            })}
          </div>
          <Link href="/visit" className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-mocha transition-all hover:gap-3">Hours and directions <FaArrowRight /></Link>
        </div>
        <Photo src={site.images.exterior} alt="The front of Coffee and Cakes with its green awning" label="Cafe exterior or cozy corner" className="aspect-[4/5] rounded-[2.5rem] md:aspect-square" />
      </section>

      <ReserveCTA />
    </>
  );
}
