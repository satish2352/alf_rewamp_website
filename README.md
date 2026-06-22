# ALF Engineering — Next.js 15 Website

A premium B2B manufacturing website for ALF Engineering Pvt Ltd, a leading Tier-1 OEM supplier of automotive chassis, hydroformed components, hot-stamped parts and suspension assemblies for India's mobility industry.

## Tech Stack

- **Next.js 15** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS 3.4** with custom ALF design tokens
- **Shadcn UI** primitives (Button, Card, Badge, Input, Textarea, Label, Select, Accordion, Sheet)
- **Framer Motion** for in-view reveals and the interactive India map
- **Lucide React** for iconography

## Pages

| Route | Page |
| --- | --- |
| `/` | Home |
| `/about` | About Us |
| `/manufacturing` | Manufacturing |
| `/hydroforming` | Hydroforming |
| `/hot-forming` | Hot Forming |
| `/product-design` | Product Design |
| `/products` | Products |
| `/contact-us` | Contact Us (with interactive India map of 15 plant locations) |

## Folder Structure

```
app/                  → App Router pages + globals.css + layout.tsx
components/
  layout/             → Header, MobileNav, Footer
  sections/           → Page-level building blocks (Hero, PlantsGrid, IndiaMap, etc.)
  common/             → Reveal, Counter, SectionHead, PlantCard
  icons/              → ALF logo lockup
  ui/                 → Shadcn primitives
lib/
  data/               → Plants, OEMs, awards, certifications, products, values
  site-config.ts      → Brand, nav, contact
  utils.ts            → cn() helper
hooks/                → Reserved
types/                → Shared TS types
public/               → Logo, favicon
_legacy/              → Earlier static HTML build (kept for content reference; gitignored)
```

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Run the dev server
npm run dev

# 3. Build for production
npm run build
npm start

# Type check
npm run type-check

# Lint
npm run lint
```

Open [http://localhost:3000](http://localhost:3000).

## Content Source

All textual content (company history, plant addresses, awards, certifications, vision/mission/values, hot-stamping equipment specs, hydroforming press capacity, product portfolio, RFQ & careers emails) is preserved verbatim from the official ALF Engineering website screenshots in `reference/`.

Visual direction (premium dark hero, red accent system, large typography, card-based layouts, certification rows, plant grids) was inspired by `design-reference/` mocks — no content was copied from those.

## Imagery

Hero and section imagery currently uses high-resolution Unsplash automotive/manufacturing photography (configured under `next.config.ts → images.remotePatterns`). To swap in branded photography:

1. Drop your assets in `public/images/`.
2. Replace the `image:` URLs in `lib/data/plants.ts`, `lib/data/products.ts`, and the page hero `image` props.
3. Optionally tighten `remotePatterns` once you no longer need Unsplash.

## Design Tokens

ALF brand tokens are declared in two places that stay in sync:

- **CSS variables** — `app/globals.css` (semantic Shadcn tokens in HSL)
- **Tailwind theme** — `tailwind.config.ts → theme.extend.colors.alf` (raw brand hex)

| Token | Value |
| --- | --- |
| `alf-red` | `#D71920` |
| `alf-red-dark` | `#B0141A` |
| `alf-ink` | `#0A0A0A` |
| `alf-surface` | `#F5F5F5` |
| `alf-border` | `#E5E7EB` |
| `alf-text` | `#111827` |

Typography uses Google Fonts: **Manrope** (headings) and **Inter** (body), loaded through `next/font/google` in `app/layout.tsx` for zero-CLS performance.

## Interactive India Map

`components/sections/india-map.tsx` renders a stylised SVG India outline with 15 absolutely positioned plant pins. Each pin uses Framer Motion for a staggered reveal, a CSS pulse for live-feel, and a hover tooltip. Plant coordinates live alongside each plant entry in `lib/data/plants.ts → mapPosition: { left, top }` (CSS % strings), so the map and the plant cards stay in lockstep.

## Browser Support

Latest two versions of Chrome, Firefox, Safari, Edge. Mobile-first layout via Tailwind container queries.

## License

© ALF Engineering Pvt Ltd. All rights reserved.
