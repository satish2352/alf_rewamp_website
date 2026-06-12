# ALF Engineering — Website Software Requirement Document (SRD) & UI/UX Specification

> **Project:** Modern, premium, conversion-focused corporate website for ALF Engineering Pvt. Ltd.
> **Reference (profile only, NOT design):** https://www.alfengineering.com/
> **Stack target:** React.js (Vite) + Tailwind CSS + Framer Motion + React Router
> **Prepared by:** Senior UI/UX Designer · Senior React Developer · Content Strategist · SEO Lead
> **Document status:** Ready for development hand-off
> **Theme:** Logo-derived **ALF Red** on industrial charcoal + steel neutrals

---

## 0. Business Context (grounding for all content)

ALF Engineering Pvt. Ltd. is a Tier-1 **automotive Original Equipment (OE) manufacturer** specialising in **chassis frames and automotive assemblies**, producing **1,400+ frames/day** across plants in India.

| Dimension | Detail |
|---|---|
| **Core specialisation** | Hydroforming of chassis & suspension components |
| **Child-part prep** | Press shop, CNC bending, hydroforming, laser cutting, hot stamping/forming |
| **Assembly** | Robotic assembly, manual assembly |
| **Surface treatment** | Cathodic Electrodeposition (CED), Automotive Clear Coat (ACC) |
| **Products** | Chassis frames, front/rear suspension assemblies, control arms & links, cradles, hydroformed components |
| **Vehicle segments** | Pickups, SUVs/MPVs, LCV, SCV, three-wheelers |
| **Key customers (OEMs)** | Mahindra & Mahindra, Tata Motors, Ashok Leyland, Isuzu, Leyland Nissan |
| **Plants** | Nashik (hydroforming + design centre), Talegaon, Khed City (Pune) |
| **Vision 2025** | Preferred supplier & solution provider of chassis systems & automotive assemblies with the largest market share in India |
| **Core values** | Respect · Sustainable development · Ethics · Teamwork · Integrity |
| **Recognition** | Multiple OEM supplier awards (quality, SCM, business alignment, technology) |

**Primary conversion goals:** OEM RFQ / quote requests, capability-deck downloads, supplier/vendor registration, careers applications, and credibility for international procurement teams.

---

## 1. Information Architecture

### 1.1 Sitemap

```
/                              Home
├── /about                     About Us
│   ├── /about/overview        Company Overview
│   ├── /about/leadership      Management & Leadership
│   └── /about/vision-values   Vision, Mission & Values
├── /capabilities              Services / Capabilities (hub)
│   ├── /capabilities/hydroforming
│   ├── /capabilities/press-shop
│   ├── /capabilities/cnc-bending
│   ├── /capabilities/laser-cutting
│   ├── /capabilities/hot-stamping
│   ├── /capabilities/robotic-assembly
│   ├── /capabilities/manual-assembly
│   └── /capabilities/surface-treatment   (CED + ACC)
├── /products                  Products (hub)
│   ├── /products/chassis-frames
│   ├── /products/suspension-assemblies
│   ├── /products/control-arms-links
│   └── /products/cradles
├── /industries                Industries We Serve
├── /projects                  Projects & Case Studies (hub)
│   └── /projects/:slug        Case study detail
├── /quality                   Quality Assurance & Certifications
├── /sustainability            Sustainability & ESG
├── /careers                   Careers
│   └── /careers/:jobId        Job detail + apply
├── /blog                      Insights / Blog (hub)
│   └── /blog/:slug            Article detail
├── /contact                   Contact Us
├── /request-quote             RFQ / Get a Quote (conversion landing)
├── /supplier-registration     Vendor / Supplier onboarding
└── Utility: /privacy /terms /sitemap.xml /404
```

### 1.2 Primary Navigation (Header)

Sticky header with a **mega menu** on Capabilities and Products.

| Menu item | Type | Children |
|---|---|---|
| **About** | Dropdown | Overview · Leadership · Vision & Values · Quality · Sustainability |
| **Capabilities** | Mega menu (2 cols + visual) | Hydroforming, Press Shop, CNC Bending, Laser Cutting, Hot Stamping, Robotic Assembly, Manual Assembly, Surface Treatment |
| **Products** | Mega menu | Chassis Frames, Suspension Assemblies, Control Arms & Links, Cradles |
| **Industries** | Link | — |
| **Projects** | Link | — |
| **Careers** | Link | — |
| **Insights** | Link | Blog |
| **Contact** | Link | — |
| **Request a Quote** | Primary button (always visible) | → /request-quote |

