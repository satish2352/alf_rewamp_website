"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  CircleDot,
  Flame,
  Paintbrush,
  PenTool,
  type LucideIcon,
} from "lucide-react";
import { Counter } from "@/components/common/counter";
import { RevealWords } from "@/components/common/reveal-words";
import { cn } from "@/lib/utils";

type Kpi = { value?: number; suffix?: string; text?: string; label: string };

type Chapter = {
  id: string;
  label: string;
  icon: LucideIcon;
  title: string;
  description: string;
  chips: string[];
  kpis: Kpi[];
  badge: string;
  image: string;
  imageAlt: string;
  href: string;
};

// Content preserved from ALF's published About and Manufacturing copy
const chapters: Chapter[] = [
  {
    id: "hydroforming",
    label: "Hydroforming",
    icon: CircleDot,
    title: "Largest indigenous developer of hydroformed components",
    description:
      "ALF is the leading supplier for design and development of hydroformed components for the automotive industry, with a dedicated design centre supporting customers from concept to production.",
    chips: ["Design Centre", "Concept to Production", "Chassis & Suspension"],
    kpis: [
      { value: 7, label: "Hydroforming Presses" },
      { value: 5000, suffix: "T", label: "Maximum Capacity" },
      { value: 150, suffix: "+", label: "Chassis Variants" },
    ],
    badge: "1000T – 5000T",
    image: "/images/alf/wpcbf34fe7_05.jpg",
    imageAlt: "Hydroforming press line",
    href: "/hydroforming",
  },
  {
    id: "hot-stamping",
    label: "Hot Stamping",
    icon: Flame,
    title: "State-of-the-art PHS facility at Khed City",
    description:
      "ALF's latest venture is the manufacture of Hotstamped parts, for which a state of the art facility has been set up in Khed City near Pune — with equipment from the world's leading companies in the PHS space.",
    chips: ["AP&T", "Benteler", "ISGEC", "CQI-9"],
    kpis: [
      { text: "PHS", label: "Press-Hardened Steel" },
      { value: 3, label: "Global Equipment Partners" },
      { text: "CQI-9", label: "Process Compliance" },
    ],
    badge: "Khed City, near Pune",
    image: "/images/alf/wp91611f77_05.jpg",
    imageAlt: "Khed City hot stamping facility",
    href: "/hot-forming",
  },
  {
    id: "engineering",
    label: "Product Engineering",
    icon: PenTool,
    title: "Full Service Supplier capability",
    description:
      "ALF has set up a Product Engineering Division with full FSS capabilities to support customers in chassis engineering — from part design through assembly to integration for all chassis parts and assemblies.",
    chips: ["Part Design", "Assembly", "Integration", "FSS"],
    kpis: [
      { text: "FSS", label: "Full Service Supplier" },
      { text: "In-house", label: "Engineering Division" },
      { value: 40, suffix: "+", label: "Years of Know-How" },
    ],
    badge: "Design → Assembly → Integration",
    image: "/images/alf/wp16a352f9.png",
    imageAlt: "Product engineering workstation",
    href: "/product-design",
  },
  {
    id: "certifications",
    label: "Certifications",
    icon: BadgeCheck,
    title: "Certifications across the network",
    description:
      "Every ALF plant carries certification in IATF 16949, ISO 14001 and ISO 45001 — quality, environmental and occupational health systems held to the same standard across all facilities.",
    chips: ["IATF 16949", "ISO 14001", "ISO 45001"],
    kpis: [
      { value: 14, label: "Plants Certified" },
      { value: 3, label: "Standards Held" },
      { text: "100%", label: "Network Coverage" },
    ],
    badge: "All plants certified",
    image: "/images/alf/wp89d4b1f5_05.jpg",
    imageAlt: "Chassis assembly line",
    href: "/manufacturing",
  },
  {
    id: "coating",
    label: "Surface Coating",
    icon: Paintbrush,
    title: "CED and Autophoretic paint shops",
    description:
      "Paint shops for chassis at Nasik, Chakan, Sricity and Hosur — offering the latest in cost-effective painting technology, from autophoretic coating through to CED.",
    chips: ["Nasik", "Chakan", "Sricity", "Hosur"],
    kpis: [
      { value: 4, label: "Paint Shop Locations" },
      { value: 2, label: "Coating Technologies" },
      { text: "Green", label: "Autophoretic Process" },
    ],
    badge: "CED + Autophoretic",
    image: "/images/alf/wpf6ec91fd_05.jpg",
    imageAlt: "Surface coating line",
    href: "/manufacturing",
  },
];

