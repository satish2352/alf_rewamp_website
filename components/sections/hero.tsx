"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Props = {
  eyebrow: string;
  title: React.ReactNode;
  lead: string;
  image?: string;
  images?: string[];
  video?: string;
  poster?: string;
  intervalMs?: number;
  ctaPrimary?: { label: string; href: string };
  ctaSecondary?: { label: string; href: string };
};

const EASE = [0.22, 1, 0.36, 1] as const;

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.02 } },
};

const rise: Variants = {
  hidden: { opacity: 0, y: 18, filter: "blur(6px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.6, ease: EASE },
  },
};

export function Hero({
  eyebrow,
  title,
  lead,
  image,
  images,
  video,
  poster,
  intervalMs = 1500,
  ctaPrimary,
  ctaSecondary,
}: Props) {
  const slides = images && images.length > 0 ? images : image ? [image] : [];
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (video || slides.length <= 1) return;
    const id = setInterval(() => {
      setActive((i) => (i + 1) % slides.length);
    }, intervalMs);
    return () => clearInterval(id);
  }, [video, slides.length, intervalMs]);

  return (
    <section className="relative isolate flex min-h-[620px] items-center justify-center overflow-hidden bg-alf-ink py-24 text-white md:min-h-[calc(100vh-99px)] md:py-28">
      {/* ── Layer 1 · Media ─────────────────────────────────────────── */}
      <div className="absolute inset-0 -z-30">
        {video ? (
          <video
            src={video}
            poster={poster}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden
            className="h-full w-full object-cover animate-hero-zoom"
          />
        ) : (
          slides.map((src, i) => (
            <Image
              key={src}
              src={src}
              alt=""
              fill
              priority={i === 0}
              quality={90}
              sizes="100vw"
              className={`object-cover animate-hero-zoom transition-opacity duration-700 ease-in-out ${
                i === active ? "opacity-100" : "opacity-0"
              }`}
            />
          ))
        )}
      </div>

      {/* ── Layer 2 · Cinematic grade + ambient light ───────────────── */}
      <div
        aria-hidden
        className="absolute inset-0 -z-20"
        style={{
          background:
            "linear-gradient(180deg, rgba(10,10,10,0.62) 0%, rgba(10,10,10,0.34) 34%, rgba(10,10,10,0.62) 72%, rgba(10,10,10,0.90) 100%), radial-gradient(90% 70% at 50% 50%, rgba(10,10,10,0.30) 0%, rgba(10,10,10,0.62) 100%)",
        }}
      />
      {/* Warm brand bloom, low-left */}
      <div
        aria-hidden
        className="absolute -bottom-48 -left-40 -z-20 h-[38rem] w-[38rem] rounded-full bg-[radial-gradient(circle,rgba(215,25,32,0.38)_0%,rgba(215,25,32,0.12)_44%,transparent_70%)] blur-2xl animate-alf-float"
      />
      {/* Cool counter-light, high-right */}
      <div
        aria-hidden
        className="absolute -top-40 right-[-12%] -z-20 h-[32rem] w-[32rem] rounded-full bg-[radial-gradient(circle,rgba(140,175,255,0.15)_0%,transparent_66%)] blur-3xl animate-alf-drift"
      />

      {/* ── Layer 3 · Texture, structure, vignette ──────────────────── */}
      <div
        aria-hidden
        className="alf-blueprint-center absolute inset-0 -z-10"
      />
      <div
        aria-hidden
        className="alf-noise absolute inset-0 -z-10 opacity-[0.15] mix-blend-overlay"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(125%_105%_at_50%_45%,transparent_30%,rgba(0,0,0,0.60)_100%)]"
      />

      {/* ── Layer 4 · Decorative engineering marks ──────────────────── */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-8 inset-y-24 -z-10 hidden lg:block xl:inset-x-12"
      >
        {/* Blueprint corner brackets */}
        <span className="absolute left-0 top-0 h-16 w-16 border-l border-t border-white/[0.16]" />
        <span className="absolute left-0 top-0 h-6 w-[2px] bg-alf-red/70" />
        <span className="absolute right-0 top-0 h-16 w-16 border-r border-t border-white/[0.16]" />
        <span className="absolute right-0 top-0 h-[2px] w-6 bg-alf-red/70" />
        <span className="absolute bottom-0 left-0 h-16 w-16 border-b border-l border-white/[0.16]" />
        <span className="absolute bottom-0 left-0 h-[2px] w-6 bg-alf-red/70" />
        <span className="absolute bottom-0 right-0 h-16 w-16 border-b border-r border-white/[0.16]" />
        <span className="absolute bottom-0 right-0 h-6 w-[2px] bg-alf-red/70" />
      </div>

      {/* ── Content ─────────────────────────────────────────────────── */}
      <div className="container relative">
        <motion.div
          variants={reduce ? undefined : container}
          initial={reduce ? false : "hidden"}
          animate={reduce ? undefined : "show"}
          className="mx-auto flex max-w-[58rem] flex-col items-center text-center"
        >
          <motion.span
            variants={rise}
            className="inline-flex items-center gap-2.5 rounded-full bg-[linear-gradient(135deg,#E8202A_0%,#D71920_50%,#9E1017_100%)] px-4 py-2 font-heading text-[12px] font-bold uppercase tracking-[0.18em] text-white shadow-[0_12px_28px_-14px_rgba(215,25,32,0.95),inset_0_1px_0_rgba(255,255,255,0.3)]"
          >
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
            </span>
            {eyebrow}
          </motion.span>

          <motion.h1
            variants={rise}
            className="mt-8 text-balance text-[clamp(2.75rem,7vw,5.5rem)] font-extrabold leading-[0.98] tracking-[-0.045em] text-white [text-shadow:0_20px_60px_rgba(0,0,0,0.55)]"
          >
            {title}
          </motion.h1>

          <motion.p
            variants={rise}
            className="mt-8 max-w-[62ch] text-pretty text-[clamp(16.5px,1.45vw,20px)] leading-[1.75] text-white/85 [text-shadow:0_2px_18px_rgba(0,0,0,0.6)]"
          >
            {lead}
          </motion.p>

          {(ctaPrimary || ctaSecondary) && (
            <motion.div
              variants={rise}
              className="mt-11 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:gap-4"
            >
              {ctaPrimary && (
                <Button
                  asChild
                  size="lg"
                  className="alf-btn-premium w-full border-0 hover:-translate-y-1 sm:w-auto"
                >
                  <Link href={ctaPrimary.href}>
                    {ctaPrimary.label}
                    <ArrowRight className="btn-arrow h-4 w-4" />
                  </Link>
                </Button>
              )}
              {ctaSecondary && (
                <Button
                  asChild
                  size="lg"
                  variant="ghost"
                  className="w-full border-white/30 bg-white/[0.07] backdrop-blur-md hover:-translate-y-1 hover:border-white/50 hover:bg-white/[0.16] hover:shadow-[0_18px_38px_-20px_rgba(255,255,255,0.55)] sm:w-auto"
                >
                  <Link href={ctaSecondary.href}>{ctaSecondary.label}</Link>
                </Button>
              )}
            </motion.div>
          )}

          {slides.length > 1 && (
            <motion.div
              variants={rise}
              aria-hidden
              className="mt-11 flex items-center justify-center gap-2"
            >
              {slides.map((src, i) => (
                <span
                  key={src}
                  className={cn(
                    "h-[3px] rounded-full transition-all duration-500 ease-out",
                    i === active
                      ? "w-10 bg-alf-red shadow-[0_0_12px_rgba(215,25,32,0.7)]"
                      : "w-4 bg-white/25",
                  )}
                />
              ))}
            </motion.div>
          )}
        </motion.div>
      </div>

      {/* Scroll cue rail */}
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center lg:flex"
      >
        <div className="relative h-16 w-px overflow-hidden bg-white/15">
          <span className="absolute inset-x-0 top-0 h-6 bg-gradient-to-b from-transparent via-alf-red to-transparent animate-alf-scroll-cue" />
        </div>
        <span className="mt-2.5 h-1.5 w-1.5 rounded-full bg-alf-red shadow-[0_0_12px_2px_rgba(215,25,32,0.55)]" />
      </div>

      {/* Premium edge separator into the next section */}
      <div
        aria-hidden
        className="alf-hairline pointer-events-none absolute inset-x-0 bottom-0 h-px"
      />
    </section>
  );
}
