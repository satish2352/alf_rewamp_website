"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Database,
  FileText,
  Leaf,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import { RevealWords } from "@/components/common/reveal-words";
import { cn } from "@/lib/utils";

type Rating = {
  id: string;
  icon: LucideIcon;
  category: string;
  mark: string;
  grade: string;
  description: string;
  accent: string;
  tint: string;
};

// Ratings preserved verbatim from ALF's published record
const ratings: Rating[] = [
  {
    id: "crisil",
    icon: TrendingUp,
    category: "Financial Rating",
    mark: "SME 1",
    grade: "CRISIL · Highest Grading",
    description:
      "Consistently the highest financial rating year after year. CRISIL Grading SME 1 indicates the level of creditworthiness adjudged in relation to other SMEs.",
    accent: "#E31E24",
    tint: "rgba(227,30,36,0.14)",
  },
  {
    id: "ecovadis",
    icon: Leaf,
    category: "Sustainability",
    mark: "Bronze",
    grade: "EcoVadis · 2021",
    description:
      "ALF is annually evaluated for sustainability by EcoVadis — a globally trusted standard for environmental, labour and ethical performance across supply chains.",
    accent: "#C9871F",
    tint: "rgba(201,135,31,0.16)",
  },
  {
    id: "sap",
    icon: Database,
    category: "Enterprise IT",
    mark: "SAP",
    grade: "NetWeaver · All Plants",
    description:
      "Every plant is certified and linked on a unified SAP NetWeaver platform — supporting full traceability, planning and material flow across the network.",
    accent: "#1F5FA8",
    tint: "rgba(31,95,168,0.14)",
  },
];

