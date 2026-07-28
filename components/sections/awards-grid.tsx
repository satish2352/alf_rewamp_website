import Image from "next/image";
import { Reveal } from "@/components/common/reveal";
import { SectionHead } from "@/components/common/section-head";
import { awards } from "@/lib/data/awards";
import type { Award } from "@/types";
import { cn } from "@/lib/utils";

// Dealt round-robin so each column keeps a mix of customers and years
const columns: Award[][] = [[], [], []];
awards.forEach((award, i) => columns[i % 3].push(award));

// Per-column rhythm: outer columns rise, the middle one falls
const rails = [
  { animation: "animate-alf-marquee-y", duration: "[animation-duration:40s]" },
  {
    animation: "animate-alf-marquee-y-reverse",
    duration: "[animation-duration:34s]",
  },
  { animation: "animate-alf-marquee-y", duration: "[animation-duration:46s]" },
];

export function AwardsGrid() {
  return (
    <section className="relative isolate overflow-hidden bg-alf-surface py-16 md:py-20">
      {/* Faint engineering grid behind everything */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(rgba(10,10,10,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(10,10,10,0.035)_1px,transparent_1px)] bg-[length:56px_56px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(55%_45%_at_15%_35%,rgba(215,25,32,0.07)_0%,transparent_72%)]"
      />

      <div className="container">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          {/* Left — the pitch */}
          <SectionHead
            eyebrow="Awards & Recognition"
            title="Recognised Year After Year, By Those Who Matter Most"
            description="ALF has received awards from its customers regularly, with recognition across various fields of endeavour."
            align="left"
            className="mb-0 max-w-none"
          />

          {/* Right — three columns drifting past each other */}
          <Reveal delay={0.1}>
            <div
              className={cn(
                "hidden h-[600px] grid-cols-3 gap-4 lg:grid",
                "[mask-image:linear-gradient(180deg,transparent_0%,black_11%,black_89%,transparent_100%)]",
                "[-webkit-mask-image:linear-gradient(180deg,transparent_0%,black_11%,black_89%,transparent_100%)]",
              )}
            >
              {columns.map((column, c) => (
                <div key={c} className="group relative overflow-hidden">
                  <div
                    className={cn(
                      "flex flex-col gap-4 will-change-transform",
                      "group-hover:[animation-play-state:paused] motion-reduce:animate-none",
                      rails[c].animation,
                      rails[c].duration,
                      c === 1 && "-mt-16",
                    )}
                  >
                    {[...column, ...column].map((award, i) => (
                      <AwardCard
                        key={`${award.id}-${i}`}
                        award={award}
                        duplicate={i >= column.length}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Below lg the rails give way to a plain grid */}
          <Reveal delay={0.1} className="lg:hidden">
            <div className="grid gap-4 sm:grid-cols-2">
              {awards.map((award) => (
                <AwardCard key={award.id} award={award} />
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function AwardCard({
  award,
  duplicate = false,
}: {
  award: Award;
  duplicate?: boolean;
}) {
  return (
    <article
      aria-hidden={duplicate}
      className="group/card shrink-0 rounded-2xl border border-alf-border bg-white p-4 text-center shadow-[0_10px_30px_-24px_rgba(15,23,42,0.6)] transition-all duration-300 ease-out hover:-translate-y-1 hover:border-alf-red hover:shadow-[0_20px_40px_-24px_rgba(215,25,32,0.6)]"
    >
      <div className="relative h-24 w-full">
        <Image
          src={award.image}
          alt={
            duplicate ? "" : `${award.customer} ${award.year} · ${award.title}`
          }
          fill
          quality={95}
          sizes="(max-width: 1024px) 45vw, 220px"
          className="object-contain transition-transform duration-500 ease-out group-hover/card:scale-105"
        />
      </div>

      <div className="mt-3 flex items-center justify-center gap-1.5">
        <span className="font-heading text-[11px] font-bold uppercase tracking-[0.12em] text-alf-red">
          {award.customer}
        </span>
        <span className="text-alf-border">·</span>
        <span className="font-heading text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
          {award.year}
        </span>
      </div>

      <h4 className="mt-1.5 text-balance font-heading text-[13px] font-bold leading-snug text-alf-ink">
        {award.title}
      </h4>
    </article>
  );
}