Utility row (top announcement bar): plant locations · ISO/IATF badges · phone · "Supplier Portal" link · language toggle (EN / optional).

### 1.3 Footer Structure

```
Column 1 — Company        Column 2 — Capabilities    Column 3 — Products        Column 4 — Connect
  Logo + tagline            Hydroforming               Chassis Frames             Address (Nashik HQ)
  Short profile             Press Shop                 Suspension Assemblies      Talegaon / Khed plants
  Social icons              CNC Bending                Control Arms & Links       Phone / Email
  ISO/IATF badges           Laser Cutting              Cradles                    Request a Quote (btn)
                            Surface Treatment          Industries                 Supplier Registration

Bottom bar: © ALF Engineering Pvt. Ltd. · Privacy · Terms · Sitemap · "Made for global OEM partners"
```

### 1.4 Internal Page Hierarchy (depth ≤ 3 from Home)

- Home → Capabilities hub → Capability detail (3 clicks max to any service)
- Home → Products hub → Product detail
- Home → Projects hub → Case study
- Every detail page ends with a contextual CTA band → /request-quote or /contact

---

## 2. Content (production-ready copy)

> Tone: confident, precise, engineering-credible, globally readable. Short sentences. Metric-led. Avoid hype adjectives; let numbers and process do the talking.

### 2.1 Home Page

**Hero — Headline / Tagline options**
- H1 (primary): **"Engineering the Frame Beneath India's Vehicles."**
- Sub-tagline: *"Tier-1 chassis systems and automotive assemblies — 1,400+ frames a day, built to OEM precision."*
- Supporting line: *"Hydroforming-led manufacturing, robotic assembly, and CED-grade surface protection for the world's leading vehicle makers."*
- Primary CTA: **Request a Quote** · Secondary CTA: **Download Capability Deck**

**Company Introduction**
> ALF Engineering is a Tier-1 original-equipment manufacturer of chassis frames and automotive assemblies. From our hydroforming and design centre in Nashik and plants at Talegaon and Khed City, we engineer load-bearing structures that carry pickups, SUVs, commercial vehicles and three-wheelers across India and beyond. Our integrated shop floor — press, CNC bending, laser cutting, hot forming, robotic welding and electro-deposition coating — delivers OEM-grade strength, repeatability and traceability at scale.

**Why Choose Us** (4–6 cards)
1. **Hydroforming Specialists** — Complex, lightweight, high-strength sections in a single forming step.
2. **Volume at OEM Quality** — 1,400+ frames/day with statistical process control and full traceability.
3. **In-House Design Centre** — Concept-to-validation engineering with simulation and DVP support.
4. **End-to-End Under One Roof** — Child-part prep → assembly → surface treatment, fully integrated.
5. **Proven OEM Trust** — Awarded supplier to Mahindra, Tata Motors, Ashok Leyland, Isuzu.
6. **Sustainable Manufacturing** — CED process control, material efficiency, responsible operations.

**Services Overview (Capabilities strip)** — 8 capability cards (see §2.3).

**Industries Served** — Passenger (SUV/MPV), Pickups, LCV, SCV, Three-wheelers, EV chassis-ready platforms.

**Process Section ("How We Build")** — 5-step horizontal timeline:
1. **Co-Engineer** — DFM, simulation, tooling design with the OEM.
2. **Form** — Hydroforming, press, CNC bend, laser cut, hot stamp.
3. **Assemble** — Robotic & manual welding, fixturing, gauging.
4. **Protect** — CED + ACC surface treatment for corrosion life.
5. **Validate & Deliver** — Dimensional/metallurgical QA, JIT logistics.

**Client Benefits** — Reduced part count & weight · Shorter NPI cycles · Single-source accountability · Guaranteed corrosion performance · Scalable line capacity.

**Statistics (counters)**
- 1,400+ frames/day
- 3 manufacturing plants
- 5+ marquee OEM customers
- 20+ years of OE manufacturing*
- Multiple OEM supplier awards
- IATF 16949 quality system*

*(\* placeholder figures — confirm with ALF before launch.)*

**Testimonials** — 3 OEM/partner quotes (placeholder, to be approved).

