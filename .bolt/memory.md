# Project memory

## Product intent & audience

- Repo: `Harish225-phr/chail-haven` (branch `main`), deployed to Vercel. Hotel website for "Sharma Hotel Chail" (Chail, Himachal Pradesh) — marketing/booking-oriented site for hotel guests.
- Pages: Home, About, Rooms, Dining, Facilities, Gallery, Chail (local attraction), Contact — each a separate route with substantial content, testimonials, and booking CTAs.
- Booking flow relies on `#booking` anchors/sections and WhatsApp/Call contact actions.

## Brand personality & voice

- Warm, hospitable, "premium hotel" feel; owner communicates in casual Hinglish but site copy is customer-facing hotel language.
- Gold + dark charcoal theme conveys luxury/traditional hospitality.

## Visual design & UX direction

- Gold + dark charcoal color theme, applied consistently across all pages.
- Welcome splash: hotel name + "Welcome" shown ~2-3s on first visit only (per-user, once — e.g., localStorage/sessionStorage flag), gold-themed.
- Real brand icons for WhatsApp and Call used everywhere: hero buttons, floating action buttons, mobile bottom bar, footer, navbar menu.
- Each page: large photo hero section, smooth animations, rich content sections.
- SEO-friendly UI: per-page titles, meta descriptions, canonical URLs, sitemap.xml with all 8 pages.
- Recharts present in the stack (legacy from earlier dashboard iteration); consider removal or Recharts v3 bump later.

## Decisions, constraints & rationale

- Framework: Vite + React (TanStack Start), deployed via Vercel.
- Vercel blocks `@tanstack/start-server-core` < 1.169.39 / `@tanstack/react-start` < 1.168.60 (XSS, CVE-2026-102989 / GHSA-qx66-fv34-fjm8). TanStack packages upgraded to fixed versions (start-server-core 1.169.46); build verified locally. Do not override via env flags — prefer upgrades.
- After a Vercel security block, build cache clears; fresh redeploy needed once changes are pushed to GitHub.
- Navbar buttons mapped to dedicated routes rather than single-page anchors, for SEO and content depth per page.
- Recharts 2.x is deprecated (npm warning); bump or drop later.

## Open questions & assumptions

- Booking appears contact-based (WhatsApp/call); no online payment/booking engine yet — confirm if needed.
- Splash "once only" implementation: confirm intended scope (per session vs. permanent per visitor).
- Whether the two companion TanStack packages should be exact-pinned or ranged to avoid drift.
- No authentication or secure-storage requirements identified so far.