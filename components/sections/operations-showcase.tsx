"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  Check,
  CircleDot,
  Cpu,
  Flame,
  Gauge,
  Layers,
  Paintbrush,
  Spline,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { Counter } from "@/components/common/counter";
import { RevealWords } from "@/components/common/reveal-words";
import { cn } from "@/lib/utils";

const segments = ["Pickups", "SUVs", "MPVs", "LCVs", "SCVs", "3-Wheelers"];

type Stage = {
  id: string;
  label: string;
  icon: LucideIcon;
  title: string;
  description: string;
  points: string[];
  spec: string;
  image: string;
  imageAlt: string;
  href: string;
};

// Copy, equipment facts and imagery all lifted from the manufacturing pages
const stages: Stage[] = [
  {
    id: "press-shop",
    label: "Press Shop",
    icon: Layers,
    title: "Servo-Mechanical Presses",
    description:
      "Hydraulic, mechanical and servo-mechanical presses for productivity, accuracy and lower noise pollution.",
    points: [
      "Hydraulic, mechanical & servo-mechanical presses",
      "Tandem press lines for BIW parts",
      "Dedicated chassis & suspension lines",
    ],
    spec: "Tandem press lines",
    image: "/images/alf/hd.png",
    imageAlt: "Press shop",
    href: "/manufacturing",
  },
  {
    id: "hydroforming",
    label: "Hydroforming",
    icon: CircleDot,
    title: "7 Presses · 1000T to 5000T",
    description:
      "The largest indigenous developer of hydroformed components, with in-house tool design at Nasik.",
    points: [
      "7 presses from 1000T to 5000T",
      "Schuler & Electro-Pneumatics equipment",
      "In-house tool design centre at Nasik",
    ],
    spec: "1000T – 5000T",
    image: "/images/alf/hd.png",
    imageAlt: "Hydroforming press line",
    href: "/hydroforming",
  },
  {
    id: "laser-cutting",
    label: "Laser Cutting",
    icon: Zap,
    title: "Trumpf & NTC Komatsu Cells",
    description:
      "Over 12 machines delivering consistent edge quality across chassis and suspension components.",
    points: [
      "Trumpf & NTC Komatsu machines",
      "12+ machines in operation",
      "Consistent edge quality on complex profiles",
    ],
    spec: "12+ machines",
    image: "/images/alf/hd.png",
    imageAlt: "3D laser cutting cell",
    href: "/manufacturing",
  },
  {
    id: "cnc-bending",
    label: "CNC Bending",
    icon: Spline,
    title: "Newer Machines, Higher Accuracy",
    description:
      "Re-investment in newer CNC bending machines offering higher productivity and better component accuracies.",
    points: [
      "Latest-generation bending machines",
      "Higher productivity per shift",
      "Tighter component accuracies",
    ],
    spec: "Across all plants",
    image: "/images/alf/hd.png",
    imageAlt: "CNC bending machine",
    href: "/manufacturing",
  },
  {
    id: "hot-stamping",
    label: "Hot Stamping",
    icon: Flame,
    title: "PHS Plant at Khed City",
    description:
      "A dedicated press-hardened steel facility for hot stamped parts, commissioned near Pune.",
    points: [
      "AP&T, Benteler & ISGEC equipment",
      "CQI-9 compliant process control",
      "Khed City facility near Pune",
    ],
    spec: "CQI-9 compliant",
    image: "/images/alf/hd.png",
    imageAlt: "Khed City hot stamping facility",
    href: "/hot-forming",
  },
  {
    id: "robotic-welding",
    label: "Robotic Welding",
    icon: Cpu,
    title: "Fully Robotized Assembly Lines",
    description:
      "Robotic welding was introduced 15 years ago and expanded since — all assembly lines are now robotized.",
    points: [
      "Every assembly line robotized",
      "Maximum productivity, repeatable welds",
      "Continuously expanded over 15 years",
    ],
    spec: "100% robotised",
    image: "/images/alf/hd.png",
    imageAlt: "Robotic welding line",
    href: "/manufacturing",
  },
  {
    id: "surface-coating",
    label: "Surface Coating",
    icon: Paintbrush,
    title: "Autophoretic Painting & CED",
    description:
      "A 'green' revolutionary painting process alongside CED lines built for the most demanding durability standards.",
    points: [
      "Autophoretic painting lines",
      "CED plants at Sricity, Hosur, Nasik",
      "ACC zinc-based powder coating",
    ],
    spec: "ACC + CED lines",
    image: "/images/alf/hd.png",
    imageAlt: "Surface coating line",
    href: "/manufacturing",
  },
];