**Certifications** — IATF 16949, ISO 9001, ISO 14001, ISO 45001 badge row (confirm actual holdings).

**CTA band** — *"Have a chassis or assembly program? Let's engineer it together."* → Request a Quote.

**Contact section** — short form + HQ address + map anchor.

### 2.2 About Page

**Company Story**
> Founded to build the structural backbone of India's vehicles, ALF Engineering has grown into a Tier-1 chassis and assembly partner trusted by the country's largest OEMs. What began with frame fabrication is today an integrated manufacturing ecosystem spanning hydroforming, precision child-part preparation, robotic assembly and surface treatment — producing over 1,400 frames every day.

**Vision** — *"To be the preferred supplier and solution provider of chassis systems and automotive assemblies, with the largest market share in India."*

**Mission** — Deliver OEM-grade structural components through advanced forming technology, disciplined quality systems and sustainable operations — engineered with our customers, not just for them.

**Core Values** — Respect · Sustainable Development · Ethics · Teamwork · Integrity (icon grid, one line each).

**Management Overview** — Leadership grid (photo, name, role, one-line bio) — placeholders.

**Company Strengths** — Hydroforming expertise · Integrated value chain · In-house design centre · Multi-plant capacity · OEM-validated quality · Award-winning supply performance.

### 2.3 Capability / Service Pages (template + 8 instances)

Each capability page uses this structure: **Overview · Key Features · Benefits · Process · Technologies/Equipment · Industries Served · FAQs · CTA.**

**(a) Hydroforming** *(flagship)*
- **Overview:** High-pressure forming of tubular and sheet blanks into complex, hollow, high-strength geometries — ideal for lightweight chassis and suspension members with fewer joints.
- **Features:** Single-step complex sections · part-count reduction · uniform wall strength · tight dimensional control.
- **Benefits:** Lower weight, higher stiffness, fewer welds, improved fatigue life.
- **Process:** Blank prep → pre-bend → hydroform → trim/pierce → inspection.
- **Technologies:** High-tonnage hydroforming presses, FEA forming simulation, in-die sensing.
- **Industries:** SUV/MPV, pickups, LCV.
- **FAQs:** Max section sizes? Materials (HSS/AHSS)? Tooling lead time? Validation support?

**(b) Press Shop** — Blanking, stamping, deep-draw of frame brackets and reinforcements; progressive & transfer dies; high-volume repeatability.

**(c) CNC Bending** — Precision tube/pipe bending for chassis rails and links; multi-radius programs; springback-compensated accuracy.

**(d) Laser Cutting** — High-accuracy 2D/3D laser cutting of blanks and formed parts; minimal HAZ; rapid program change for mixed models.

**(e) Hot Stamping / Hot Forming** — Press-hardened components for ultra-high-strength, crash-relevant structures with controlled metallurgy.

**(f) Robotic Assembly** — Automated welding/fixturing cells for consistent joint quality, cycle time and traceability; weld monitoring.

**(g) Manual Assembly** — Skilled assembly with poka-yoke fixtures and torque/weld verification for lower-volume or complex variants.

**(h) Surface Treatment (CED + ACC)** — Cathodic Electrodeposition for uniform corrosion protection in recesses and cavities, plus Automotive Clear Coat for finish and durability; bath process control and salt-spray validation.

> Reuse the same `<CapabilityPage>` template; content driven by a `capabilities.js` data file.

### 2.4 Product Pages

For each: **What it is · Variants/segments · Engineering highlights · Materials & processes · Quality/validation · Related capabilities · CTA.**

- **Chassis Frames** — Ladder & hydroformed frames for pickups, SUVs, LCV/SCV; weight-optimised, crash-validated.
- **Suspension Assemblies** — Front & rear assemblies, fully fixtured and gauged.
- **Control Arms & Links** — Forged/formed arms and links with bushing/joint integration.
- **Cradles** — Engine/sub-frame cradles with dimensional and NVH control.

### 2.5 Projects / Case Studies

Template: **Challenge → Solution → Outcome → Technologies → (metrics).**

- **Sample A — Lightweight SUV frame via hydroforming**
  - *Challenge:* OEM needed −12% frame weight without losing torsional stiffness.
  - *Solution:* Re-engineered rails as hydroformed sections, cutting weld joints by 30%.
  - *Outcome:* Target weight met, stiffness retained, fewer fatigue hotspots.
  - *Technologies:* Hydroforming, FEA, robotic welding, CED.
