"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { FaBars, FaXmark } from "react-icons/fa6";
import { nav, site } from "@/config/site";
import { CupLogo } from "./Sections";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-cream/90 backdrop-blur">
      <div className="container-page flex h-[4.25rem] items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <CupLogo className="h-9 w-9" />
          <span className="font-serif text-xl font-semibold tracking-tight">{site.name}</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-sm font-bold transition hover:text-caramel ${pathname === item.href ? "text-caramel" : "text-espresso/75"}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link href="/reserve" className="btn-primary hidden md:inline-flex">
          Reserve a table
        </Link>

        <button
          className="flex h-10 w-10 items-center justify-center rounded-full ring-1 ring-line md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <FaXmark /> : <FaBars />}
        </button>
      </div>

      {open && (
        <div className="border-t border-line bg-cream md:hidden">
          <nav className="container-page flex flex-col py-3">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`px-1 py-3 font-serif text-lg ${pathname === item.href ? "text-caramel" : ""}`}
              >
                {item.label}
              </Link>
            ))}
            <Link href="/reserve" onClick={() => setOpen(false)} className="btn-primary mt-3">
              Reserve a table
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
