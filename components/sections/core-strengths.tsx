"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Bot,
  Layers3,
  SprayCan,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { RevealWords } from "@/components/common/reveal-words";
import { cn } from "@/lib/utils";

type Capability = {
  id: string;
  icon: LucideIcon;
  title: string;
  keywords: string[];
  description: string;
  tech: string[];
  image: string;
  imageAlt: string;
  href: string;
};

// Every capability and figure below is ALF's own published record
const capabilities: Capability[] = [
  {
    id: "child-part",
    icon: Layers3,
    title: "Child Part Preparation",
    keywords: ["Press Shop", "Hydroforming", "Laser Cutting"],
    description:
      "Every child part is formed in-house — pressing, CNC bending, hydroforming, laser cutting and hot forming, running across all plants in the network.",
    tech: [
      "Servo-mechanical presses",
      "7 hydroforming presses · 1000T–5000T",
      "Trumpf & NTC Komatsu lasers",
      "Hot stamping at Khed City",
    ],
    image: "/images/alf/wp1b2a55a3_05.jpg",
    imageAlt: "Press shop line",
    href: "/manufacturing",
  },
  {
    id: "assembly",
    icon: Bot,
    title: "Assembly Operations",
    keywords: ["Robotic", "Manual", "Frame Lines"],
    description:
      "Robotic and manual assembly lines building chassis frames, cradles and suspension assemblies — robotised progressively over the last fifteen years.",
    tech: [
      "100% robotised assembly lines",
      "15+ years of robotic welding",
      "1,700+ frames per day",
      "Suspension & cradle sub-assembly",
    ],
    image: "/images/alf/wp45630696_05.jpg",
    imageAlt: "Robotic welding line",
    href: "/manufacturing",
  },
  {
    id: "coating",
    icon: SprayCan,
    title: "Surface Coating",
    keywords: ["ACC", "CED", "Autophoretic"],
    description:
      "Autophoretic painting — a 'green' revolutionary process — alongside CED lines engineered for the most demanding corrosion and durability standards.",
    tech: [
      "Autophoretic painting lines",
      "CED plants at Sricity, Hosur, Nasik",
      "ACC zinc-based powder coating",
    ],
    image: "/images/alf/wp89d4b1f5_05.jpg",
    imageAlt: "Chassis finishing line",
    href: "/manufacturing",
  },
  {
    id: "tool-room",
    icon: Wrench,
    title: "Tool Room, Nashik",
    keywords: ["Tool Design", "Manufacture", "Cycle Time"],
    description:
      "In-house tooling competence for design and manufacture, giving customers shorter development cycles and better cost-of-tool optimisation.",
    tech: [
      "In-house tool design & manufacture",
      "Shorter cycle times for customers",
      "Dedicated tool shop at Nasik",
    ],
    image: "/images/alf/wpf6ec91fd_05.jpg",
    imageAlt: "Tool room machining centre",
    href: "/manufacturing",
  },
];