- **Sample B — LCV frame line ramp to volume**
  - *Challenge:* Scale to high daily volume with stable quality.
  - *Solution:* Robotic assembly cells + SPC + JIT logistics.
  - *Outcome:* Sustained high-volume output with OEM quality acceptance.
- **Sample C — Corrosion-life improvement program**
  - *Challenge:* Extend corrosion warranty for commercial chassis.
  - *Solution:* Optimised CED bath/process + cavity coverage validation.
  - *Outcome:* Improved salt-spray performance vs. prior baseline.

*(All metrics are illustrative placeholders — replace with ALF-approved data.)*

### 2.6 Contact Page

- **Form fields:** Name*, Company*, Role, Work Email*, Phone, Country, Inquiry type (RFQ / Supplier / Career / General), Vehicle segment, Message*, Attachment (drawing/RFQ, optional), consent checkbox*.
- **Office details:** Nashik HQ + design centre, Talegaon plant, Khed City plant (address blocks).
- **Map:** Embedded map anchored to HQ; markers for all plants.
- **CTA content:** *"Engineering teams respond within 1 business day. For active programs, use Request a Quote for priority routing."* + WhatsApp button + direct procurement email.

---

## 3. UI/UX Design System

### 3.1 Color Palette (logo-derived — ALF Red on industrial neutrals)

| Token | Hex | Use |
|---|---|---|
| `--alf-red` (Primary) | `#D72A28` | Brand, primary CTAs, key accents, links on dark |
| `--alf-red-600` (hover) | `#B91F1D` | Button hover/active |
| `--alf-red-50` (tint) | `#FBEAE9` | Soft backgrounds, badges, hover fills |
| `--charcoal` (Secondary/dark) | `#15171C` | Footer, hero overlays, dark sections |
| `--steel-800` | `#272A31` | Cards on dark, nav scrolled state |
| `--steel-500` | `#5B616E` | Body text on light, muted labels |
| `--steel-200` | `#D6D9DF` | Borders, dividers |
| `--accent-amber` (Accent) | `#F5A300` | Sparing highlights, stats, "new" tags, safety cue |
| `--bg` (Background) | `#FFFFFF` | Default surface |
| `--bg-muted` | `#F5F6F8` | Section alternation, cards |
| `--text` | `#15171C` | Headings/body on light |
| `--text-invert` | `#F7F8FA` | Text on dark |
| `--success` | `#1F9D55` · `--error` `#D7382B` · `--warning` `#F5A300` | Form/system states |

Contrast: all text/background pairs meet **WCAG AA (≥4.5:1)**. ALF Red is reserved for emphasis and action — never for long body copy on white.

### 3.2 Typography

- **Display / Headings:** `Sora` or `Space Grotesk` (technical, geometric, premium). Fallback: `system-ui`.
- **Body / UI:** `Inter`. Fallback: `system-ui, sans-serif`.
- **Numeric/stats:** `Inter` tabular figures (`font-variant-numeric: tabular-nums`).

| Element | Size (desktop / mobile) | Weight | Line-height |
|---|---|---|---|
| H1 / Hero | 60 / 36 px | 700 | 1.05 |
| H2 | 40 / 28 px | 700 | 1.15 |
| H3 | 28 / 22 px | 600 | 1.2 |
| H4 | 22 / 18 px | 600 | 1.3 |
| Body L | 18 px | 400 | 1.6 |
| Body | 16 px | 400 | 1.6 |
| Small / caption | 14 px | 500 | 1.4 |
| Overline/label | 12 px, letter-spacing 0.08em, uppercase | 600 | 1.2 |

Weights used: 400, 500, 600, 700. Max line length for body ≈ 70ch.

### 3.3 Spacing, Grid & Radius

- **Spacing scale (4px base):** 4, 8, 12, 16, 24, 32, 48, 64, 96, 128.
- **Container max-width:** `1280px` (content), `1440px` (full-bleed sections). Gutter: 24px mobile / 32px desktop.
- **Grid:** 12-column, 24px gutters; cards snap to 3-up (desktop), 2-up (tablet), 1-up (mobile).
- **Section vertical padding:** 96px desktop / 56px mobile.
- **Radius:** sm 8px (inputs/buttons), md 12px (cards), lg 20px (feature panels), full (pills/badges).
- **Elevation:** subtle — `0 1px 2px rgba(0,0,0,.06)` resting; `0 8px 24px rgba(0,0,0,.10)` on hover. Industrial = restrained shadows + crisp 1px borders.

