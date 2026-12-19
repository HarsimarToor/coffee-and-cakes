import Link from "next/link";
import { FaFacebookMessenger, FaCalendarCheck } from "react-icons/fa6";
import { site } from "@/config/site";

/** Coffee cup mark with gently rising steam. */
export function CupLogo({ className = "", light }: { className?: string; light?: boolean }) {
  const cup = light ? "var(--color-foam)" : "var(--color-espresso)";
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <g className="steam" fill="none" stroke="var(--color-caramel)" strokeWidth="2" strokeLinecap="round">
        <path d="M18 14c-2-3 2-4 0-7" />
        <path d="M24 14c-2-3 2-4 0-7" />
        <path d="M30 14c-2-3 2-4 0-7" />
      </g>
      <path d="M9 19h28v9a12 12 0 0 1-12 12h-4A12 12 0 0 1 9 28z" fill={cup} />
      <path d="M37 22h2.5a4.5 4.5 0 0 1 0 9H36" fill="none" stroke={cup} strokeWidth="3" />
      <ellipse cx="23" cy="20" rx="13" ry="2.4" fill="var(--color-caramel)" />
    </svg>
  );
}

/** Soft wavy divider, like milk poured into coffee. */
export function Wave({ className = "", flip }: { className?: string; flip?: boolean }) {
  return (
    <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className={`block h-8 w-full sm:h-12 ${flip ? "rotate-180" : ""} ${className}`} aria-hidden="true">
      <path d="M0 30c120 22 240 28 360 14S600 0 720 6s240 40 360 42 240-18 360-30v42H0z" fill="currentColor" />
    </svg>
  );
}

export function PageHeader({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) {
  return (
    <section className="relative">
      <div className="container-page pt-14 pb-10 text-center sm:pt-20">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mx-auto mt-2 max-w-3xl text-4xl font-semibold tracking-tight sm:text-6xl">{title}</h1>
        {intro && <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{intro}</p>}
      </div>
    </section>
  );
}

export function SectionTitle({ eyebrow, title, intro, center }: { eyebrow: string; title: string; intro?: string; center?: boolean }) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-1 text-3xl font-semibold tracking-tight sm:text-5xl">{title}</h2>
      {intro && <p className="mt-4 leading-relaxed text-muted">{intro}</p>}
    </div>
  );
}

export function ReserveCTA() {
  return (
    <section className="mt-24 text-espresso">
      <Wave className="text-espresso" />
      <div className="bg-espresso py-16 text-center text-foam sm:py-20">
        <div className="container-page">
          <p className="font-serif text-lg text-caramel italic">Save your spot</p>
          <h2 className="mx-auto mt-2 max-w-2xl text-3xl font-semibold sm:text-5xl">Birthdays, meetings or just a quiet table for two</h2>
          <p className="mx-auto mt-4 max-w-xl text-foam/75">Reserve online in a minute, or message us. Whole cakes need 2 days' notice.</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/reserve" className="btn bg-caramel text-foam hover:bg-caramel-dark">
              <FaCalendarCheck /> Reserve a table
            </Link>
            <a href={site.contact.messenger} target="_blank" rel="noopener noreferrer" className="btn text-foam ring-1 ring-foam/30 hover:bg-foam/10">
              <FaFacebookMessenger /> Message us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Simmerly Web logo, used for the "built by" credit.
 * tone="light" is the cream logo for dark backgrounds, tone="dark" the ink logo for light ones.
 * Links to the agency site once site.agency.url is set.
 */
export function AgencyCredit({ tone, className = "h-4" }: { tone: "light" | "dark"; className?: string }) {
  const logo = (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={tone === "light" ? "/brand/simmerly-web-light.webp" : "/brand/simmerly-web-dark.webp"}
      alt={site.agency.name}
      width={335}
      height={64}
      className={`inline-block w-auto align-middle ${className}`}
    />
  );
  if (!site.agency.url) return logo;
  return (
    <a href={site.agency.url} target="_blank" rel="noopener" className="inline-flex align-middle">
      {logo}
    </a>
  );
}

export function DemoRibbon() {
  if (!site.isDemo) return null;
  return (
    <div className="bg-espresso py-2 text-center text-xs text-foam/75">
      This is a demo website for a fictional cafe, built by <AgencyCredit tone="light" className="ml-0.5 h-3.5" />
    </div>
  );
}
