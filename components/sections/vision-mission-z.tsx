"use client";

import Image from "next/image";
import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { Compass, Target } from "lucide-react";
import { RevealWords } from "@/components/common/reveal-words";
import { vision, mission } from "@/lib/data/values";
import { cn } from "@/lib/utils";

const chapters = [
  {
    ...vision,
    icon: Compass,
    marker: "01",
    stamp: "2025",
    image: "/images/alf/wpf5a889c1.jpg",
    imageAlt: "Commercial vehicle on the highway",
  },
  {
    ...mission,
    icon: Target,
    marker: "02",
    stamp: "Today",
    image: "/images/alf/wp9616411c_05.jpg",
    imageAlt: "Robotic welding line for automotive chassis",
  },
];

export function VisionMissionZ() {
  const reduce = useReducedMotion();

  return (
    <section className="relative isolate overflow-hidden bg-[#FAFAFA] py-16 md:py-20">
      {/* ── Engineering field ────────────────────────────── */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-20 bg-[linear-gradient(rgba(17,17,17,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(17,17,17,0.035)_1px,transparent_1px)] bg-[length:64px_64px] [mask-image:radial-gradient(78%_60%_at_50%_30%,black,transparent)]"
      />
      <span
        aria-hidden
        className="hidden md:block animate-alf-drift pointer-events-none absolute -left-40 top-1/3 -z-20 h-[32rem] w-[32rem] rounded-full bg-[radial-gradient(circle,rgba(227,30,36,0.10)_0%,transparent_68%)] blur-3xl"
      />
      <span
        aria-hidden
        className="hidden md:block animate-alf-float pointer-events-none absolute -right-36 bottom-0 -z-20 h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle,rgba(227,30,36,0.08)_0%,transparent_66%)] blur-3xl"
      />
      <span
        aria-hidden
        className="alf-noise pointer-events-none absolute inset-0 -z-20 opacity-[0.05]"
      />

      <div className="container relative">
        {/* ── Header ─────────────────────────────────────── */}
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
            Vision · Mission
          </motion.span>

          <h2 className="mt-6 text-[clamp(1.9rem,4.2vw,3.25rem)] font-extrabold leading-[1.1] tracking-[-0.04em] text-[#111111]">
            <RevealWords
              segments={[
                { text: "Why ALF Exists, and", className: "text-[#111111]" },
                {
                  text: "How We Operate",
                  className:
                    "bg-[linear-gradient(100deg,#FF5965_0%,#E31E24_45%,#B11217_100%)] bg-clip-text text-transparent",
                },
              ]}
              stagger={0.045}
            />
          </h2>
        </div>

        {/* ── Z composition ──────────────────────────────── */}
        <div className="relative mt-14 space-y-10 md:mt-16 md:space-y-12">
          {/* Diagonal that ties the two rows into a Z */}
          <svg
            aria-hidden
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            fill="none"
            className="pointer-events-none absolute inset-x-0 top-[42%] -z-10 hidden h-[16%] w-full lg:block"
          >
            <defs>
              <linearGradient id="alf-z" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#E31E24" stopOpacity="0" />
                <stop offset="50%" stopColor="#E31E24" stopOpacity="0.55" />
                <stop offset="100%" stopColor="#E31E24" stopOpacity="0" />
              </linearGradient>
            </defs>
            <motion.path
              d="M88 6 L12 94"
              stroke="url(#alf-z)"
              strokeWidth="0.35"
              strokeDasharray="2 2"
              vectorEffect="non-scaling-stroke"
              initial={reduce ? false : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: "easeOut" }}
            />
          </svg>

          {chapters.map((chapter, i) => (
            <ChapterRow
              key={chapter.label}
              chapter={chapter}
              index={i}
              reduce={Boolean(reduce)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function ChapterRow({
  chapter,
  index,
  reduce,
}: {
  chapter: (typeof chapters)[number];
  index: number;
  reduce: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const Icon = chapter.icon;
  const flipped = index === 1;

  // Imagery drifts against the scroll for depth
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [24, -24]);

  return (
    <motion.div
      ref={ref}
      initial={reduce ? false : { opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -80px 0px" }}
      transition={{
        duration: 0.85,
        ease: [0.22, 1, 0.36, 1],
        delay: index * 0.1,
      }}
      className="grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-16"
    >
      {/* Copy */}
      <div className={cn("relative", flipped && "lg:order-2")}>
        <span
          aria-hidden
          className="pointer-events-none absolute -left-2 -top-14 select-none font-heading text-[120px] font-extrabold leading-none tracking-[-0.06em] text-[#111111]/[0.045] md:text-[150px]"
        >
          {chapter.marker}
        </span>

        <motion.div
          initial={reduce ? false : { opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.15 }}
          className="relative flex items-center gap-3"
        >
          <span className="grid h-12 w-12 place-items-center rounded-[15px] bg-[linear-gradient(140deg,#E31E24_0%,#B11217_100%)] text-white shadow-[0_16px_28px_-12px_rgba(227,30,36,0.95)]">
            <Icon className="h-6 w-6" strokeWidth={1.9} />
          </span>
          <span className="font-heading text-[12px] font-bold uppercase tracking-[0.22em] text-[#E31E24]">
            {chapter.label}
          </span>
        </motion.div>

        <h3 className="relative mt-6 max-w-[520px] text-[24px] font-extrabold leading-[1.22] tracking-[-0.032em] text-[#111111] md:text-[30px]">
          {chapter.title}
        </h3>

        <motion.span
          aria-hidden
          initial={reduce ? false : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
          className="relative mt-5 block h-[3px] w-16 origin-left rounded-full bg-[linear-gradient(90deg,#E31E24_0%,#FFC24A_100%)]"
        />

        <motion.p
          initial={reduce ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75, ease: "easeOut", delay: 0.35 }}
          className="relative mt-5 max-w-[540px] text-[15px] leading-[1.9] text-[#666666] md:text-[16px]"
        >
          {chapter.body}
        </motion.p>
      </div>

      {/* Visual */}
      <motion.div
        initial={reduce ? false : { opacity: 0, clipPath: "inset(0 0 100% 0)" }}
        whileInView={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
        viewport={{ once: true, margin: "0px 0px -80px 0px" }}
        transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
        className={cn(
          "group relative aspect-[16/10] overflow-hidden rounded-[26px] shadow-[0_36px_70px_-40px_rgba(17,17,17,0.75)]",
          flipped && "lg:order-1",
        )}
      >
        <motion.div
          style={reduce ? undefined : { y: imageY }}
          className="absolute -inset-y-7 inset-x-0"
        >
          <Image
            src={chapter.image}
            alt={chapter.imageAlt}
            fill
            quality={90}
            sizes="(max-width: 1024px) 100vw, 46vw"
            className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]"
          />
        </motion.div>
        <span
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(155deg,rgba(17,17,17,0.15)_0%,rgba(17,17,17,0.72)_100%)]"
        />
        <span
          aria-hidden
          className="absolute inset-0 rounded-[26px] ring-1 ring-inset ring-white/20"
        />

        <span className="absolute right-6 top-6 grid h-[86px] w-[86px] place-items-center rounded-full border border-white/30 bg-white/10 text-center font-heading text-[15px] font-extrabold uppercase tracking-[0.08em] text-white backdrop-blur-md transition-transform duration-500 ease-out group-hover:scale-105">
          {chapter.stamp}
        </span>

        <p className="absolute bottom-6 left-6 max-w-[80%] font-heading text-[15px] font-bold leading-snug text-white md:text-[17px]">
          {chapter.title}
        </p>
      </motion.div>
    </motion.div>
  );
}