### 3.4 Components (visual specs)

- **Navbar:** transparent over hero → solid `--charcoal`/white on scroll (`backdrop-blur`); 72px tall; logo left, menu center, "Request a Quote" red button right; mobile = full-screen drawer.
- **Mega menu:** 2 columns of links + 1 promo tile (image + "Featured: Hydroforming"); opens on hover (desktop) / tap (mobile); 200ms fade+rise.
- **Buttons:** Primary (red fill, white text), Secondary (charcoal outline), Ghost (text + arrow), Icon button. Height 48px; radius 8px; hover = darken + 2px lift; focus = 2px amber ring.
- **Cards:** white surface, 1px `--steel-200` border, 12px radius, icon/number top-left, hover lifts + red top-border accent.
- **Service card:** icon, title, 1-line summary, "Explore →"; equal-height grid.
- **Project card:** 16:9 image, segment tag, title, outcome metric chip, hover zoom + overlay CTA.
- **Testimonial card:** quote, logo, name/role, optional rating; carousel on mobile.
- **Stats counter:** large tabular number (count-up on view) + label + thin red underline.
- **Forms:** floating labels, 48px inputs, inline validation, file-drop zone, clear error/success states, sticky submit on mobile.
- **Footer:** dark `--charcoal`, 4 columns + badge row + bottom legal bar.

### 3.5 Motion (Framer Motion)

- Section reveal: fade + 16px rise, `0.5s ease-out`, stagger 0.06s, trigger once on 20% in-view.
- Hover micro-interactions ≤ 200ms.
- Respect `prefers-reduced-motion` → disable transforms, keep opacity only.

---

## 4. Homepage Wireframe (section-by-section)

| # | Section | Layout | Content | CTA | UX notes |
|---|---|---|---|---|---|
| 1 | Announcement bar | Thin full-width, charcoal | Plants · ISO/IATF · phone · Supplier Portal | "Supplier Portal" | Dismissible; not sticky |
| 2 | Sticky navbar | Logo / menu / button | See §3.4 | Request a Quote | Transparent→solid on scroll |
| 3 | Hero | Full-bleed image/video left text, right visual | H1 + sub-tagline + 2 CTAs + trust logos strip | Request a Quote / Download Deck | Real shop-floor imagery; LCP-optimised |
| 4 | Company overview | 2-col (text + stat cluster) | §2.1 intro + 3 stat chips | "About ALF →" | Establish credibility fast |
| 5 | Key statistics | 4-up counters | 1,400/day, 3 plants, OEMs, awards | — | Count-up on scroll |
| 6 | Capabilities | 8 service cards (4×2) | §2.3 cards | each → capability page | Equal height; icon system |
| 7 | Industries | Horizontal tabs/cards | SUV, Pickup, LCV, SCV, 3W | "View industries →" | Imagery per segment |
| 8 | Why choose us | 3×2 feature grid | §2.1 differentiators | — | Icons + short copy |
| 9 | Process timeline | 5-step horizontal (vertical on mobile) | Co-Engineer→Validate | "How we work →" | Animated connector line |
| 10 | Featured projects | 3 project cards | §2.5 case studies | "View all projects →" | Outcome metric chips |
| 11 | Testimonials | Carousel | OEM quotes + logos | — | Auto-rotate, pausable |
| 12 | Certifications | Logo/badge row | ISO/IATF | "Quality & certs →" | Grayscale→color on hover |
| 13 | Insights/Blog | 3 article cards | Latest posts | "Read insights →" | Date + read time |
| 14 | Contact CTA band | Full-width red/charcoal | Headline + form/inline | Request a Quote / WhatsApp | High-contrast, can't miss |
| 15 | Footer | 4-col + legal | §1.3 | Quote + Supplier | Badges + social |

---

## 5. React.js Architecture

### 5.1 Folder Structure

