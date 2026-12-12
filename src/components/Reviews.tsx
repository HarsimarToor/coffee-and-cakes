import { FaStar, FaRegStar, FaGoogle, FaFacebook } from "react-icons/fa6";
import type { Review } from "@/config/site";
import { site } from "@/config/site";

export function Stars({ rating, className = "" }: { rating: number; className?: string }) {
  return (
    <span className={`flex gap-0.5 text-star ${className}`} aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => (i <= Math.round(rating) ? <FaStar key={i} /> : <FaRegStar key={i} />))}
    </span>
  );
}

export function ReviewCard({ review, tilt = 0 }: { review: Review; tilt?: number }) {
  const SourceIcon = review.source === "Google" ? FaGoogle : FaFacebook;
  return (
    <figure
      className="flex h-full flex-col rounded-3xl bg-foam p-7 shadow-[0_10px_30px_-12px_rgba(43,29,22,0.18)] ring-1 ring-line transition hover:rotate-0"
      style={{ transform: tilt ? `rotate(${tilt}deg)` : undefined }}
    >
      <div className="flex items-center justify-between">
        <Stars rating={review.rating} className="text-sm" />
        <span className="flex items-center gap-1.5 text-xs text-muted"><SourceIcon /> {review.source}</span>
      </div>
      <blockquote className="mt-4 flex-1 font-serif text-lg leading-snug">“{review.text}”</blockquote>
      <figcaption className="mt-5 flex items-center gap-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-latte font-serif font-semibold text-mocha">{review.name.charAt(0)}</span>
        <span>
          <span className="block text-sm font-bold">{review.name}</span>
          <span className="block text-xs text-muted">{review.date}</span>
        </span>
      </figcaption>
    </figure>
  );
}

export const averageRating = () => site.reviews.reduce((s, r) => s + r.rating, 0) / site.reviews.length;

export function SampleBadge() {
  if (!site.isDemo) return null;
  return (
    <span className="inline-flex rounded-full bg-latte/70 px-3 py-1 text-xs font-bold text-mocha">Sample reviews for demo purposes</span>
  );
}
