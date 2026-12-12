import type { Metadata } from "next";
import { FaGoogle, FaPenToSquare } from "react-icons/fa6";
import { PageHeader, ReserveCTA } from "@/components/Sections";
import { ReviewCard, Stars, averageRating, SampleBadge } from "@/components/Reviews";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Reviews",
  description: "What customers say about Coffee and Cakes in Davao City.",
};

export default function ReviewsPage() {
  const avg = averageRating();
  const counts = [5, 4, 3, 2, 1].map((star) => ({ star, count: site.reviews.filter((r) => r.rating === star).length }));

  return (
    <>
      <PageHeader eyebrow="Reviews" title="Kind words from our regulars" />

      <section className="container-page">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-8 rounded-[2rem] bg-foam p-8 ring-1 ring-line sm:flex-row">
          <div className="text-center sm:w-48 sm:shrink-0">
            <p className="font-serif text-6xl font-semibold">{avg.toFixed(1)}</p>
            <Stars rating={avg} className="mt-2 justify-center" />
            <p className="mt-2 text-sm text-muted">{site.reviews.length} reviews</p>
          </div>
          <div className="w-full flex-1 space-y-2">
            {counts.map(({ star, count }) => (
              <div key={star} className="flex items-center gap-3 text-xs">
                <span className="w-3 font-bold">{star}</span>
                <span className="h-2 flex-1 overflow-hidden rounded-full bg-latte/60">
                  <span className="block h-full rounded-full bg-star" style={{ width: `${(count / site.reviews.length) * 100}%` }} />
                </span>
                <span className="w-4 text-right text-muted">{count}</span>
              </div>
            ))}
          </div>
          <div className="flex w-full flex-col gap-2 sm:w-auto">
            <a href={site.contact.googleReviewsUrl} target="_blank" rel="noopener noreferrer" className="btn-soft"><FaGoogle /> All on Google</a>
            <a href={site.contact.googleReviewsUrl} target="_blank" rel="noopener noreferrer" className="btn-primary"><FaPenToSquare /> Leave a review</a>
          </div>
        </div>
        <div className="mt-4 text-center"><SampleBadge /></div>

        <div className="mt-14 columns-1 gap-6 space-y-6 md:columns-2 lg:columns-3">
          {site.reviews.map((r, i) => (
            <div key={r.name} className="break-inside-avoid">
              <ReviewCard review={r} tilt={i % 2 === 0 ? -0.8 : 0.8} />
            </div>
          ))}
        </div>
      </section>

      <ReserveCTA />
    </>
  );
}