```
src/
├── assets/                # images, svg icons, logo, fonts, lottie
│   ├── images/
│   ├── icons/
│   └── brand/
├── components/
│   ├── ui/                # Button, Card, Input, Badge, Container, Section
│   ├── layout/            # Header, Footer, Navbar, MegaMenu, AnnouncementBar, MobileDrawer
│   ├── home/              # HeroBanner, StatsCounter, ProcessTimeline, WhyChooseUs
│   ├── shared/            # ServiceCard, ProductCard, IndustryCard, ProjectCard,
│   │                      #   TestimonialCard, CTASection, SectionHeading, Breadcrumbs
│   └── forms/             # ContactForm, QuoteForm, SupplierForm, JobApplyForm
├── pages/                 # Home, About, Capabilities, CapabilityDetail, Products,
│   │                      #   ProductDetail, Industries, Projects, ProjectDetail,
│   │                      #   Quality, Sustainability, Careers, JobDetail, Blog,
│   │                      #   BlogPost, Contact, RequestQuote, SupplierRegistration, NotFound
├── layouts/               # RootLayout (Header+Outlet+Footer), BareLayout
├── hooks/                 # useScrollPosition, useInView, useMediaQuery, useForm,
│   │                      #   useCountUp, useSeo, useScrollLock
├── services/              # api.js (axios instance), contactService, quoteService,
│   │                      #   blogService, careersService
├── routes/                # router.jsx (createBrowserRouter), routePaths.js
├── context/               # ThemeContext, UIContext (menu/modal state)
├── data/                  # capabilities.js, products.js, industries.js, projects.js,
│   │                      #   testimonials.js, stats.js, nav.js, seo.js
├── utils/                 # cn.js, formatters, validators, constants, slugify
├── styles/                # globals.css, tailwind tokens, fonts.css
├── App.jsx
└── main.jsx
```

### 5.2 Routing (`routes/router.jsx`)

`createBrowserRouter` with `RootLayout` wrapping all marketing routes; lazy-load page modules via `React.lazy` + `Suspense`. Capability/Product/Project/Blog details use dynamic `:slug` params and read from `/data` (or API). Scroll-restoration + `<ScrollToTop />` on route change.

### 5.3 State

- **Local/component state** for forms, menus, carousels.
- **Context** only for UI globals (mobile menu open, active modal, theme).
- **React Hook Form** for all forms; **Axios** service layer for submissions.
- No heavy global store needed (Redux/Zustand optional only if a configurator/portal is added later).

---

## 6. Technology Stack

**Frontend:** React 18 + Vite · React Router v6 · Tailwind CSS · Framer Motion · React Hook Form + Zod (validation) · Axios · `react-helmet-async` (SEO) · `lucide-react` (icons) · `embla-carousel` (testimonials).

**Optional Backend:** Node.js + Express · MongoDB (Mongoose) for blog/careers/leads · Nodemailer/Resend for form mail · reCAPTCHA v3 for spam. Or go headless: **Strapi/Sanity** CMS + serverless functions (Vercel/Netlify) for forms.

**Tooling:** ESLint + Prettier · Husky pre-commit · Vitest + React Testing Library · Lighthouse CI · GitHub Actions.

---

## 7. SEO Strategy

### 7.1 Meta titles & descriptions (samples)

| Page | Title (≤60 chars) | Meta description (≤155) |
|---|---|---|
| Home | ALF Engineering — Automotive Chassis & Assembly OEM | Tier-1 manufacturer of chassis frames & assemblies. Hydroforming, robotic assembly & CED — 1,400+ frames/day for leading OEMs. |
| Hydroforming | Hydroforming Services — Lightweight Chassis | High-strength hydroformed chassis & suspension components. Fewer welds, less weight, OEM-grade quality from ALF Engineering. |
| Products | Chassis Frames & Suspension Assemblies | Engineered ladder & hydroformed frames, suspension assemblies, control arms & cradles for pickups, SUVs & commercial vehicles. |
| Quality | Quality & Certifications — IATF 16949 | ALF's quality systems, certifications & validation for OEM-grade automotive chassis manufacturing. |
| Contact | Contact ALF Engineering | Reach our engineering & procurement teams. Plants in Nashik, Talegaon & Khed City. Request a quote within 1 business day. |

### 7.2 Keywords

Primary: *automotive chassis manufacturer India, hydroforming chassis, Tier-1 chassis supplier, suspension assembly manufacturer, chassis frame OEM supplier.*
Secondary/long-tail: *hydroformed suspension components, CED coating automotive, robotic welding chassis, ladder frame manufacturer, control arm supplier India, SCV/LCV chassis manufacturer.*

