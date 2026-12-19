# Coffee and Cakes: cafe demo website

A demo site for a fictional cafe in Davao City, built by Simmerly Web as a portfolio piece.

**Stack:** Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · react-icons

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Pages

| Route | What's on it |
| --- | --- |
| `/` | Hero with live "Open now" badge, signature items, story, reviews, amenities, reserve call-to-action |
| `/menu` | Coffee, non-coffee, cakes and meals with ₱ prices, sticky category links, foodpanda and GrabFood buttons |
| `/gallery` | Uneven photo grid of the cafe |
| `/reviews` | Rating summary, review cards, "Leave a review" button |
| `/visit` | Address, landmark, directions, map, opening hours, Wi-Fi, outlets and parking |
| `/reserve` | Reservation form: occasion, date, time, guest counter, optional whole-cake pre-order |

Every page has the floating **Message us** button for Messenger.

## Customize it

1. **Content:** edit `src/config/site.ts`. Name, contact details, opening hours, amenities, the whole menu, reviews and reservation types all live there.
2. **Opening hours:** the `hours` list drives the live "Open now / Closed" badge (Philippine time). `hoursSummary` is what visitors read.
3. **Colors:** edit the `@theme` block at the top of `src/app/globals.css`.
4. **Photos:** loaded from Unsplash (URLs in `src/config/site.ts`, credits in `src/config/photos.ts` and the footer). See `public/images/README.txt` to swap in a client's own photos.
5. **Demo labels:** set `isDemo: false` in `site.ts` to hide the demo ribbon and "Sample reviews" badge. Real client sites use only genuine reviews.

## Reservation form

By default the form runs in **demo mode** (shows a success message, sends nothing). To make it send emails, create a free form at formspree.io, copy `.env.example` to `.env.local` and paste the endpoint into `NEXT_PUBLIC_FORM_ENDPOINT`. Add the same variable in your host's settings when you deploy.

## Deploy

Push to GitHub, then import the repo on Vercel (demo) or Cloudflare Pages (real client).
