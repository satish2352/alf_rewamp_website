"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AlfMark } from "@/components/icons/alf-mark";
import { navItems } from "@/lib/site-config";
import { cn } from "@/lib/utils";
import { MobileNav } from "./mobile-nav";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-200",
        "bg-white/90 backdrop-blur-md backdrop-saturate-150 border-b border-alf-border/70",
        scrolled && "shadow-soft"
      )}
    >
      <div className="container">
        <div className="flex h-[76px] items-center justify-between gap-6">
          <Link href="/" aria-label="ALF Engineering home">
            <AlfMark />
          </Link>

          <nav
            aria-label="Primary"
            className="hidden xl:flex items-center gap-1"
          >
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative px-4 py-2.5 font-heading text-[14px] font-semibold transition-colors",
                  isActive(item.href)
                    ? "text-alf-red"
                    : "text-alf-text hover:text-alf-red"
                )}
              >
                {item.label}
                {isActive(item.href) && (
                  <span className="absolute inset-x-4 bottom-1 h-[2px] rounded-full bg-alf-red" />
                )}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Button asChild className="hidden xl:inline-flex" size="md">
              <Link href="/contact-us">
                Get In Touch
                <ArrowRight className="btn-arrow h-4 w-4" />
              </Link>
            </Button>
            <MobileNav />
          </div>
        </div>
      </div>
    </header>
  );
}
