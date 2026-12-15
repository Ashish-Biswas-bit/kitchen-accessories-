# KitchenBD — Premium Kitchen Accessories Storefront

A high-converting, SEO-friendly e-commerce storefront for Bangladesh, built with **Next.js 14 (App Router) + TypeScript + Tailwind CSS**. The UI replicates the "KitchenBD" reference design pixel-perfectly: deep emerald `#112A24`, warm cream `#F4F2EA`, pill buttons with the circular right-up arrow, and real kitchen photography from Unsplash.

## Run locally

```bash
npm install          # installs dependencies
npm run dev          # http://localhost:3000  → home page
npm run build        # production build
npm run start        # serve production build
```

> The sandbox for this build has no npm registry access, so dependencies were **not** installed here — run `npm install` on your machine first (a public network is required). The code is complete and ready to build.

## Environment variables (`.env.local`)

Copy `.env.example` to `.env.local` and fill in:

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_META_PIXEL_ID` | Meta Pixel ID used by the browser pixel |
| `META_ACCESS_TOKEN` | Server-side CAPI access token (keep secret — never expose to the client) |
| `NEXT_PUBLIC_META_APP_ID` | Meta App ID for pixel init |
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL (default `https://kitchenbd.com.bd`) |

## What was built

### Design system
- Colours: primary emerald `#112A24`, cream `#F4F2EA`, card surface `#F7F7F7`, headings `#111827`, secondary `#6B7280`, discount badge amber `#D97706` / orange `#EA580C`.
- Typography: Plus Jakarta Sans / Inter, bold tight-tracked headlines, pill buttons (`rounded-full`) with a circular `↗` icon disc.
- Defined in `tailwind.config.ts` and `src/app/globals.css`.

### Home page — `src/app/page.tsx` (all 11 sections)
1. Two-tier header: hamburger left, centered **KitchenBD** geometric logo, `About`/`FAQ` + bag icon right; second row with `Categories ▾` / `New Product ▾` selects, rounded search pill, and quick-filter pills (`Cookware`, `Storage`, `Appliances`, `Utensils`).
2. Full-width rounded hero: **"Smart Kitchen Delicious Results."**, subtext, white `Shop Now` pill with dark `↗` circle, bottom-left frosted glass trust card (avatars + "12K+ Satisfied Customers"), bottom-right circular `← →` slider controls.
3. Categories carousel — `Frying Pans`, `Mixing Bowls`, `Spice Jars`, `Serving Trays` cards with white pill labels.
4. Featured "New Arrivals" carousel: interactive pills (`All` active in `#112A24`, `Cookware`, `Tools & Utensils`, `Storage`), product cards with `NEW` badge, `-10% OFF` / `-50% OFF` orange badges, wishlist heart, dark `Order Now` button, BDT prices (e.g. ৳1,250, strikethrough ৳1,650).
5. Brand story banner with bottom-left dark-emerald glass overlay quoting the mission and an `Explore More ↗` pill.
6. Main catalog grid (4×3 on desktop, 2 columns mobile) with filter pills (`All`, `Stainless Steel`, `Wooden Products`, `Plastic Items`, `View All Product`) and `Order Now` links.
7. Trust strip on `#F4F2EA`: Fast Delivery (Nationwide COD), 7-Day Replacement, Secure Payments (bKash / Nagad / Card / COD), 24/7 Support.
8. Gallery carousel with staggered-height kitchen photos.
9. Testimonials on cream — white quote cards with bold quote icon, review text, name/role (e.g. *Anika S. — Home Chef*).
10. Bottom promo banner: centered white card *"Get 45% off on Everything"* with dark-emerald `Shop Now ↗` pill.
11. Footer in `#112A24`: Contact / Quick Links / Services / Community / Support columns, large centered **KitchenBD** logo, Instagram / YouTube / Facebook / TikTok links.

### Product page — `/product/[slug]`
- `#112A24` + `#F4F2EA` aesthetic, multi-image gallery with thumbnails, rating, bulleted specs, quantity stepper.
- Prominent **"Order Now (অর্ডার করুন)"** button plus a **mobile sticky bottom order bar** with live total.
- One-page order form (`#order-form`): Full Name, 11-digit mobile (validated `^01[3-9]\d{8}$`), full address, delivery zone (Inside Dhaka ৳60 / Outside Dhaka ৳120 with live total), payment method (COD or Online — bKash/Nagad/Card).
- JSON-LD `Product` schema with offers and aggregate rating.

### API & tracking
- `POST /api/order` — validates the order (required fields, 11-digit BD phone, delivery zone, payment method, quantity 1–10), logs it, returns `orderId` + echoed `eventId`. Swap the `console.log` for a database/courier dispatch in production.
- `POST /api/capi` — forwards events to Meta's Conversions API.
- Hybrid tracking: a unique `event_id` is generated per purchase, `fbq('track','Purchase',…, { eventID })` fires client-side and the **same** `eventId` is sent in the `/api/order` payload so Meta can **deduplicate** browser + server events. `event_id` is included in the `Purchase` payload itself for correct parameter placement.

## Project structure

```
src/
  app/
    layout.tsx            # SEO metadata (OpenGraph, canonical base), fonts
    page.tsx              # home page (11 sections)
    globals.css           # design tokens / component classes
    product/[slug]/page.tsx
    api/order/route.ts
    api/capi/route.ts
  lib/
    data.ts               # products, categories, testimonials, gallery, colors
    types.ts
    cart.ts               # cart context
```

## Images
All photography uses the specified Unsplash URLs (hero, brand story, promo banner, categories, products) with `images.unsplash.com` whitelisted in `next.config.mjs` remote patterns.

## SEO
- `generateMetadata` per product page (title, description, OpenGraph, `bn_BD` locale).
- JSON-LD `Product` schema with `priceCurrency: BDT`, availability and aggregate rating.
- Semantic HTML5 structure in the markup.