export function CoreStrengths() {
  const reduce = useReducedMotion();
  const [hovered, setHovered] = useState<string | null>(null);
  const [open, setOpen] = useState<string | null>(null);
  const detail = capabilities.find((c) => c.id === open);

  return (
    <section className="relative isolate overflow-hidden bg-[#FAFAFA] pb-14 pt-16 md:pb-16 md:pt-20">
      {/* ── Clean industrial field ───────────────────────── */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-20 bg-[linear-gradient(rgba(17,17,17,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(17,17,17,0.035)_1px,transparent_1px)] bg-[length:64px_64px] [mask-image:radial-gradient(82%_65%_at_50%_30%,black,transparent)]"
      />
      <span
        aria-hidden
        className="hidden md:block animate-alf-drift pointer-events-none absolute -right-40 top-0 -z-20 h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,rgba(227,30,36,0.10)_0%,transparent_68%)] blur-3xl"
      />
      <span
        aria-hidden
        className="hidden md:block animate-alf-float pointer-events-none absolute -left-32 bottom-0 -z-20 h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle,rgba(227,30,36,0.08)_0%,transparent_66%)] blur-3xl"
      />
      <span
        aria-hidden
        className="alf-noise pointer-events-none absolute inset-0 -z-20 opacity-[0.05]"
      />

      <div className="container relative">
        {/* ── Header, laid across the width ──────────────── */}
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.68fr)] lg:items-end lg:gap-14">
          <div>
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
              Core Strengths
            </motion.span>

            <h2 className="mt-5 max-w-[680px] text-[clamp(1.9rem,4vw,3.25rem)] font-extrabold leading-[1.08] tracking-[-0.04em] text-[#111111]">
              <RevealWords
                segments={[
                  {
                    text: "Engineering Excellence &",
                    className: "text-[#111111]",
                  },
                  {
                    text: "Manufacturing Competencies",
                    className:
                      "bg-[linear-gradient(100deg,#FF5965_0%,#E31E24_45%,#B11217_100%)] bg-clip-text text-transparent",
                  },
                ]}
                stagger={0.045}
              />
            </h2>
          </div>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.25 }}
            className="max-w-[650px] text-[15px] leading-[1.8] text-[#666666] md:text-[16px] lg:pb-2"
          >
            Integrated manufacturing capabilities delivering precision, quality
            and innovation across every production stage — from child part
            preparation to final surface treatment.
          </motion.p>
        </div>

        {/* ── Single row of capability tiles ─────────────── */}
        <div
          className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4"
          onMouseLeave={() => setHovered(null)}
        >
          {capabilities.map((capability, i) => {
            const Icon = capability.icon;
            const isOpen = open === capability.id;
            const dimmed = hovered !== null && hovered !== capability.id;

            return (
              <motion.button
                key={capability.id}
                type="button"
                aria-expanded={isOpen}
                onMouseEnter={() => setHovered(capability.id)}
                onClick={() => setOpen(isOpen ? null : capability.id)}
                initial={reduce ? false : { opacity: 0, y: 34 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.7,
                  ease: [0.22, 1, 0.36, 1],
                  delay: i * 0.08,
                }}
                className={cn(
                  "group relative h-[290px] rounded-[24px] p-px text-left transition-all duration-500 ease-out",
                  "bg-[linear-gradient(150deg,rgba(227,30,36,0.35)_0%,rgba(255,194,74,0.28)_45%,rgba(17,17,17,0.10)_100%)]",
                  "hover:-translate-y-2 hover:scale-[1.03]",
                  dimmed && "opacity-60 saturate-[0.85]",
                  isOpen && "-translate-y-2 scale-[1.03]",
                )}
              >
                <div className="relative flex h-full flex-col overflow-hidden rounded-[23px] bg-white/70 p-5 shadow-[0_20px_44px_-30px_rgba(17,17,17,0.6)] backdrop-blur-xl transition-shadow duration-500 group-hover:shadow-[0_34px_60px_-28px_rgba(227,30,36,0.5)]">
                  {/* Ambient glow that warms on hover */}
                  <span
                    aria-hidden
                    className="pointer-events-none absolute -right-14 -top-16 h-40 w-40 rounded-full bg-[radial-gradient(circle,rgba(227,30,36,0.18)_0%,transparent_70%)] opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                  />
                  {/* Watermark */}
                  <span
                    aria-hidden
                    className="pointer-events-none absolute -top-4 right-2 select-none font-heading text-[86px] font-extrabold leading-none tracking-[-0.06em] text-[#111111]/[0.05] transition-transform duration-700 ease-out group-hover:scale-110"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  <span className="relative grid h-12 w-12 place-items-center rounded-[15px] bg-[linear-gradient(140deg,#E31E24_0%,#B11217_100%)] text-white shadow-[0_14px_26px_-12px_rgba(227,30,36,0.95)] transition-transform duration-500 ease-out group-hover:-rotate-6 group-hover:scale-105">
                    <Icon className="h-6 w-6" strokeWidth={1.9} />
                  </span>

                  <h3 className="relative mt-5 font-heading text-[17px] font-extrabold leading-[1.25] tracking-[-0.02em] text-[#111111]">
                    {capability.title}
                  </h3>

                  {/* Keywords rise on hover */}
                  <ul className="relative mt-3 space-y-1">
                    {capability.keywords.map((word, k) => (
                      <li
                        key={word}
                        style={{ transitionDelay: `${k * 60}ms` }}
                        className="font-heading text-[12px] font-semibold text-[#666666] transition-all duration-500 ease-out group-hover:-translate-y-0.5 group-hover:text-[#E31E24]"
                      >
                        {word}
                      </li>
                    ))}
                  </ul>

                  {/* Thumbnail strip */}
                  <div className="relative mt-auto h-[72px] overflow-hidden rounded-[14px]">
                    <Image
                      src={capability.image}
                      alt={capability.imageAlt}
                      fill
                      quality={85}
                      sizes="(max-width: 1024px) 45vw, 300px"
                      className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.12]"
                    />
                    <span
                      aria-hidden
                      className="absolute inset-0 bg-[linear-gradient(180deg,rgba(17,17,17,0.05)_0%,rgba(17,17,17,0.55)_100%)]"
                    />
                    <span className="absolute bottom-2.5 left-3 inline-flex items-center gap-1.5 font-heading text-[11px] font-bold uppercase tracking-[0.12em] text-white">
                      {isOpen ? "Close" : "Explore"}
                      <ArrowRight className="h-3 w-3 transition-transform duration-300 ease-out group-hover:translate-x-1" />
                    </span>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* ── Slim detail drawer ─────────────────────────── */}
        <AnimatePresence initial={false}>
          {detail && (
            <motion.div
              key={detail.id}
              initial={reduce ? false : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={reduce ? undefined : { opacity: 0, height: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="mt-5 rounded-[24px] border border-white/70 bg-white/75 p-6 shadow-[0_26px_54px_-34px_rgba(17,17,17,0.55)] backdrop-blur-xl md:p-8">
                <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:items-center lg:gap-10">
                  <div>
                    <div className="font-heading text-[11px] font-bold uppercase tracking-[0.2em] text-[#E31E24]">
                      {detail.title}
                    </div>
                    <p className="mt-3 max-w-[560px] text-[15px] leading-[1.8] text-[#666666]">
                      {detail.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {detail.tech.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-[#111111]/10 bg-white px-3.5 py-2 font-heading text-[12px] font-bold text-[#111111]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>

                    <Link
                      href={detail.href}
                      className="group/cta mt-6 inline-flex items-center gap-3 font-heading text-[14px] font-bold text-[#111111] transition-colors duration-300 hover:text-[#E31E24]"
                    >
                      Explore Capability
                      <span
                        aria-hidden
                        className="grid h-8 w-8 place-items-center rounded-full bg-[linear-gradient(140deg,#E31E24_0%,#B11217_100%)] text-white shadow-[0_12px_22px_-10px_rgba(227,30,36,0.95)] transition-transform duration-300 ease-out group-hover/cta:scale-110"
                      >
                        <ArrowRight className="btn-arrow h-3.5 w-3.5" />
                      </span>
                    </Link>
                  </div>

                  <div className="relative aspect-[16/9] overflow-hidden rounded-[18px] shadow-[0_22px_44px_-28px_rgba(17,17,17,0.7)]">
                    <Image
                      src={detail.image}
                      alt={detail.imageAlt}
                      fill
                      quality={90}
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
