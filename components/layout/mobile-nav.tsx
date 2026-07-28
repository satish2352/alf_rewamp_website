"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, ChevronRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { navItems } from "@/lib/site-config";
import { cn } from "@/lib/utils";
import { lockScroll, unlockScroll } from "@/lib/lenis";

export function MobileNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  // Radix locks the body, but Lenis drives its own loop — stop it too
  useEffect(() => {
    if (open) lockScroll();
    else unlockScroll();
    return () => unlockScroll();
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <button
          aria-label="Open menu"
          className={cn(
            "group relative inline-flex h-12 w-12 items-center justify-center rounded-full xl:hidden",
            "border border-alf-cream-border bg-white/70 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur",
            "transition-all duration-300 hover:border-alf-red/40 hover:shadow-[0_10px_24px_-14px_rgba(215,25,32,0.8)]",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alf-red/45 focus-visible:ring-offset-2",
          )}
        >
          <span className="relative block h-[14px] w-[20px]">
            <span
              className={cn(
                "absolute left-0 h-[2px] rounded-full bg-alf-ink transition-all duration-300 ease-out",
                open ? "top-[6px] w-full rotate-45" : "top-0 w-full",
              )}
            />
            <span
              className={cn(
                "absolute left-0 top-[6px] h-[2px] rounded-full bg-alf-red transition-all duration-300 ease-out",
                open ? "w-0 opacity-0" : "w-[13px] group-hover:w-full",
              )}
            />
            <span
              className={cn(
                "absolute left-0 h-[2px] rounded-full bg-alf-ink transition-all duration-300 ease-out",
                open ? "top-[6px] w-full -rotate-45" : "top-[12px] w-full",
              )}
            />
          </span>
        </button>
      </SheetTrigger>

      <SheetContent
        side="right"
        className={cn(
          "w-full border-l-0 bg-white p-0 sm:max-w-md",
          "[&>button]:right-6 [&>button]:top-6 [&>button]:z-20 [&>button]:rounded-full [&>button]:p-2 [&>button]:text-alf-ink [&>button]:transition-colors [&>button]:hover:bg-alf-surface",
        )}
      >
        <SheetTitle className="sr-only">Site navigation</SheetTitle>

        {/* Ambient brand wash behind the panel */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(90%_50%_at_100%_0%,rgba(215,25,32,0.10)_0%,transparent_62%),radial-gradient(80%_45%_at_0%_100%,rgba(10,10,10,0.06)_0%,transparent_60%)]"
        />

        <div className="relative flex h-full flex-col">
          <div className="relative border-b border-alf-border px-6 py-6">
            <div className="font-heading text-[28px] font-extrabold leading-none tracking-[-0.04em] text-alf-red">
              ALF
            </div>
            <div className="mt-1.5 font-heading text-[10px] font-bold uppercase tracking-[0.18em] text-alf-text">
              Engineering Pvt Ltd
            </div>
            <span
              aria-hidden
              className="alf-hairline absolute inset-x-6 bottom-[-1px] h-[2px] rounded-full"
            />
          </div>

          <nav className="flex-1 overflow-y-auto px-3 py-4">
            {navItems.map((item, i) => {
              const active = isActive(item.href);
              return (
                <motion.div
                  key={item.href}
                  initial={reduce ? false : { opacity: 0, x: 18 }}
                  animate={reduce ? undefined : { opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.45,
                    ease: [0.22, 1, 0.36, 1],
                    delay: 0.06 + i * 0.045,
                  }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "group/item relative flex items-center justify-between overflow-hidden rounded-xl px-4 py-3.5",
                      "font-heading text-[16px] font-semibold transition-all duration-300",
                      active
                        ? "bg-[linear-gradient(100deg,rgba(215,25,32,0.12)_0%,rgba(215,25,32,0.03)_100%)] text-alf-red"
                        : "text-alf-text hover:bg-alf-surface hover:pl-6",
                    )}
                  >
                    {active && (
                      <span
                        aria-hidden
                        className="absolute inset-y-2 left-0 w-[3px] rounded-full bg-alf-red"
                      />
                    )}
                    <span className="relative">{item.label}</span>
                    <ChevronRight
                      aria-hidden
                      className={cn(
                        "h-4 w-4 transition-all duration-300",
                        active
                          ? "text-alf-red opacity-100"
                          : "-translate-x-1 text-alf-text/40 opacity-0 group-hover/item:translate-x-0 group-hover/item:opacity-100",
                      )}
                    />
                  </Link>
                </motion.div>
              );
            })}
          </nav>

          <div className="border-t border-alf-border bg-white/70 p-5 backdrop-blur">
            <Button
              asChild
              className="alf-btn-premium w-full border-0"
              size="lg"
            >
              <Link href="/contact-us" onClick={() => setOpen(false)}>
                Get In Touch
                <ArrowRight className="btn-arrow h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