export function GrowthStory() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const current = chapters[active];
  const Icon = current.icon;

  return (
    <section className="relative isolate overflow-hidden bg-[#FAFAFA] py-16 md:py-20">
      {/* ── Engineering field ────────────────────────────── */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-20 bg-[linear-gradient(rgba(17,17,17,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(17,17,17,0.035)_1px,transparent_1px)] bg-[length:64px_64px] [mask-image:radial-gradient(80%_60%_at_50%_25%,black,transparent)]"
      />
      <motion.span
        key={`glow-${current.id}`}
        aria-hidden
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.1, ease: "easeOut" }}
        className="animate-alf-drift pointer-events-none absolute -left-40 top-1/4 -z-20 h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,rgba(227,30,36,0.11)_0%,transparent_68%)] blur-3xl"
      />
      <span
        aria-hidden
        className="animate-alf-float pointer-events-none absolute -right-36 bottom-0 -z-20 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle,rgba(227,30,36,0.08)_0%,transparent_66%)] blur-3xl"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute -right-24 top-10 -z-20 hidden h-[22rem] w-[22rem] rounded-full border border-[#111111]/[0.05] lg:block"
      />
      <span
        aria-hidden
        className="alf-noise pointer-events-none absolute inset-0 -z-20 opacity-[0.05]"
      />

      <div className="container relative">
        {/* ── Header ─────────────────────────────────────── */}
        <div className="mx-auto max-w-[880px] text-center">
          <motion.span
            initial={reduce ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="inline-flex items-center gap-2.5 rounded-full border border-[#E31E24]/25 bg-[#E31E24]/[0.07] px-4 py-2 font-heading text-[12px] font-bold uppercase tracking-[0.24em] text-[#E31E24]"
          >
            <span
              aria-hidden
              className="h-1.5 w-1.5 rounded-full bg-[#E31E24]"
            />
            Our Story · Our Growth
          </motion.span>

          <h2 className="mt-6 text-[clamp(1.9rem,4.2vw,3.25rem)] font-extrabold leading-[1.1] tracking-[-0.04em] text-[#111111]">
            <RevealWords
              segments={[
                {
                  text: "From a Single Mumbai Workshop to",
                  className: "text-[#111111]",
                },
                {
                  text: "14 Plants Pan-India",
                  className:
                    "bg-[linear-gradient(100deg,#FF5965_0%,#E31E24_45%,#B11217_100%)] bg-clip-text text-transparent",
                },
              ]}
              stagger={0.045}
            />
          </h2>
        </div>

        {/* ── Chapter tabs ───────────────────────────────── */}
        <div className="mt-10 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div className="flex min-w-[760px] items-stretch justify-between gap-2 border-b border-[#111111]/10">
            {chapters.map((chapter, i) => {
              const TabIcon = chapter.icon;
              const isActive = i === active;

              return (
                <button
                  key={chapter.id}
                  type="button"
                  aria-pressed={isActive}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  className="group relative flex flex-1 items-center justify-center gap-2.5 px-3 pb-4 pt-2 transition-colors duration-300"
                >
                  <span
                    aria-hidden
                    className={cn(
                      "grid h-8 w-8 shrink-0 place-items-center rounded-full transition-all duration-500 ease-out",
                      isActive
                        ? "bg-[linear-gradient(140deg,#E31E24_0%,#B11217_100%)] text-white shadow-[0_10px_20px_-10px_rgba(227,30,36,0.95)]"
                        : "bg-[#111111]/[0.05] text-[#666666] group-hover:text-[#E31E24]",
                    )}
                  >
                    <TabIcon className="h-4 w-4" strokeWidth={2} />
                  </span>
                  <span
                    className={cn(
                      "whitespace-nowrap font-heading text-[13px] font-bold transition-colors duration-300",
                      isActive
                        ? "text-[#111111]"
                        : "text-[#666666] group-hover:text-[#111111]",
                    )}
                  >
                    {chapter.label}
                  </span>

                  {isActive && (
                    <motion.span
                      aria-hidden
                      layoutId="growth-tab-underline"
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-x-2 -bottom-px h-[3px] rounded-full bg-[linear-gradient(90deg,#FF5965_0%,#E31E24_60%,#B11217_100%)] shadow-[0_0_14px_rgba(227,30,36,0.8)]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* ── Dynamic preview ────────────────────────────── */}
        <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-center lg:gap-12">
          {/* Visual */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`${current.id}-image`}
              initial={
                reduce
                  ? false
                  : { opacity: 0, scale: 1.05, filter: "blur(8px)" }
              }
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              exit={reduce ? undefined : { opacity: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="group relative aspect-[16/11] overflow-hidden rounded-[26px] shadow-[0_38px_70px_-38px_rgba(17,17,17,0.7)]"
            >
              <Image
                src={current.image}
                alt={current.imageAlt}
                fill
                quality={90}
                sizes="(max-width: 1024px) 100vw, 52vw"
                className="object-cover transition-transform duration-[1100ms] ease-out group-hover:scale-[1.06]"
              />
              <span
                aria-hidden
                className="absolute inset-0 bg-[linear-gradient(160deg,transparent_42%,rgba(17,17,17,0.6)_100%)]"
              />
              <span className="absolute bottom-5 left-5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-4 py-2 font-heading text-[12px] font-bold uppercase tracking-[0.12em] text-white backdrop-blur-md">
                <Icon className="h-3.5 w-3.5" strokeWidth={2.5} />
                {current.badge}
              </span>
            </motion.div>
          </AnimatePresence>

          {/* Copy */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`${current.id}-copy`}
              initial={reduce ? false : { opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -14 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <h3 className="text-[24px] font-extrabold leading-[1.2] tracking-[-0.032em] text-[#111111] md:text-[30px]">
                {current.title}
              </h3>
              <p className="mt-4 max-w-[560px] text-[15px] leading-[1.85] text-[#666666] md:text-[16px]">
                {current.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {current.chips.map((chip, c) => (
                  <motion.span
                    key={chip}
                    initial={reduce ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.4,
                      ease: "easeOut",
                      delay: 0.1 + c * 0.06,
                    }}
                    className="rounded-full border border-[#111111]/10 bg-white/80 px-3.5 py-2 font-heading text-[12px] font-bold text-[#111111] backdrop-blur-sm"
                  >
                    {chip}
                  </motion.span>
                ))}
              </div>

              {/* KPIs — recount on every chapter change */}
              <dl className="mt-7 grid grid-cols-3 gap-4 border-t border-[#111111]/10 pt-6">
                {current.kpis.map((kpi) => (
                  <div key={kpi.label}>
                    <dd className="font-heading text-[22px] font-extrabold leading-none tracking-[-0.035em] text-[#E31E24] md:text-[26px]">
                      {typeof kpi.value === "number" ? (
                        <Counter to={kpi.value} suffix={kpi.suffix} />
                      ) : (
                        kpi.text
                      )}
                    </dd>
                    <dt className="mt-2 font-heading text-[10px] font-bold uppercase leading-tight tracking-[0.12em] text-[#666666]">
                      {kpi.label}
                    </dt>
                  </div>
                ))}
              </dl>

              <Link
                href={current.href}
                className="group/cta mt-7 inline-flex items-center gap-3 rounded-full bg-[linear-gradient(135deg,#E31E24_0%,#B11217_100%)] px-6 py-3.5 font-heading text-[14px] font-bold text-white shadow-[0_20px_38px_-18px_rgba(227,30,36,0.95)] transition-transform duration-300 ease-out hover:scale-[1.04]"
              >
                Explore {current.label}
                <ArrowRight className="btn-arrow h-4 w-4" />
              </Link>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
