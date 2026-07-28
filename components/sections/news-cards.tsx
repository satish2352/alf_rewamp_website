"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  CircleDot,
  Factory,
  Flame,
  MapPin,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { Counter } from "@/components/common/counter";
import { RevealWords } from "@/components/common/reveal-words";
import { cn } from "@/lib/utils";

type Milestone = {
  id: string;
  period: string;
  category: string;
  icon: LucideIcon;
  title: string;
  description: string;
  location: string;
  image: string;
  imageAlt: string;
  href: string;
};

// Every entry is drawn from ALF's own published record — no invented dates
const milestones: Milestone[] = [
  {
    id: "foundation",
    period: "1980",
    category: "Foundation",
    icon: Factory,
    title: "An auto ancillary born in suburban Mumbai",
    description:
      "ALF Engineering Pvt Ltd is established in 1980 — and grows into a leading, much-awarded supplier to OEs in India across chassis frames, cradles and suspension assemblies.",
    location: "Mumbai, Maharashtra",
    image: "/images/alf/wp89d4b1f5_05.jpg",
    imageAlt: "Chassis assembly line",
    href: "/about",
  },
  {
    id: "hydroforming",
    period: "Technology",
    category: "Indigenous First",
    icon: CircleDot,
    title: "India's largest indigenous hydroforming capability",
    description:
      "Seven hydroforming presses from 1000T to 5000T, supported by a dedicated design centre at Nasik taking customers from concept through to production.",
    location: "Nasik, Maharashtra",
    image: "/images/alf/wpcbf34fe7_05.jpg",
    imageAlt: "Hydroforming press line",
    href: "/hydroforming",
  },
  {
    id: "khedcity",
    period: "New Plant",
    category: "Hot Stamping",
    icon: Flame,
    title: "ALF has setup and commissioned a new plant",
    description:
      "A state-of-the-art press-hardened steel facility for Hot Stamped Parts at Khedcity near Pune, equipped by AP&T, Benteler and ISGEC.",
    location: "Khedcity, near Pune",
    image: "/images/alf/wp91611f77_05.jpg",
    imageAlt: "Khed City hot stamping facility",
    href: "/hot-forming",
  },
  {
    id: "frame-plants",
    period: "2024–25",
    category: "Expansion",
    icon: Factory,
    title: "ALF has commissioned 2 new Frame assembly plants",
    description:
      "New frame assembly capacity at Talegaon and Nasik, extending the network to 14 facilities producing over 1,700 frames every day.",
    location: "Talegaon & Nasik",
    image: "/images/alf/wp45630696_05.jpg",
    imageAlt: "Robotic frame assembly line",
    href: "/manufacturing",
  },
  {
    id: "greenfield",
    period: "Next",
    category: "Future Vision",
    icon: Sparkles,
    title: "Two Greenfield plants for next-generation chassis",
    description:
      "ALF is setting up two further Greenfield plants, alongside a Product Engineering Division delivering full service supplier capability for chassis engineering.",
    location: "Pan-India network",
    image: "/images/alf/wp9616411c_05.jpg",
    imageAlt: "Robotic welding line for automotive chassis",
    href: "/product-design",
  },
];

// Instrument-style gauges, each on its own slice of the brand spectrum
const kpis = [
  { value: 1700, suffix: "+", label: "Frames Daily", color: "#E31E24" },
  { value: 14, label: "Plants", color: "#F2530F" },
  { value: 40, suffix: "+", label: "Years", color: "#F2A020" },
  { value: 5000, suffix: "+", label: "Employees", color: "#B11217" },
];

