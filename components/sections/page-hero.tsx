"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  CalendarDays,
  CircleDot,
  Cog,
  Factory,
  Gauge,
  Layers,
  Trophy,
  Users,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { Counter } from "@/components/common/counter";
import { RevealWords } from "@/components/common/reveal-words";
import { cn } from "@/lib/utils";

// Icons are resolved here by name — component references cannot cross the
// server/client boundary.
const iconMap: Record<string, LucideIcon> = {
  CalendarDays,
  CircleDot,
  Cog,
  Factory,
  Gauge,
  Layers,
  Trophy,
  Users,
  Zap,
};

export type HeroStat = {
  icon: keyof typeof iconMap;
  value: number;
  suffix?: string;
  /* Years and the like must not pick up a thousands separator */
  plain?: boolean;
  label: string;
};

type Crumb = { label: string; href?: string };

type Props = {
  crumbs: Crumb[];
  /* Heading splits into an ink line and a brand-gradient line */
  titleTop: string;
  titleAccent: string;
  lead: string;
  image?: string;
  stats?: HeroStat[];
  /* Anchor the scroll cue jumps to */
  scrollTo?: string;
};

export function PageHero({
  crumbs,
  titleTop,
  titleAccent,
  lead,
  image = "/images/alf/wpf5a889c1.jpg",
  stats,
  scrollTo,
}: Props) {
  const reduce = useReducedMotion();

  return (
    <section
      className={cn(
        "relative isolate flex items-center overflow-hidden bg-[#0B0B0C] text-white",
        "min-h-[640px] lg:min-h-[92vh]",
      )}
    >
      {/* ── Background stack ─────────────────────────────── */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-20 lg:left-[42%] lg:[clip-path:polygon(14%_0,100%_0,100%_100%,0_100%)]"
      >
        <motion.div
          initial={reduce ? false : { scale: 1.12 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.8, ease: "easeOut" }}
          className="relative h-full w-full"
        >
          <Image
            src={image}
            alt=""
            fill
            priority
            quality={92}
            sizes="100vw"
            className="object-cover opacity-70 grayscale-[0.35]"
          />
        </motion.div>
        <span className="absolute inset-0 bg-[linear-gradient(100deg,#0B0B0C_0%,rgba(11,11,12,0.94)_34%,rgba(11,11,12,0.55)_60%,rgba(11,11,12,0.82)_100%)]" />
      </div>

      {/* Ambient glows */}
      <span
        aria-hidden
        className="hidden md:block animate-alf-drift pointer-events-none absolute -left-40 top-1/3 -z-10 h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,rgba(227,30,36,0.20)_0%,transparent_68%)] blur-3xl"
      />
      <span
        aria-hidden
        className="hidden md:block animate-alf-float pointer-events-none absolute -right-32 -top-24 -z-10 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle,rgba(227,30,36,0.16)_0%,transparent_66%)] blur-3xl"
      />
      {/* Engineering grid + blueprint hairline */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.045)_1px,transparent_1px)] bg-[length:72px_72px] [mask-image:radial-gradient(75%_65%_at_25%_50%,black,transparent)]"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-[8%] -z-10 hidden w-px bg-gradient-to-b from-transparent via-white/12 to-transparent lg:block"
      />
      {/* Film grain */}
      <span
        aria-hidden
        className="alf-noise pointer-events-none absolute inset-0 -z-10 opacity-[0.16] mix-blend-overlay"
      />

      {/* ── Content ──────────────────────────────────────── */}
      <div className="container relative py-24 lg:py-28">
        <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
          <div>
            {/* Breadcrumb */}
            <motion.nav
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              aria-label="Breadcrumb"
              className="flex items-center gap-3 font-heading text-[12px] font-bold uppercase tracking-[0.22em] text-white/45"
            >
              {crumbs.map((crumb, i) => (
                <span key={crumb.label} className="flex items-center gap-3">
                  {i > 0 && (
                    <span aria-hidden className="h-px w-5 bg-white/25" />
                  )}
                  {crumb.href ? (
                    <Link
                      href={crumb.href}
                      className="transition-colors hover:text-white"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-white/80">{crumb.label}</span>
                  )}
                </span>
              ))}
            </motion.nav>

            {/* Heading — split-text reveal */}
            <h1 className="mt-8 text-[clamp(2.75rem,6.2vw,5.25rem)] font-extrabold leading-[1.02] tracking-[-0.04em]">
              <RevealWords
                segments={[
                  { text: titleTop, className: "text-white" },
                  {
                    text: titleAccent,
                    className:
                      "bg-[linear-gradient(100deg,#FF5965_0%,#E31E24_45%,#B11217_100%)] bg-clip-text text-transparent",
                  },
                ]}
                stagger={0.06}
              />
            </h1>

            <motion.p
              initial={reduce ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.45 }}
              className="mt-7 max-w-[550px] text-[17px] leading-[1.75] text-white/65 md:text-[20px]"
            >
              {lead}
            </motion.p>

            {/* Statistics */}
            {stats?.length ? (
              <motion.dl
                initial={reduce ? false : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut", delay: 0.6 }}
                className={cn(
                  "mt-12 grid grid-cols-2 gap-y-8",
                  stats.length >= 4 ? "sm:grid-cols-4" : "sm:grid-cols-3",
                )}
              >
                {stats.map((stat, i) => {
                  const Icon = iconMap[stat.icon] ?? Cog;
                  return (
                    <div
                      key={stat.label}
                      className={cn(
                        "group relative px-1 sm:px-5",
                        i > 0 ? "sm:border-l sm:border-white/12" : "sm:pl-0",
                      )}
                    >
                      <span className="grid h-11 w-11 place-items-center rounded-full border border-[#E31E24]/45 text-[#FF5965] transition-all duration-500 ease-out group-hover:border-[#E31E24] group-hover:bg-[#E31E24]/15 group-hover:shadow-[0_0_26px_rgba(227,30,36,0.55)]">
                        <Icon className="h-[18px] w-[18px]" strokeWidth={2} />
                      </span>
                      <dd className="mt-4 font-heading text-[26px] font-extrabold leading-none tracking-[-0.03em] text-[#FF3F48] md:text-[30px]">
                        <Counter
                          to={stat.value}
                          suffix={stat.suffix}
                          plain={stat.plain}
                        />
                      </dd>
                      <dt className="mt-2 font-heading text-[12px] font-semibold leading-tight text-white/55">
                        {stat.label}
                      </dt>
                    </div>
                  );
                })}
              </motion.dl>
            ) : null}
          </div>

          {/* Floating seal, sitting over the visual zone */}
          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.5 }}
            className="relative hidden justify-end lg:flex"
          >
            <div className="relative grid h-[240px] w-[240px] place-items-center xl:h-[280px] xl:w-[280px]">
              <span
                aria-hidden
                className="absolute inset-0 animate-[spin_22s_linear_infinite] rounded-full border border-dashed border-[#E31E24]/45 motion-reduce:animate-none"
              />
              <span
                aria-hidden
                className="absolute inset-[14px] animate-[spin_16s_linear_infinite_reverse] rounded-full border border-[#E31E24]/25 motion-reduce:animate-none"
              />
              <span
                aria-hidden
                className="absolute inset-[26px] rounded-full bg-[conic-gradient(from_0deg,transparent_0deg,rgba(227,30,36,0.55)_80deg,transparent_190deg)] blur-[1px]"
              />
              <span
                aria-hidden
                className="absolute inset-[30px] rounded-full bg-[#0B0B0C]"
              />
              <span
                aria-hidden
                className="absolute inset-[30px] animate-pulse rounded-full shadow-[inset_0_0_40px_rgba(227,30,36,0.35)]"
              />
              <p className="relative px-10 text-center font-heading text-[15px] font-bold uppercase leading-[1.6] tracking-[0.06em] text-white">
                Built for <span className="text-[#FF3F48]">strength.</span>{" "}
                Engineered to last.
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      {scrollTo ? (
        <motion.a
          href={`#${scrollTo}`}
          aria-label="Scroll to next section"
          initial={reduce ? false : { opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 1 }}
          className="absolute bottom-0 left-1/2 z-10 grid h-14 w-14 -translate-x-1/2 translate-y-1/2 place-items-center rounded-full bg-[linear-gradient(140deg,#E31E24_0%,#B11217_100%)] text-white shadow-[0_18px_40px_-12px_rgba(227,30,36,0.9)] transition-transform duration-300 hover:scale-110"
        >
          <span
            aria-hidden
            className="absolute inset-0 animate-[ping_2.4s_cubic-bezier(0,0,0.2,1)_infinite] rounded-full bg-[#E31E24]/40 motion-reduce:hidden"
          />
          <ArrowDown className="relative h-5 w-5 animate-bounce motion-reduce:animate-none" />
        </motion.a>
      ) : null}
    </section>
  );
}
