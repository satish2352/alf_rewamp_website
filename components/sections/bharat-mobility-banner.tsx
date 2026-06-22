import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/common/reveal";

export function BharatMobilityBanner() {
  return (
    <section className="pt-10 md:pt-12">
      <div className="container">
        <Reveal>
          <div className="relative flex flex-col items-start justify-between gap-5 overflow-hidden rounded-2xl bg-gradient-to-br from-alf-red to-[#8E0F14] p-7 text-white md:flex-row md:items-center md:p-10">
            <div
              aria-hidden
              className="absolute -right-32 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-white/10"
            />
            <div className="relative">
              <span className="inline-block rounded-full bg-white/20 px-3 py-1.5 font-heading text-[11px] font-bold uppercase tracking-[0.14em] text-white">
                Live · Industry Event
              </span>
              <h3 className="mt-3 max-w-[24ch] text-white">
                Visit us at the Bharat Mobility 2025
              </h3>
              <p className="mt-2 text-white/90">
                At Delhi · 18–21 Jan&apos; 2025 · Hall No 1, Stall No B14
              </p>
            </div>
            <Button
              asChild
              variant="ghost"
              className="relative border-white/40 bg-white/15"
            >
              <Link href="/contact-us">
                Schedule a Meeting
                <ArrowRight className="btn-arrow h-4 w-4" />
              </Link>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
