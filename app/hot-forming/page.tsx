import type { Metadata } from "next";
import Image from "next/image";
import { PageHeader } from "@/components/sections/page-header";
import { SplitSection } from "@/components/sections/split-section";
import { ProcessFlow } from "@/components/sections/process-flow";
import { CtaStrip } from "@/components/sections/cta-strip";
import { SectionHead } from "@/components/common/section-head";
import { Reveal } from "@/components/common/reveal";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Hexagon } from "lucide-react";
import { hotStampedComponents } from "@/lib/data/products";

export const metadata: Metadata = {
  title: "Hot Forming — Khed City PHS Plant | AP&T · Benteler · ISGEC",
  description:
    "ALF Engineering's PHS Hot Stamping plant at Khed City near Pune. Equipment from AP&T Sweden, Benteler Maschinenbau & ISGEC. 1200T press, 20m furnace, Trumpf TrueLaser Cell 5030. CQI-9 certified.",
};

const equipment = [
  {
    partner: "ISGEC + AP&T",
    title: "Press",
    points: [
      "1200T capacity",
      "3m × 2.5m Bed",
      "High Speed 5 Cylinder Slide",
      "Auto Die clamping",
    ],
  },
  {
    partner: "BENTELER Maschinenbau",
    title: "Furnace",
    points: [
      "20m Long · 1200 kW",
      "3T/Hr Processing capability",
      "Dew Point Control",
      "Inline Roller Replacement",
      "Zone-wise Temperature Gradient",
    ],
  },
  {
    partner: "AP&T Sweden",
    title: "Automation",
    points: [
      "Speed Feeders for full automation",
      "Part Marking System for traceability",
      "Double blank protection",
    ],
  },
  {
    partner: "TRUMPF",
    title: "3D Laser",
    points: [
      "TrueLaser Cell 5030",
      "Hot Forming Edition",
      "Turntable for high throughput",
      "Crash-worthy precision cuts",
    ],
  },
];

