"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, ArrowRight } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { navItems } from "@/lib/site-config";
import { cn } from "@/lib/utils";

export function MobileNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <button
          aria-label="Open menu"
          className="inline-flex xl:hidden h-11 w-11 items-center justify-center rounded-lg hover:bg-alf-surface transition-colors"
        >
          <Menu className="h-6 w-6 text-alf-text" />
        </button>
      </SheetTrigger>
      <SheetContent side="right" className="w-full sm:max-w-md p-0">
        <SheetTitle className="sr-only">Site navigation</SheetTitle>
        <div className="flex h-full flex-col">
          <div className="border-b border-alf-border px-6 py-5">
            <div className="font-heading text-[28px] font-extrabold leading-none tracking-[-0.04em] text-alf-red">
              ALF
            </div>
            <div className="mt-1 font-heading text-[10px] font-bold uppercase tracking-[0.18em] text-alf-text">
              Engineering Pvt Ltd
            </div>
          </div>
          <nav className="flex-1 overflow-y-auto px-3 py-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "block rounded-lg px-4 py-3.5 font-heading text-[16px] font-semibold transition-colors",
                  isActive(item.href)
                    ? "bg-alf-red/10 text-alf-red"
                    : "text-alf-text hover:bg-alf-surface"
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="border-t border-alf-border p-5">
            <Button asChild className="w-full" size="lg">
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
