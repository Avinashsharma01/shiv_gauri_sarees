# Shiv Gauri Sarees — Digital Wholesale Showroom Concept

An independent, mobile-first wholesale saree showroom concept designed and built by **ApnaFoundry** to illustrate how **Shiv Gauri Sarees** (Surat, Gujarat) can simplify product discovery and structured WhatsApp ordering for retail shop owners, boutiques, and resellers.

> **Disclaimer:** Independent website concept by ApnaFoundry. All sample catalogue designs (`SGS-1001` – `SGS-1024`) are illustrative demonstration items. The site runs in **Demo Mode** by default (`NEXT_PUBLIC_DEMO_MODE=true`) and never sends real enquiries automatically.

---

## Key Features

- **Editorial Showroom Experience:** Luxury Indian heritage aesthetic tailored around Royal Burgundy (`#650F29`), Deep Wine (`#380816`), Antique Gold (`#B78A46`), Premium Ivory (`#FFF9F0`), Warm Beige (`#F3E8D7`), and Charcoal (`#241E1B`).
- **Bilingual Support (English / हिन्दी):** Live switch across navigation, headings, product specifications, filters, and enquiry forms persisted in `localStorage`.
- **24-Design Illustrative Wholesale Catalogue:** Search by design code or saree name, filter by collection category, fabric, occasion, colour family, or new arrivals, sort by newest/featured/code, and inspect recently viewed items.
- **Dynamic Product Pages (`/product/[id]`):** Interactive image gallery with zoom and fullscreen preview, copyable design code, sample colour swatches, piece quantity selector, live single-design WhatsApp message preview, share action, and sticky mobile bar.
- **Wholesale Enquiry Bag & WhatsApp Brief Builder (`/enquiry` & Drawer):** Multi-design enquiry bag persisted in `localStorage` with shop name & city capture, live WhatsApp chat-style preview, one-click Copy Message, and Demo Mode protection.
- **Verified YouTube Channel Integration:** Lightweight click-to-play showcase embeds linking verified uploads from `@SURATSHIVGAURISAREE` to related catalogue edits.
- **Mobile-First Navigation:** Mobile drawer, 2-column catalogue grid, swipeable product gallery, bottom navigation bar, and non-overlapping floating WhatsApp enquiry trigger.

---

## Getting Started

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Configure environment (optional)**

   Copy `.env.example` to `.env.local`:

   ```bash
   cp .env.example .env.local
   ```

   Keep `NEXT_PUBLIC_DEMO_MODE=true` for demo previews. When authorized by the business owner, set `NEXT_PUBLIC_DEMO_MODE=false` and configure `NEXT_PUBLIC_WHATSAPP_NUMBER`.

3. **Run development server**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000).

4. **Production build & lint**

   ```bash
   npm run lint
   npm run build
   ```

---

## Project Structure

- `app/` — Next.js App Router pages (`/`, `/collections`, `/product/[id]`, `/wishlist`, `/enquiry`), `icon.tsx`, `opengraph-image.tsx`, `robots.ts`
- `components/` — Reusable storefront, catalogue, gallery, modal, drawer, and WhatsApp preview components
- `data/` — Typed local sample saree catalogue (`products.ts`), fabric profiles (`fabrics.ts`), and verified YouTube channel videos (`videos.ts`)
- `lib/` — Centralised configuration (`site-config.ts`), bilingual UI dictionary (`i18n.ts`), and persistent client store (`store.tsx`)
- `types/` — Shared TypeScript domain definitions
