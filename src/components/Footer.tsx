import Link from "next/link";
import { FaFacebook, FaInstagram, FaFacebookMessenger, FaLocationDot, FaPhone, FaClock } from "react-icons/fa6";
import { photoCredits, unsplashHome, unsplashProfile } from "@/config/photos";
import { nav, site } from "@/config/site";
import { AgencyCredit, CupLogo } from "./Sections";

export default function Footer() {
  return (
    <footer className="bg-espresso text-foam/75">
      <div className="container-page grid gap-10 border-t border-foam/10 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2.5">
            <CupLogo className="h-9 w-9" light />
            <p className="font-serif text-xl font-semibold text-foam">{site.name}</p>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed">{site.tagline}</p>
          <div className="mt-5 flex gap-3">
            {[
              { href: site.contact.facebook, icon: FaFacebook, label: "Facebook" },
              { href: site.contact.instagram, icon: FaInstagram, label: "Instagram" },
              { href: site.contact.messenger, icon: FaFacebookMessenger, label: "Messenger" },
            ].map(({ href, icon: Icon, label }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="flex h-10 w-10 items-center justify-center rounded-full bg-foam/10 transition hover:bg-caramel">
                <Icon />
              </a>
            ))}
          </div>
        </div>
        <div>
          <p className="text-sm font-bold text-foam">Explore</p>
          <ul className="mt-4 space-y-2 text-sm">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-foam">{item.label}</Link>
              </li>
            ))}
            <li><Link href="/reserve" className="hover:text-foam">Reserve</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-bold text-foam">Find us</p>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex gap-2"><FaLocationDot className="mt-0.5 shrink-0" /> {site.contact.address}</li>
            <li className="flex gap-2"><FaPhone className="mt-0.5 shrink-0" /><a href={site.contact.phoneHref} className="hover:text-foam">{site.contact.phone}</a></li>
            <li className="flex gap-2"><FaClock className="mt-0.5 shrink-0" /> Daily, 7 AM until late</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-foam/10">
        <div className="container-page flex flex-col gap-2 py-5 text-xs text-foam/45 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} {site.name}. Brewed in Davao City.</p>
          {site.isDemo && (
            <p className="flex flex-wrap items-center gap-1.5">
              Demo website by <AgencyCredit tone="light" className="h-3.5" /> · Fictional cafe for portfolio purposes.
            </p>
          )}
        </div>
      </div>
      <div className="border-t border-foam/10">
        <p className="container-page py-4 text-[11px] leading-relaxed text-foam/40">
          Photos from{" "}
          <a href={unsplashHome} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">Unsplash</a> by{" "}
          {photoCredits.map((c, i) => (
            <span key={c.username}>
              <a href={unsplashProfile(c.username)} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">{c.name}</a>
              {i < photoCredits.length - 1 ? ", " : "."}
            </span>
          ))}
        </p>
      </div>
    </footer>
  );
}
