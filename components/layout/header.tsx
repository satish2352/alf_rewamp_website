"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { Button } from "@/components/ui/button";
import { AlfMark } from "@/components/icons/alf-mark";
import { navItems } from "@/lib/site-config";
import { cn } from "@/lib/utils";
import { MobileNav } from "./mobile-nav";

/** Shared spring for the sliding nav pills — snappy, never bouncy. */
const PILL = {
  type: "spring",
  stiffness: 450,
  damping: 40,
  mass: 0.7,
} as const;

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Cream band behind the floating island */}
      <div
        aria-hidden
        className={cn(
          "absolute inset-0 -z-10 transition-all duration-500 ease-out",
          scrolled
            ? "bg-alf-cream/95 shadow-[0_10px_30px_-22px_rgba(10,10,10,0.45)] backdrop-blur-xl backdrop-saturate-150"
            : "bg-alf-cream",
        )}
      >
        <span className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-alf-cream-border to-transparent" />
      </div>

      {/* Brand rail doubling as a reading-progress indicator */}
      <div
        aria-hidden
        className="relative h-[3px] w-full overflow-hidden bg-alf-ink/[0.06]"
      >
        <motion.div
          style={{ scaleX: progress }}
          className="h-full w-full origin-left bg-[linear-gradient(90deg,#8E0F14_0%,#D71920_38%,#FF5965_62%,#D71920_100%)]"
        />
      </div>

      <div
        className={cn(
          // Wider than the page container so the island reaches toward the edges
          "mx-auto w-full max-w-[1760px] px-4 transition-[padding] duration-500 ease-out sm:px-6 2xl:px-10",
          scrolled ? "py-2" : "py-3",
        )}
      >
        {/* ── Floating island · gradient border shell ─────────────── */}
        <div
          className={cn(
            "rounded-full p-px transition-all duration-500 ease-out",
            "bg-[linear-gradient(115deg,rgba(215,25,32,0.55)_0%,rgba(232,224,210,0.95)_22%,rgba(232,224,210,0.95)_72%,rgba(215,25,32,0.45)_100%)]",
            scrolled
              ? "shadow-[0_24px_54px_-28px_rgba(10,10,10,0.45),0_18px_50px_-14px_rgba(255,89,101,0.45),0_4px_16px_-4px_rgba(215,25,32,0.35)]"
              : "shadow-[0_18px_44px_-28px_rgba(10,10,10,0.4),0_16px_44px_-16px_rgba(255,89,101,0.38),0_4px_14px_-6px_rgba(215,25,32,0.28)]",
          )}
        >
          <div
            className={cn(
              "relative flex flex-nowrap items-center justify-between gap-3 rounded-full px-3.5 lg:pl-5 lg:pr-3.5 2xl:gap-5 2xl:pl-6",
              // Near-opaque so the red gradient shell reads only as a 1px edge
              "bg-white/95 backdrop-blur-2xl backdrop-saturate-[1.8]",
              "shadow-[inset_0_1px_0_rgba(255,255,255,0.95)]",
              "transition-[height,background-color] duration-500 ease-out",
              scrolled ? "h-[60px]" : "h-[70px]",
            )}
          >
            {/* Inset top highlight — gives the glass a lit edge */}
            <span
              aria-hidden
              className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent"
            />

            {/* Logo + hairline divider */}
            <div className="flex shrink-0 items-center gap-3 lg:gap-4">
              <Link
                href="/"
                aria-label="ALF Engineering home"
                className="rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alf-red/50 focus-visible:ring-offset-2"
              >
                <span
                  className={cn(
                    "block origin-left transition-transform duration-500 ease-out",
                    scrolled ? "scale-[0.9]" : "scale-100",
                  )}
                >
                  <AlfMark />
                </span>
              </Link>
              <span
                aria-hidden
                className="hidden h-9 w-px bg-gradient-to-b from-transparent via-alf-cream-border to-transparent xl:block"
              />
            </div>

            {/* Centred navigation with a sliding filled pill */}
            <nav
              aria-label="Primary"
              onMouseLeave={() => setHovered(null)}
              className="hidden min-w-0 flex-1 flex-nowrap items-center justify-center gap-0.5 xl:flex"
            >
              {navItems.map((item) => {
                const active = isActive(item.href);
                const isHovered = hovered === item.href;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onMouseEnter={() => setHovered(item.href)}
                    onFocus={() => setHovered(item.href)}
                    onBlur={() => setHovered(null)}
                    className={cn(
                      "relative whitespace-nowrap rounded-full px-2.5 py-2.5 font-heading text-[13px] font-semibold leading-none 2xl:px-3.5 2xl:text-[15px]",
                      "transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alf-red/45",
                      active
                        ? "text-white"
                        : "text-alf-text/80 hover:text-alf-ink",
                    )}
                  >
                    {active && (
                      <motion.span
                        aria-hidden
                        layoutId="alf-nav-active"
                        transition={reduce ? { duration: 0 } : PILL}
                        className="absolute inset-0 rounded-full bg-[linear-gradient(135deg,#E8202A_0%,#D71920_50%,#9E1017_100%)] shadow-[0_10px_22px_-10px_rgba(215,25,32,0.95),inset_0_1px_0_rgba(255,255,255,0.32)]"
                      />
                    )}
                    {!active && isHovered && (
                      <motion.span
                        aria-hidden
                        layoutId="alf-nav-hover"
                        transition={reduce ? { duration: 0 } : PILL}
                        className="absolute inset-0 rounded-full bg-alf-ink/[0.055] shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </Link>
                );
              })}
            </nav>

            <div className="flex shrink-0 items-center gap-2">
              <Button
                asChild
                className="alf-btn-premium hidden border-0 pr-2.5 hover:-translate-y-0.5 xl:inline-flex"
                size="md"
              >
                <Link href="/contact-us">
                  Get In Touch
                  <span
                    aria-hidden
                    className="ml-0.5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-white/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.4)]"
                  >
                    <ArrowRight className="btn-arrow h-3.5 w-3.5" />
                  </span>
                </Link>
              </Button>
              <MobileNav />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
