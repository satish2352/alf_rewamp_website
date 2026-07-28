import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/common/reveal";

export function BharatMobilityBanner() {
  return (
    <section className="pt-12 md:pt-16">
      <div className="container">
        <Reveal>
          <div className="relative isolate overflow-hidden rounded-2xl bg-[radial-gradient(120%_130%_at_0%_0%,#E8202A_0%,#D71920_48%,#C4161D_100%)] shadow-[0_30px_60px_-38px_rgba(215,25,32,0.85)] md:min-h-[330px]">
            {/* Photo panel on the right — dissolves left into the red field */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-y-0 right-0 hidden w-[52%] md:block"
            >
              <Image
                src="/images/alf/wpf5a889c1.jpg"
                alt=""
                fill
                sizes="(max-width: 1320px) 52vw, 690px"
                className="object-cover"
              />
              {/* Brand tint over the photo */}
              <span className="absolute inset-0 bg-alf-red/45 mix-blend-multiply" />
              {/* Feathered edge so the photo melts into the panel */}
              <span className="absolute inset-0 bg-[linear-gradient(90deg,#D71920_0%,rgba(215,25,32,0.92)_26%,rgba(215,25,32,0.45)_58%,rgba(215,25,32,0.10)_100%)]" />
            </div>

            {/* Dot matrix, top-left */}
            <div
              aria-hidden
              className="alf-dotgrid-invert alf-mask-fade-r pointer-events-none absolute left-7 top-11 h-[88px] w-[104px] opacity-55 md:left-10 md:top-12"
            />

            {/* ── Content ──────────────────────────────────────── */}
            <div className="relative px-8 py-12 md:max-w-[56%] md:px-14 md:py-16">
              <h3 className="max-w-[16ch] text-balance text-[clamp(1.7rem,3.4vw,2.6rem)] font-extrabold leading-[1.12] tracking-[-0.035em] text-white">
                Visit us at the Bharat Mobility 2025
              </h3>

              <p className="mt-5 max-w-[34ch] text-[15px] leading-[1.75] text-white/85 md:text-base">
                At Delhi · 18–21 Jan&apos; 2025 · Hall No 1, Stall No B14
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Button
                  asChild
                  variant="ghost"
                  size="lg"
                  className="rounded-lg border-transparent bg-white text-alf-red shadow-[0_16px_32px_-18px_rgba(0,0,0,0.55)] hover:-translate-y-0.5 hover:border-transparent hover:bg-white hover:shadow-[0_22px_44px_-20px_rgba(0,0,0,0.65)]"
                >
                  <Link href="/contact-us">
                    Schedule a Meeting
                    <ArrowRight className="btn-arrow h-4 w-4" />
                  </Link>
                </Button>

                <Button
                  asChild
                  variant="ghost"
                  size="lg"
                  className="rounded-lg border-white/60 hover:-translate-y-0.5 hover:border-white hover:bg-white/12"
                >
                  <Link href="/products">
                    Explore Our Products
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