export function NewsCards() {
  const reduce = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);

  // Drives the timeline line as the journey scrolls past
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start 70%", "end 65%"],
  });
  const lineScale = useSpring(scrollYProgress, {
    stiffness: 60,
    damping: 22,
    restDelta: 0.001,
  });

  return (
    <section className="relative isolate overflow-hidden bg-[#F8F8F8] pb-12 pt-20 md:pb-14 md:pt-28">
      {/* ── Ambient field ────────────────────────────────── */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-20 bg-[linear-gradient(rgba(17,17,17,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(17,17,17,0.035)_1px,transparent_1px)] bg-[length:64px_64px] [mask-image:radial-gradient(80%_60%_at_50%_20%,black,transparent)]"
      />
      <span
        aria-hidden
        className="animate-alf-drift pointer-events-none absolute -left-40 top-1/4 -z-20 h-[38rem] w-[38rem] rounded-full bg-[radial-gradient(circle,rgba(227,30,36,0.10)_0%,transparent_68%)] blur-3xl"
      />
      <span
        aria-hidden
        className="animate-alf-float pointer-events-none absolute -right-32 top-1/2 -z-20 h-[32rem] w-[32rem] rounded-full bg-[radial-gradient(circle,rgba(227,30,36,0.08)_0%,transparent_66%)] blur-3xl"
      />
      <span
        aria-hidden
        className="alf-noise pointer-events-none absolute inset-0 -z-20 opacity-[0.06]"
      />

      <div className="container relative">
        {/* ── Opening ───────────────────────────────────── */}
        <div className="mx-auto max-w-[900px] text-center">
          <motion.span
            initial={reduce ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="inline-flex items-center gap-2.5 rounded-full border border-[#E31E24]/25 bg-[#E31E24]/[0.07] px-4 py-2 font-heading text-[12px] font-bold uppercase tracking-[0.24em] text-[#E31E24]"
          >
            <span aria-hidden className="relative flex h-1.5 w-1.5 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#E31E24] opacity-70" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#E31E24]" />
            </span>
            Latest Journey
          </motion.span>

          <h2 className="mt-7 text-[clamp(2.5rem,6.4vw,5.5rem)] font-extrabold leading-[1.02] tracking-[-0.045em] text-[#111111]">
            <RevealWords
              segments={[
                { text: "Building India's", className: "text-[#111111]" },
                {
                  text: "Next Generation",
                  className:
                    "bg-[linear-gradient(100deg,#FF5965_0%,#E31E24_45%,#B11217_100%)] bg-clip-text text-transparent",
                },
                { text: "Mobility", className: "text-[#111111]" },
              ]}
              stagger={0.05}
            />
          </h2>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.35 }}
            className="mx-auto mt-7 max-w-[650px] text-[17px] leading-[1.85] text-[#667085] md:text-[19px]"
          >
            Every milestone represents our commitment to innovation,
            manufacturing excellence and India&apos;s automotive future.
          </motion.p>
        </div>

        {/* ── Journey ───────────────────────────────────── */}
        <div ref={trackRef} className="relative mt-20 md:mt-24">
          {/* Spine */}
          <span
            aria-hidden
            className="pointer-events-none absolute inset-y-0 left-[19px] w-px bg-[#111111]/10 lg:left-1/2 lg:-translate-x-1/2"
          />
          <motion.span
            aria-hidden
            style={{ scaleY: reduce ? 1 : lineScale }}
            className="pointer-events-none absolute inset-y-0 left-[19px] w-px origin-top bg-[linear-gradient(180deg,#FF5965_0%,#E31E24_55%,#B11217_100%)] shadow-[0_0_18px_rgba(227,30,36,0.75)] lg:left-1/2 lg:-translate-x-1/2"
          />

          <div className="space-y-16 md:space-y-24">
            {milestones.map((milestone, i) => (
              <MilestoneRow
                key={milestone.id}
                milestone={milestone}
                index={i}
                reduce={Boolean(reduce)}
              />
            ))}
          </div>
        </div>

        {/* ── KPI bubbles ───────────────────────────────── */}
        <div className="mt-20 grid grid-cols-2 gap-6 md:mt-24 md:grid-cols-4 md:gap-8">
          {kpis.map((kpi, i) => (
            <motion.div
              key={kpi.label}
              initial={reduce ? false : { opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.7,
                ease: [0.22, 1, 0.36, 1],
                delay: i * 0.1,
              }}
              className="group flex flex-col items-center"
            >
              <div className="relative grid h-[152px] w-[152px] place-items-center rounded-full border border-[#111111]/[0.06] bg-white shadow-[0_22px_46px_-28px_rgba(17,17,17,0.55)] transition-all duration-500 ease-out group-hover:-translate-y-1.5 group-hover:shadow-[0_30px_58px_-26px_rgba(17,17,17,0.5)] md:h-[168px] md:w-[168px]">
                {/* Gauge ring — track plus a stroke that draws itself */}
                <svg
                  aria-hidden
                  viewBox="0 0 100 100"
                  className="absolute inset-0 h-full w-full -rotate-90"
                >
                  <circle
                    cx="50"
                    cy="50"
                    r="45"
                    fill="none"
                    stroke="rgba(17,17,17,0.07)"
                    strokeWidth="2.5"
                  />
                  <motion.circle
                    cx="50"
                    cy="50"
                    r="45"
                    fill="none"
                    stroke={kpi.color}
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    initial={reduce ? false : { pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 1.5,
                      ease: [0.22, 1, 0.36, 1],
                      delay: 0.15 + i * 0.12,
                    }}
                  />
                </svg>

                {/* Soft tint that warms on hover */}
                <span
                  aria-hidden
                  className="absolute inset-3 rounded-full opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{
                    background: `radial-gradient(circle, ${kpi.color}14 0%, transparent 70%)`,
                  }}
                />

                <span
                  className="relative font-heading text-[30px] font-extrabold leading-none tracking-[-0.035em] md:text-[34px]"
                  style={{ color: kpi.color }}
                >
                  <Counter to={kpi.value} suffix={kpi.suffix} />
                </span>
              </div>

              <span className="mt-5 font-heading text-[11px] font-bold uppercase tracking-[0.18em] text-[#667085] transition-colors duration-500 group-hover:text-[#111111]">
                {kpi.label}
              </span>
            </motion.div>
          ))}
        </div>

        {/* ── Closing CTA ───────────────────────────────── */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mt-16 flex justify-center md:mt-20"
        >
          <Link
            href="/manufacturing"
            className="group relative inline-flex items-center gap-4 overflow-hidden rounded-full bg-[linear-gradient(135deg,#E31E24_0%,#B11217_100%)] px-9 py-5 font-heading text-[15px] font-bold text-white shadow-[0_26px_50px_-20px_rgba(227,30,36,0.95)] transition-transform duration-300 ease-out hover:scale-[1.04]"
          >
            <span
              aria-hidden
              className="absolute inset-0 -translate-x-full bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.4),transparent)] transition-transform duration-[900ms] ease-out group-hover:translate-x-full"
            />
            <span className="relative">Discover Our Manufacturing Journey</span>
            <span
              aria-hidden
              className="relative grid h-9 w-9 place-items-center rounded-full bg-white/15 backdrop-blur-sm"
            >
              <ArrowRight className="btn-arrow h-4 w-4" />
            </span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

function MilestoneRow({
  milestone,
  index,
  reduce,
}: {
  milestone: Milestone;
  index: number;
  reduce: boolean;
}) {
  const rowRef = useRef<HTMLDivElement>(null);
  const inView = useInView(rowRef, { once: false, amount: 0.45 });
  const Icon = milestone.icon;
  const flipped = index % 2 === 1;

  // Parallax drift on the imagery as the row passes through
  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [26, -26]);

  return (
    <div ref={rowRef} className="relative pl-14 lg:pl-0">
      {/* Node on the spine */}
      <span
        className={cn(
          "absolute left-[8px] top-2 grid h-[22px] w-[22px] place-items-center rounded-full border-2 bg-[#F8F8F8] transition-all duration-500 ease-out lg:left-1/2 lg:-translate-x-1/2",
          inView
            ? "border-[#E31E24] shadow-[0_0_0_6px_rgba(227,30,36,0.12)]"
            : "border-[#111111]/15",
        )}
      >
        <span
          className={cn(
            "h-2 w-2 rounded-full transition-all duration-500",
            inView ? "scale-110 bg-[#E31E24]" : "bg-[#111111]/20",
          )}
        />
        {inView && (
          <span
            aria-hidden
            className="absolute inset-0 animate-[ping_2.4s_cubic-bezier(0,0,0.2,1)_infinite] rounded-full border border-[#E31E24]/60 motion-reduce:hidden"
          />
        )}
      </span>

      <div className="lg:grid lg:grid-cols-2 lg:items-center lg:gap-16">
        {/* Imagery */}
        <motion.div
          initial={
            reduce ? false : { opacity: 0, clipPath: "inset(0 0 100% 0)" }
          }
          whileInView={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
          viewport={{ once: true, margin: "0px 0px -80px 0px" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className={cn(
            "group relative aspect-[16/11] overflow-hidden rounded-[28px] shadow-[0_36px_70px_-38px_rgba(17,17,17,0.85)]",
            flipped ? "lg:col-start-2 lg:row-start-1" : "lg:col-start-1",
          )}
        >
          <motion.div
            style={reduce ? undefined : { y: imageY }}
            className="absolute -inset-y-8 inset-x-0"
          >
            <Image
              src={milestone.image}
              alt={milestone.imageAlt}
              fill
              quality={92}
              sizes="(max-width: 1024px) 100vw, 46vw"
              className="object-cover transition-transform duration-[1100ms] ease-out group-hover:scale-[1.07]"
            />
          </motion.div>
          <span
            aria-hidden
            className="absolute inset-0 bg-[linear-gradient(165deg,transparent_45%,rgba(17,17,17,0.65)_100%)]"
          />
          {/* Period tag riding the image */}
          <span className="absolute left-6 top-6 rounded-full border border-white/25 bg-white/15 px-4 py-2 font-heading text-[12px] font-bold uppercase tracking-[0.14em] text-white backdrop-blur-md">
            {milestone.period}
          </span>
        </motion.div>

        {/* Glass card */}
        <motion.article
          initial={reduce ? false : { opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -80px 0px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.12 }}
          className={cn(
            "group relative isolate mt-6 rounded-[28px] border border-[#E31E24]/15 bg-white/70 p-7 shadow-[0_30px_60px_-38px_rgba(17,17,17,0.75)] backdrop-blur-xl transition-all duration-500 ease-out hover:-translate-y-2 hover:border-[#E31E24]/45 hover:shadow-[0_40px_80px_-34px_rgba(227,30,36,0.5)] lg:mt-0 lg:p-9",
            flipped ? "lg:col-start-1 lg:row-start-1" : "lg:col-start-2",
          )}
        >
          {/* Faded index behind the card */}
          <span
            aria-hidden
            className="pointer-events-none absolute -top-10 right-4 -z-10 select-none font-heading text-[140px] font-extrabold leading-none tracking-[-0.06em] text-[#111111]/[0.05] transition-transform duration-700 ease-out group-hover:scale-105"
          >
            {String(index + 1).padStart(2, "0")}
          </span>

          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-[14px] bg-[linear-gradient(140deg,#E31E24_0%,#B11217_100%)] text-white shadow-[0_14px_26px_-12px_rgba(227,30,36,0.95)] transition-transform duration-500 ease-out group-hover:-rotate-6 group-hover:scale-105">
              <Icon className="h-5 w-5" strokeWidth={2} />
            </span>
            <span className="font-heading text-[11px] font-bold uppercase tracking-[0.2em] text-[#E31E24]">
              {milestone.category}
            </span>
          </div>

          <h3 className="mt-5 text-[22px] font-extrabold leading-[1.25] tracking-[-0.03em] text-[#111111] lg:text-[26px]">
            {milestone.title}
          </h3>
          <p className="mt-4 text-[15px] leading-[1.8] text-[#667085]">
            {milestone.description}
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#111111]/10 pt-6">
            <span className="inline-flex items-center gap-2 font-heading text-[12px] font-bold uppercase tracking-[0.12em] text-[#667085]">
              <MapPin
                className="h-3.5 w-3.5 text-[#E31E24]"
                strokeWidth={2.5}
              />
              {milestone.location}
            </span>

            <Link
              href={milestone.href}
              className="inline-flex items-center gap-2 font-heading text-[13px] font-bold text-[#111111] transition-colors duration-300 hover:text-[#E31E24]"
            >
              Read more
              <span
                aria-hidden
                className="grid h-7 w-7 place-items-center rounded-full bg-[#E31E24] text-white transition-transform duration-300 ease-out group-hover:scale-110"
              >
                <ArrowRight className="btn-arrow h-3 w-3" />
              </span>
            </Link>
          </div>
        </motion.article>
      </div>
    </div>
  );
}