export function RatingsRecognition() {
  const reduce = useReducedMotion();
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section className="relative isolate overflow-hidden bg-[#F5F5F5] py-16 md:py-20">
      {/* Field */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-20 bg-[linear-gradient(rgba(17,17,17,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(17,17,17,0.035)_1px,transparent_1px)] bg-[length:64px_64px] [mask-image:radial-gradient(75%_60%_at_50%_20%,black,transparent)]"
      />
      <span
        aria-hidden
        className="hidden md:block animate-alf-float pointer-events-none absolute -right-32 top-0 -z-20 h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle,rgba(227,30,36,0.09)_0%,transparent_68%)] blur-3xl"
      />

      <div className="container relative">
        <div className="mx-auto max-w-[820px] text-center">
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
            Ratings &amp; Recognition
          </motion.span>

          <h2 className="mt-6 text-[clamp(1.9rem,4.2vw,3.25rem)] font-extrabold leading-[1.1] tracking-[-0.04em] text-[#111111]">
            <RevealWords
              segments={[
                {
                  text: "Independently Verified.",
                  className: "text-[#111111]",
                },
                {
                  text: "Consistently Highest.",
                  className:
                    "bg-[linear-gradient(100deg,#FF5965_0%,#E31E24_45%,#B11217_100%)] bg-clip-text text-transparent",
                },
              ]}
              stagger={0.045}
            />
          </h2>
        </div>

        {/* Medallions */}
        <div
          className="mt-14 grid gap-6 md:mt-16 md:grid-cols-3 md:gap-8"
          onMouseLeave={() => setHovered(null)}
        >
          {ratings.map((rating, i) => {
            const Icon = rating.icon;
            const dimmed = hovered !== null && hovered !== rating.id;

            return (
              <motion.article
                key={rating.id}
                onMouseEnter={() => setHovered(rating.id)}
                initial={reduce ? false : { opacity: 0, y: 34 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -60px 0px" }}
                transition={{
                  duration: 0.8,
                  ease: [0.22, 1, 0.36, 1],
                  delay: i * 0.1,
                }}
                className={cn(
                  "group relative flex flex-col items-center rounded-[26px] border border-white/70 bg-white/70 px-7 pb-8 pt-16 text-center shadow-[0_26px_54px_-34px_rgba(17,17,17,0.55)] backdrop-blur-xl transition-all duration-500 ease-out hover:-translate-y-2",
                  dimmed && "opacity-70",
                )}
              >
                {/* Seal, straddling the card edge */}
                <div className="absolute -top-10 grid h-[88px] w-[88px] place-items-center">
                  <span
                    aria-hidden
                    className="absolute inset-0 animate-[spin_18s_linear_infinite] rounded-full border border-dashed motion-reduce:animate-none"
                    style={{ borderColor: `${rating.accent}66` }}
                  />
                  <span
                    aria-hidden
                    className="absolute inset-[9px] rounded-full opacity-0 blur-md transition-opacity duration-500 group-hover:opacity-100"
                    style={{ background: rating.tint }}
                  />
                  <span
                    className="relative grid h-[68px] w-[68px] place-items-center rounded-full text-white shadow-[0_18px_32px_-14px_rgba(17,17,17,0.7)] transition-transform duration-500 ease-out group-hover:scale-105"
                    style={{
                      background: `linear-gradient(140deg, ${rating.accent} 0%, ${rating.accent}CC 55%, #111111 190%)`,
                    }}
                  >
                    <Icon className="h-7 w-7" strokeWidth={1.9} />
                  </span>
                </div>

                <span className="font-heading text-[11px] font-bold uppercase tracking-[0.22em] text-[#666666]">
                  {rating.category}
                </span>

                {/* The grade itself, set as the hero */}
                <span
                  className="mt-3 font-heading text-[44px] font-extrabold leading-none tracking-[-0.045em] transition-transform duration-500 ease-out group-hover:scale-[1.04] md:text-[52px]"
                  style={{ color: rating.accent }}
                >
                  {rating.mark}
                </span>

                <span className="mt-3 font-heading text-[13px] font-bold text-[#111111]">
                  {rating.grade}
                </span>

                <span
                  aria-hidden
                  className="mt-5 h-[2px] w-10 rounded-full transition-all duration-500 ease-out group-hover:w-20"
                  style={{
                    background: `linear-gradient(90deg, ${rating.accent} 0%, transparent 100%)`,
                  }}
                />

                <p className="mt-5 text-[14px] leading-[1.8] text-[#666666]">
                  {rating.description}
                </p>
              </motion.article>
            );
          })}
        </div>

        {/* Corporate record — a single quiet strip, not another card */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }}
          className="mt-12 flex flex-col gap-6 border-t border-[#111111]/10 pt-8 md:mt-14 md:flex-row md:items-center md:justify-between md:gap-12"
        >
          <div className="flex items-start gap-4">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-[14px] bg-[linear-gradient(140deg,#E31E24_0%,#B11217_100%)] text-white shadow-[0_14px_26px_-12px_rgba(227,30,36,0.95)]">
              <FileText className="h-5 w-5" strokeWidth={1.9} />
            </span>
            <div>
              <h4 className="text-[17px] text-[#111111]">
                Corporate Information
              </h4>
              <p className="mt-1.5 max-w-[640px] text-[14px] leading-[1.75] text-[#666666]">
                MGT-7 corporate information is available on request. ALF
                Engineering Pvt Ltd is registered and audited in accordance with
                the Companies Act and the regulatory frameworks applicable to
                India&apos;s auto component industry.
              </p>
            </div>
          </div>

          <a
            href="https://www.alfengineering.com/MGT7_FY22-23.pdf"
            target="_blank"
            rel="noopener noreferrer"
            download="ALF-Engineering-MGT7-FY22-23.pdf"
            className="group inline-flex shrink-0 items-center gap-3 rounded-full border border-[#111111]/12 bg-white px-6 py-3.5 font-heading text-[14px] font-bold text-[#111111] shadow-[0_16px_32px_-24px_rgba(17,17,17,0.7)] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-[#E31E24]/40 hover:text-[#E31E24]"
          >
            MGT-7 · FY22–23
            <span
              aria-hidden
              className="grid h-8 w-8 place-items-center rounded-full bg-[linear-gradient(140deg,#E31E24_0%,#B11217_100%)] text-white transition-transform duration-300 ease-out group-hover:scale-110"
            >
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