### 7.3 Schema markup (JSON-LD)

`Organization` + `Corporation` (logo, sameAs, address, contactPoint) on all pages; `BreadcrumbList` on inner pages; `Service` on capability pages; `Product` on product pages; `Article` on blog posts; `JobPosting` on job details; `FAQPage` on capability FAQs; `LocalBusiness` per plant on Contact.

### 7.4 URL & technical SEO

- Clean, lowercase, hyphenated URLs (mirrors §1.1). No trailing IDs in public URLs.
- One H1 per page; semantic landmarks (`header/nav/main/footer`).
- `sitemap.xml` + `robots.txt`; canonical tags; OG + Twitter cards per page.
- **SSR/prerender recommendation:** for best SEO, render via **Next.js** or **Vite + prerender (vite-plugin-ssg / react-snap)** — flagged as an upgrade path since the brief specifies Vite SPA.
- Image `alt` text, descriptive file names, WebP/AVIF, lazy-loading.

### 7.5 Internal linking

Hub-and-spoke: Capabilities hub ↔ each capability; capabilities ↔ related products ↔ relevant projects ↔ industries. Every detail page links to ≥3 sibling pages + a conversion CTA. Blog posts link to capability/product pages with descriptive anchors.

---

## 8. Conversion Optimization

- **Request a Quote** persistent header button + contextual CTA bands on every page.
- **Lead forms:** short Contact form (Home + Contact) and detailed RFQ form (segment, volume, drawings upload) on `/request-quote`.
- **Supplier Registration** form to capture vendor pipeline.
- **WhatsApp integration:** floating WhatsApp button (mobile-priority) → procurement line, with pre-filled message.
- **Trust-building:** OEM customer logos, certifications row, awards, stats, case-study outcomes, leadership faces.
- **CTA placement rules:** above the fold, after capabilities, after projects, sticky mobile bar ("Quote · Call · WhatsApp").
- **Friction reduction:** progressive disclosure on RFQ (step 1 contact, step 2 specs), inline validation, success state with next steps + downloadable deck.
- **Microcopy:** "Response within 1 business day," "No obligation," "Your drawings stay confidential (NDA on request)."

---

## 9. Component Breakdown (props / state / reuse)

| Component | Key props | State | Reusability |
|---|---|---|---|
| `Header` | `transparent?` | scrolled, mobileOpen, activeMega | Site-wide; reads `nav.js` |
| `Footer` | `variant?` | newsletter status | Site-wide; data-driven columns |
| `HeroBanner` | `title, subtitle, media, primaryCta, secondaryCta, logos[]` | — | Home + reusable page heroes |
| `ServiceCard` | `icon, title, summary, href` | hover (CSS) | Capabilities grid, mega menu |
| `IndustryCard` | `image, name, blurb, href` | — | Industries + Home |
| `ProductCard` | `image, title, tag, href` | — | Products + Home |
| `ProjectCard` | `image, title, segment, metric, href` | hover | Projects + Home |
| `TestimonialCard` | `quote, author, role, logo, rating?` | — | Carousel item |
| `StatsCounter` | `value, suffix, label, duration` | count (animated), inView | Anywhere stats appear |
| `ContactForm` | `variant('contact'\|'quote'\|'supplier'), onSubmit` | RHF form state, submitting, status | All forms share base |
| `CTASection` | `heading, text, primaryCta, secondaryCta, tone('red'\|'dark')` | — | End of every page |
| `SectionHeading` | `overline, title, description, align` | — | Every section |
| `Container` / `Section` | `as, width, padding` | — | Layout primitives |
| `MegaMenu` | `items[], featured` | open | Header |

Each card/section is **data-driven** (props from `/data`), keyboard-accessible, and responsive by default.

---

## 10. Development Blueprint

### 10.1 Page-by-page implementation plan (phased)

