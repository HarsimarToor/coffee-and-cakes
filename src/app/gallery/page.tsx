import type { Metadata } from "next";
import { FaInstagram } from "react-icons/fa6";
import Photo from "@/components/Photo";
import { PageHeader, ReserveCTA } from "@/components/Sections";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Photos of our coffee, cakes and cozy corners at Coffee and Cakes, Davao City.",
};

const labels = ["Window seats", "Pour-over bar", "Fresh pastries", "Latte art", "Upstairs study corner", "Whole cakes"];
// A playful, uneven grid: some photos tall, some wide.
const shapes = ["md:row-span-2", "", "md:col-span-2", "", "md:row-span-2", "md:col-span-2"];

export default function GalleryPage() {
  return (
    <>
      <PageHeader eyebrow="Gallery" title="A peek inside" intro="Warm light, slow mornings and a lot of cake. Follow us on Instagram for daily bakes." />

      <section className="container-page grid auto-rows-[200px] grid-cols-2 gap-4 sm:auto-rows-[240px] md:grid-cols-4">
        {site.images.gallery.map((src, i) => (
          <figure key={i} className={`group relative ${shapes[i] ?? ""}`}>
            <Photo src={src} alt={labels[i] ?? "Cafe photo"} label={labels[i]} className="h-full w-full rounded-[1.75rem]" sizes="(max-width: 768px) 50vw, 25vw" />
            {src && (
              <figcaption className="absolute bottom-3 left-3 rounded-full bg-foam/90 px-3 py-1 text-xs font-bold opacity-0 transition group-hover:opacity-100">{labels[i]}</figcaption>
            )}
          </figure>
        ))}
      </section>

      <div className="mt-12 text-center">
        <a href={site.contact.instagram} target="_blank" rel="noopener noreferrer" className="btn-primary"><FaInstagram /> Follow us on Instagram</a>
      </div>

      <ReserveCTA />
    </>
  );
}