export default function HotFormingPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Home", href: "/" }, { label: "Hot Forming" }]}
        title={
          <>
            Hot Forming
            <br />
            <span className="alf-accent-gradient">Technology</span>
          </>
        }
        lead="ALF has world-class Hot Forming capabilities with state-of-the-art equipment from global leaders AP&T, Benteler and ISGEC — to manufacture high strength, safety-critical automotive components."
        image="/images/alf/wpf5a889c1.jpg"
      />

      {/* Khed City overview */}
      <SplitSection
        eyebrow="Khed City Plant"
        title="India's PHS Production Powerhouse"
        body={
          <>
            <p>
              The Hot Stamping Plant is located in the DTA part of{" "}
              <strong>Khedcity, 30 Kms from Bhosari, near Pune</strong>. The
              plant features best-in-class technology, equipment and facilities
              — combining the world&apos;s leading suppliers in PHS technology
              under one roof.
            </p>
            <div className="flex flex-wrap gap-2">
              {["AP&T", "Benteler", "ISGEC", "Trumpf", "CQI-9 Certified"].map(
                (c) => (
                  <span
                    key={c}
                    className="rounded-full border border-alf-border bg-white px-4 py-2 font-heading text-[14px] font-semibold text-alf-text"
                  >
                    {c}
                  </span>
                )
              )}
            </div>
          </>
        }
        image="/images/alf/wp91611f77_05.jpg"
        imageAlt="Khed City PHS facility"
      />

      {/* ALF & AP&T partnership */}
      <section className="bg-alf-ink py-16 text-white md:py-20">
        <div className="container">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
            <Reveal>
              <div className="eyebrow">ALF &amp; AP&amp;T</div>
              <h2 className="mt-4 text-white">
                A Strategic, Long-Term, Exclusive Partnership
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-white/80">
                Have a strategic, long term, exclusive arrangement for transfer
                of technology for Hot forming. Together we aim to give the
                industry in India the most competitive and robust solutions in
                PHS technology.
              </p>
              <div className="mt-6 rounded-xl border border-white/10 bg-[#141414] p-6">
                <span className="pill mb-3">CQI-9 Quality System</span>
                <h4 className="text-white">
                  The PHS Line is Fully Compliant with CQI-9
                </h4>
                <p className="mt-2 text-white/70">
                  CQI-9 certified for heat treating system assessment, ensuring
                  consistent and reliable process quality.
                </p>
              </div>
              <div className="mt-4 rounded-xl border border-white/10 bg-[#141414] p-6">
                <span className="mb-3 inline-block rounded-full bg-[#FFD700]/20 px-3 py-1 font-heading text-[11px] font-bold uppercase tracking-[0.14em] text-[#FFD700]">
                  First Award · M&amp;M
                </span>
                <h4 className="text-white">
                  Validation Excellence for Safety Parts
                </h4>
                <p className="mt-2 text-white/70">
                  <strong>Kick Off to T0 Sample</strong> with (85% – 98% PIST)
                  shipped to India in <strong>3.5 Months</strong>.
                </p>
              </div>
            </Reveal>
            <Reveal>
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                <Image
                  src="/images/alf/wp1a2f9e51_05.jpg"
                  alt="ALF AP&T partnership"
                  fill
                  quality={90}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Equipment breakdown */}
      <section className="py-16 md:py-20">
        <div className="container">
          <SectionHead
            eyebrow="Best-In-Class Equipment"
            title="Technology / Equipment / Facilities"
          />
          <Reveal>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {equipment.map((e) => (
                <Card key={e.title} className="p-7">
                  <Badge className="mb-4">{e.partner}</Badge>
                  <h3 className="text-xl">{e.title}</h3>
                  <ul className="mt-4 space-y-2.5">
                    {e.points.map((p) => (
                      <li
                        key={p}
                        className="flex gap-3 text-[15px] text-alf-text"
                      >
                        <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-alf-red" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Tooling */}
      <SplitSection
        eyebrow="Tooling"
        title="13 Years of Hot Forming Die Expertise"
        body={
          <>
            <p>
              ALF has a special relationship with the most experienced Hot
              forming tool Maker in China — a global supplier of PHS tools,
              manufacturing hot forming dies for the last 13 Years.
            </p>
            <ul className="space-y-2.5">
              {[
                <>Makes &gt; <strong>80 PHS tools per year</strong></>,
                "Manufactures hot forming dies for the last 13 Years",
                "Global supplier of PHS tools",
                "Plus conventional tools alongside PHS",
              ].map((p, i) => (
                <li key={i} className="flex gap-3 text-[16px] text-alf-text">
                  <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-alf-red" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </>
        }
        image="/images/alf/wpf6ec91fd_05.jpg"
        imageAlt="PHS Tooling"
        bg="gray"
        reverse
      />

      {/* Process flow */}
      <section className="py-16 md:py-20">
        <div className="container">
          <SectionHead
            eyebrow="Hot Forming Process"
            title="From Blank to Crash-Worthy Component"
          />
          <ProcessFlow
            steps={[
              { num: "01", title: "Blanking", desc: "Raw blank preparation" },
              { num: "02", title: "Heating", desc: "850°C – 950°C" },
              { num: "03", title: "Transfer", desc: "< 10 sec" },
              { num: "04", title: "Forming", desc: "1200T press" },
              { num: "05", title: "Trim & Inspect", desc: "Quench, water cool, laser trim" },
            ]}
          />
        </div>
      </section>

      {/* Key Features & Materials */}
      <section className="bg-alf-ink py-16 text-white md:py-20">
        <div className="container">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-12">
            <Reveal>
              <div className="eyebrow">Key Features</div>
              <h2 className="mt-4 text-white">
                Engineered for Safety. Built For Crash.
              </h2>
              <ul className="mt-6 space-y-2.5">
                {[
                  "Excellent dimensional accuracy",
                  "Superior mechanical properties",
                  "High strength to weight ratio",
                  "Improved crash performance",
                  "Consistent quality & repeatability",
                ].map((p) => (
                  <li
                    key={p}
                    className="flex gap-3 text-[16px] text-white/85"
                  >
                    <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-alf-red" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal>
              <div className="eyebrow">Materials</div>
              <h2 className="mt-4 text-white">
                Press Hardenable Steels (PHS) Portfolio
              </h2>
              <ul className="mt-6 space-y-2.5">
                {[
                  "Boron Steel (22MnB5)",
                  "High Strength Low Alloy (HSLA)",
                  "Advanced High Strength Steel (AHSS)",
                  "Press Hardenable Steels (PHS)",
                ].map((p) => (
                  <li
                    key={p}
                    className="flex gap-3 text-[16px] text-white/85"
                  >
                    <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-alf-red" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Hot formed components */}
      <section className="py-16 md:py-20">
        <div className="container">
          <SectionHead
            eyebrow="Hot Formed Components"
            title="Hot Stamping for Crash-Worthy Vehicles"
          />
          <Reveal>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
              {hotStampedComponents.map((c) => (
                <Card key={c} className="p-6 text-center">
                  <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-xl bg-alf-red/10 text-alf-red">
                    <Hexagon className="h-6 w-6" />
                  </div>
                  <h4 className="mt-4 text-base">{c}</h4>
                </Card>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Applications */}
      <section className="bg-alf-surface py-16 md:py-20">
        <div className="container">
          <SectionHead
            eyebrow="Applications"
            title="Built For Every Indian Vehicle Segment"
          />
          <Reveal>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {[
                ["PV", "Passenger"],
                ["SUV", "SUV & MPV"],
                ["CV", "Commercial"],
                ["LCV", "Light Commercial"],
                ["TR", "Tractors"],
                ["3W", "3-Wheelers"],
              ].map(([num, label]) => (
                <div
                  key={num}
                  className="rounded-xl border border-alf-border bg-white p-6 text-center transition-all hover:-translate-y-0.5 hover:border-alf-red hover:shadow-soft"
                >
                  <div className="font-heading text-3xl font-extrabold tracking-tight text-alf-red">
                    {num}
                  </div>
                  <div className="mt-2 font-heading text-[13px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                    {label}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <CtaStrip
        eyebrow="Khed City PHS Plant"
        title="India's Most Advanced Hot Stamping Facility"
        description="1200T Press · 20m Furnace · CQI-9 Certified · World-class equipment from AP&T, Benteler & ISGEC."
        cta={{ label: "Talk to Experts", href: "/contact-us" }}
      />
    </>
  );
}