**Phase 1 — Foundation:** Vite scaffold, Tailwind tokens (§3.1–3.3), fonts, `ui/` primitives, `RootLayout`, Header/Footer/MegaMenu, router, SEO hook. *Exit: navigable shell.*
**Phase 2 — Home:** all 15 sections (§4) wired to `/data`, animations, counters, carousel. *Exit: Home complete + responsive.*
**Phase 3 — Inner marketing pages:** About, Capabilities hub + 8 details (template), Products hub + details, Industries, Quality, Sustainability. *Exit: full IA browsable.*
**Phase 4 — Conversion & dynamic:** Contact, Request a Quote, Supplier Registration (RHF + service layer), Projects + case-study template, WhatsApp/sticky CTAs. *Exit: lead capture live.*
**Phase 5 — Content systems:** Blog hub + post (CMS/MDX), Careers + job detail + apply. *Exit: content-managed sections.*
**Phase 6 — Hardening:** SEO/schema, a11y audit, performance budget, analytics, QA, launch. *Exit: production.*

### 10.2 Component hierarchy (Home example)

```
RootLayout
 ├─ AnnouncementBar
 ├─ Header → Navbar → MegaMenu / MobileDrawer
 ├─ <main> (HomePage)
 │   ├─ HeroBanner (+ TrustLogos)
 │   ├─ Section: CompanyOverview (+ StatChips)
 │   ├─ Section: StatsCounter ×4
 │   ├─ Section: ServiceCard grid ×8
 │   ├─ Section: IndustryCard row
 │   ├─ Section: WhyChooseUs grid
 │   ├─ Section: ProcessTimeline
 │   ├─ Section: ProjectCard ×3
 │   ├─ Section: TestimonialCarousel
 │   ├─ Section: CertBadges
 │   ├─ Section: BlogCard ×3
 │   └─ CTASection
 └─ Footer
```

### 10.3 API requirements (if backend enabled)

| Endpoint | Method | Purpose |
|---|---|---|
| `/api/contact` | POST | Contact form → email + store |
| `/api/quote` | POST (multipart) | RFQ with file upload |
| `/api/supplier` | POST | Vendor registration |
| `/api/careers` | GET | Job listings |
| `/api/careers/apply` | POST (multipart) | Application + resume |
| `/api/blog` / `/api/blog/:slug` | GET | Articles |

All POSTs: server validation, reCAPTCHA, rate-limit, sanitised inputs, email + DB persistence, success/error JSON.

### 10.4 Responsive strategy

Mobile-first; breakpoints `sm 640 / md 768 / lg 1024 / xl 1280 / 2xl 1536`. Grids collapse 3→2→1; mega menu → accordion drawer; process timeline horizontal→vertical; sticky mobile action bar (Quote/Call/WhatsApp); touch targets ≥44px; fluid type via `clamp()`.

### 10.5 Accessibility (WCAG 2.1 AA)

Semantic landmarks, logical heading order, visible focus rings (amber), keyboard-navigable menus/carousel/forms, ARIA for drawer/accordion/dialog, labelled inputs + descriptive errors, alt text, AA contrast, `prefers-reduced-motion`, skip-to-content link.

### 10.6 Performance

Targets: **LCP < 2.5s, CLS < 0.1, INP < 200ms, Lighthouse ≥ 90.** Route-level code splitting, responsive WebP/AVIF + `srcset`, hero image preload, font `display:swap` + subset, lazy-load below-fold + carousels, defer non-critical JS, Framer Motion lazy on heavy sections, CDN + cache headers, bundle budget < 200KB initial JS.

### 10.7 Deployment

- **Hosting:** Vercel or Netlify (SPA or SSG). CDN + automatic HTTPS.
- **CI/CD:** GitHub Actions → lint, test, Lighthouse CI, build → preview deploy per PR → production on `main`.
- **Env:** `.env` for API base URL, reCAPTCHA keys, mail provider; never commit secrets.
- **Monitoring:** GA4 + Search Console + form-conversion events; optional Sentry for error tracking.
- **Domain/SEO go-live:** submit sitemap, set canonical, verify schema (Rich Results Test), 301 any legacy URLs.

---

## 11. Open Items to Confirm with ALF (before launch)

1. Exact certifications held (IATF 16949 / ISO 9001 / 14001 / 45001) and award details.
2. Real statistics (years in business, employees, plant capacities, customer count).
3. Approved customer logos & testimonials (permission).
4. Leadership names/photos/bios.
5. Final brand red hex from the official logo file (sampled here as `#D72A28` — confirm).
6. Multilingual scope and any export-market focus.
7. Real project case studies with cleared metrics.

---

*End of SRD — ready for React.js development hand-off. All quantitative claims marked as placeholders must be validated with ALF Engineering before publication.*