const kpis = [
  { value: 1700, suffix: "+", label: "Frames Daily" },
  { value: 14, suffix: "+", label: "Manufacturing Plants" },
  { value: 40, suffix: "+", label: "Years Experience" },
];

export function OperationsShowcase() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const current = stages[active];
  const Icon = current.icon;

  const stageRef = useRef<HTMLDivElement>(null);
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 90, damping: 18, mass: 0.4 });
  const sy = useSpring(py, { stiffness: 90, damping: 18, mass: 0.4 });

  function trackPointer(e: React.MouseEvent<HTMLDivElement>) {
    if (reduce) return;
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    px.set(((e.clientX - rect.left) / rect.width - 0.5) * 22);
    py.set(((e.clientY - rect.top) / rect.height - 0.5) * 16);
  }

  const progress = (active / (stages.length - 1)) * 100;

  return (
    <section className="relative isolate overflow-hidden bg-[#FAFAFA] py-20 md:py-24">
      {/* ── Light industrial environment ─────────────────── */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-20 bg-[linear-gradient(rgba(17,17,17,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(17,17,17,0.04)_1px,transparent_1px)] bg-[length:72px_72px] [mask-image:radial-gradient(88%_70%_at_50%_30%,black,transparent)]"
      />
      <span
        aria-hidden
        className="hidden md:block animate-alf-drift pointer-events-none absolute -left-52 top-1/4 -z-20 h-[40rem] w-[40rem] rounded-full bg-[radial-gradient(circle,rgba(227,30,36,0.12)_0%,transparent_68%)] blur-3xl"
      />
      <span
        aria-hidden
        className="hidden md:block animate-alf-float pointer-events-none absolute -right-44 top-8 -z-20 h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(circle,rgba(227,30,36,0.10)_0%,transparent_66%)] blur-3xl"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute -right-32 bottom-4 -z-20 hidden h-[28rem] w-[28rem] rounded-full border border-[#111111]/[0.05] lg:block"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute left-[6%] top-[16%] -z-20 hidden h-28 w-36 bg-[radial-gradient(rgba(227,30,36,0.28)_2px,transparent_2px)] bg-[length:16px_16px] lg:block"
      />
      <span
        aria-hidden
        className="alf-noise pointer-events-none absolute inset-0 -z-20 opacity-[0.05]"
      />

      <div className="container relative">
        {/* ── Header row, spanning the width ─────────────── */}
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.72fr)] lg:items-end lg:gap-16">
          <div>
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
              Operations
            </motion.span>

            <h2 className="mt-6 max-w-[800px] text-[clamp(2.25rem,5.2vw,4.5rem)] font-extrabold leading-[1.05] tracking-[-0.042em] text-[#111111]">
              <RevealWords
                segments={[
                  {
                    text: "Engineering Every Stage",
                    className: "text-[#111111]",
                  },
                  {
                    text: "of Manufacturing Excellence",
                    className:
                      "bg-[linear-gradient(100deg,#FF5965_0%,#E31E24_45%,#B11217_100%)] bg-clip-text text-transparent",
                  },
                ]}
                stagger={0.05}
              />
            </h2>
          </div>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
            className="lg:pb-3"
          >
            <p className="max-w-[650px] text-[16px] leading-[1.85] text-[#666666] md:text-[18px]">
              Steel enters as coil and leaves as a finished chassis. Every
              process in between — forming, cutting, welding and coating — runs
              inside the ALF network.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <span className="font-heading text-[11px] font-bold uppercase tracking-[0.2em] text-[#111111]">
                Built for
              </span>
              {segments.map((segment) => (
                <span
                  key={segment}
                  className="group/chip inline-flex items-center gap-2 rounded-full border border-[#E31E24]/30 bg-[linear-gradient(140deg,rgba(227,30,36,0.10)_0%,rgba(255,194,74,0.08)_100%)] px-4 py-2 font-heading text-[12px] font-bold text-[#E31E24] shadow-[0_10px_22px_-16px_rgba(227,30,36,0.9)] backdrop-blur-sm transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-[#E31E24] hover:bg-[linear-gradient(140deg,#E31E24_0%,#B11217_100%)] hover:text-white hover:shadow-[0_14px_26px_-12px_rgba(227,30,36,0.95)]"
                >
                  <span
                    aria-hidden
                    className="h-1.5 w-1.5 rounded-full bg-[#E31E24] transition-colors duration-300 group-hover/chip:bg-white"
                  />
                  {segment}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* ── Timeline ───────────────────────────────────── */}
        <div className="relative mt-12 lg:mt-14">
          <div className="flex items-center gap-4 font-heading text-[11px] font-bold uppercase tracking-[0.2em] text-[#666666]">
            <span className="text-[#E31E24]">Steel in</span>
            <span aria-hidden className="h-px flex-1 bg-[#111111]/10" />
            <span>Finished chassis</span>
          </div>

          <div className="mt-6 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <div className="relative min-w-[880px]">
              <span
                aria-hidden
                className="absolute left-0 right-0 top-[27px] h-[2px] rounded-full bg-[#111111]/[0.08]"
              />
              <motion.span
                aria-hidden
                className="absolute left-0 top-[27px] h-[2px] rounded-full bg-[linear-gradient(90deg,#B11217_0%,#E31E24_60%,#FF5965_100%)] shadow-[0_0_18px_rgba(227,30,36,0.75)]"
                animate={{ width: progress + "%" }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              />

              <div className="relative flex justify-between">
                {stages.map((stage, i) => {
                  const StageIcon = stage.icon;
                  const isActive = i === active;
                  const isDone = i < active;

                  return (
                    <button
                      key={stage.id}
                      type="button"
                      aria-pressed={isActive}
                      onMouseEnter={() => setActive(i)}
                      onFocus={() => setActive(i)}
                      onClick={() => setActive(i)}
                      className="group flex w-[118px] flex-col items-center text-center"
                    >
                      <span
                        className={cn(
                          "relative grid h-14 w-14 place-items-center rounded-2xl border transition-all duration-500 ease-out group-hover:-translate-y-1",
                          isActive
                            ? "border-transparent bg-[linear-gradient(140deg,#E31E24_0%,#B11217_100%)] text-white shadow-[0_20px_36px_-16px_rgba(227,30,36,0.95)]"
                            : isDone
                              ? "border-[#E31E24]/35 bg-[#E31E24]/[0.08] text-[#E31E24]"
                              : "border-[#111111]/10 bg-white text-[#666666] shadow-[0_10px_24px_-18px_rgba(17,17,17,0.6)] group-hover:border-[#E31E24]/50 group-hover:text-[#E31E24]",
                        )}
                      >
                        {isActive && (
                          <span
                            aria-hidden
                            className="absolute inset-0 animate-[ping_2.2s_cubic-bezier(0,0,0.2,1)_infinite] rounded-2xl border border-[#E31E24]/50 motion-reduce:hidden"
                          />
                        )}
                        <StageIcon className="h-6 w-6" strokeWidth={1.9} />
                      </span>

                      <span
                        className={cn(
                          "mt-4 font-heading text-[13px] font-bold leading-tight transition-colors duration-500",
                          isActive
                            ? "text-[#111111]"
                            : "text-[#666666] group-hover:text-[#111111]",
                        )}
                      >
                        {stage.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* ── Showcase ───────────────────────────────────── */}
        <div
          ref={stageRef}
          onMouseMove={trackPointer}
          onMouseLeave={() => {
            px.set(0);
            py.set(0);
          }}
          className="mt-12 grid gap-8 lg:mt-14 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.95fr)] lg:items-center lg:gap-10"
        >
          {/* Image — the focal point */}
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={
                  reduce
                    ? false
                    : {
                        clipPath: "inset(0% 0% 100% 0%)",
                        scale: 1.06,
                        filter: "blur(8px)",
                      }
                }
                animate={{
                  clipPath: "inset(0% 0% 0% 0%)",
                  scale: 1,
                  filter: "blur(0px)",
                }}
                exit={reduce ? undefined : { opacity: 0 }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                className="group relative aspect-[4/3] overflow-hidden rounded-[32px] shadow-[0_44px_80px_-40px_rgba(17,17,17,0.65)]"
              >
                <motion.div
                  style={reduce ? undefined : { x: sx, y: sy }}
                  className="absolute -inset-5"
                >
                  <Image
                    src={current.image}
                    alt={current.imageAlt}
                    fill
                    quality={92}
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.05]"
                  />
                </motion.div>
                <span
                  aria-hidden
                  className="absolute inset-0 bg-[linear-gradient(160deg,transparent_40%,rgba(17,17,17,0.55)_100%)]"
                />
                <span
                  aria-hidden
                  className="absolute inset-0 rounded-[32px] ring-1 ring-inset ring-white/25"
                />

                <span className="absolute left-7 top-7 inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-white/15 px-4 py-2 font-heading text-[12px] font-bold uppercase tracking-[0.14em] text-white backdrop-blur-md">
                  <Gauge className="h-3.5 w-3.5" strokeWidth={2.5} />
                  {current.spec}
                </span>
              </motion.div>
            </AnimatePresence>

            {/* Floating KPI cards around the image */}
            <div className="mt-5 grid grid-cols-3 gap-3 xl:mt-0 xl:block">
              {kpis.map((kpi, i) => (
                <motion.div
                  key={kpi.label}
                  initial={reduce ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.7,
                    ease: "easeOut",
                    delay: 0.2 + i * 0.12,
                  }}
                  className={cn(
                    "rounded-2xl border border-white/70 bg-white/75 px-4 py-3.5 shadow-[0_22px_44px_-26px_rgba(17,17,17,0.6)] backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:border-[#E31E24]/35 xl:absolute xl:w-[188px] xl:px-5 xl:py-4",
                    i === 0 && "xl:-right-6 xl:top-10",
                    i === 1 && "xl:-left-6 xl:bottom-24",
                    i === 2 && "xl:-right-6 xl:bottom-10",
                  )}
                >
                  <div className="font-heading text-[24px] font-extrabold leading-none tracking-[-0.035em] text-[#E31E24] lg:text-[28px]">
                    <Counter to={kpi.value} suffix={kpi.suffix} />
                  </div>
                  <div className="mt-1.5 font-heading text-[10px] font-bold uppercase leading-tight tracking-[0.12em] text-[#666666]">
                    {kpi.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Information panel */}
          <AnimatePresence mode="wait">
            <motion.article
              key={current.id}
              initial={reduce ? false : { opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -16 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-[30px] border border-white/70 bg-white/75 p-8 shadow-[0_36px_72px_-40px_rgba(17,17,17,0.55)] backdrop-blur-xl lg:p-10"
            >
              <div className="flex items-center gap-4">
                <span className="grid h-16 w-16 place-items-center rounded-[20px] bg-[linear-gradient(140deg,#E31E24_0%,#B11217_100%)] text-white shadow-[0_20px_36px_-16px_rgba(227,30,36,0.95)]">
                  <Icon className="h-7 w-7" strokeWidth={1.9} />
                </span>
                <div>
                  <div className="font-heading text-[11px] font-bold uppercase tracking-[0.22em] text-[#666666]">
                    Stage {String(active + 1).padStart(2, "0")} /{" "}
                    {String(stages.length).padStart(2, "0")}
                  </div>
                  <div className="mt-1 font-heading text-[15px] font-bold text-[#E31E24]">
                    {current.label}
                  </div>
                </div>
              </div>

              <h3 className="mt-7 text-[26px] font-extrabold leading-[1.18] tracking-[-0.032em] text-[#111111] lg:text-[32px]">
                {current.title}
              </h3>
              <p className="mt-4 text-[15px] leading-[1.85] text-[#666666] md:text-[16px]">
                {current.description}
              </p>

              <ul className="mt-7 space-y-3.5 border-t border-[#111111]/10 pt-7">
                {current.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-[15px] leading-[1.55] text-[#111111]"
                  >
                    <span
                      aria-hidden
                      className="mt-0.5 grid h-[22px] w-[22px] shrink-0 place-items-center rounded-full bg-[#E31E24]/10 text-[#E31E24]"
                    >
                      <Check className="h-3 w-3" strokeWidth={3.5} />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>

              {/* Certifications carried across every plant */}
              <div className="mt-7 flex flex-wrap items-center gap-2.5 border-t border-[#111111]/10 pt-6">
                <span className="inline-flex items-center gap-1.5 font-heading text-[11px] font-bold uppercase tracking-[0.14em] text-[#666666]">
                  <BadgeCheck
                    className="h-4 w-4 text-[#E31E24]"
                    strokeWidth={2.2}
                  />
                  Certified
                </span>
                {["IATF 16949", "ISO 14001", "ISO 45001"].map((cert) => (
                  <span
                    key={cert}
                    className="rounded-full border border-[#111111]/10 bg-white px-3 py-1.5 font-heading text-[11px] font-bold text-[#111111]"
                  >
                    {cert}
                  </span>
                ))}
              </div>

              <Link
                href={current.href}
                className="group relative mt-8 inline-flex items-center gap-3 overflow-hidden rounded-full bg-[linear-gradient(135deg,#E31E24_0%,#B11217_100%)] px-7 py-4 font-heading text-[14px] font-bold text-white shadow-[0_22px_44px_-18px_rgba(227,30,36,0.95)] transition-transform duration-300 ease-out hover:scale-[1.04]"
              >
                <span
                  aria-hidden
                  className="absolute inset-0 -translate-x-full bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.4),transparent)] transition-transform duration-[900ms] ease-out group-hover:translate-x-full"
                />
                <span className="relative">Explore Manufacturing Process</span>
                <ArrowRight className="btn-arrow relative h-4 w-4" />
              </Link>
            </motion.article>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
