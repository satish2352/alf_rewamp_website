import {
  Layers,
  Zap,
  CircleDot,
  Cpu,
  Spline,
  Flame,
  Paintbrush,
  Wrench,
  Box,
  type LucideIcon,
} from "lucide-react";
import { Reveal } from "@/components/common/reveal";
import { SectionHead } from "@/components/common/section-head";
import { competencies } from "@/lib/data/competencies";
import type { Competency } from "@/types";

const iconMap: Record<string, LucideIcon> = {
  Layers,
  Zap,
  CircleDot,
  Cpu,
  Spline,
  Flame,
  Paintbrush,
  Wrench,
};

export function ManufacturingCompetencies() {
  return (
    <section className="relative isolate overflow-hidden bg-alf-surface py-16 md:py-20">
      {/* Ambient brand wash */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_45%_at_50%_0%,rgba(215,25,32,0.06)_0%,transparent_70%)]"
      />

      <div className="container">
        <SectionHead
          eyebrow="Manufacturing Competencies"
          title="End-to-End Capabilities Under One Roof"
          description="From child part preparation to final assembly and surface coating — engineered with world-class equipment."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {competencies.map((c, i) => (
            <Reveal key={c.id} delay={i * 0.07} className="h-full">
              <CompetencyCard competency={c} index={i + 1} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function CompetencyCard({
  competency,
  index,
}: {
  competency: Competency;
  index: number;
}) {
  const Icon = iconMap[competency.icon] ?? Box;

  return (
    /* Gradient hairline shell — brand red bleeding into amber */
    <div className="group h-full rounded-[24px] bg-[linear-gradient(150deg,rgba(232,32,42,0.55)_0%,rgba(255,194,74,0.45)_42%,rgba(229,231,235,0.9)_100%)] p-px transition-transform duration-500 ease-out hover:-translate-y-2">
      <article className="relative isolate flex h-full flex-col overflow-hidden rounded-[23px] bg-white p-7 shadow-[0_16px_40px_-28px_rgba(15,23,42,0.55)] transition-shadow duration-500 ease-out group-hover:shadow-[0_34px_66px_-28px_rgba(215,25,32,0.6)]">
        {/* Brand fill that rises from the base on hover */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 origin-bottom scale-y-0 bg-[linear-gradient(158deg,#E8202A_0%,#C4161D_46%,#8E0F14_100%)] transition-transform duration-[650ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100"
        />
        {/* Warm bloom behind the icon, clears once the card fills */}
        <span
          aria-hidden
          className="pointer-events-none absolute -left-12 -top-16 -z-10 h-44 w-44 rounded-full bg-[radial-gradient(circle,rgba(232,32,42,0.16)_0%,rgba(255,194,74,0.10)_45%,transparent_72%)] blur-xl transition-opacity duration-500 group-hover:opacity-0"
        />
        {/* Blueprint hatch in the lower corner */}
        <span
          aria-hidden
          className="alf-mask-br pointer-events-none absolute -bottom-2 -right-2 -z-10 h-28 w-28 bg-[repeating-linear-gradient(135deg,rgba(215,25,32,0.14)_0px,rgba(215,25,32,0.14)_1px,transparent_1px,transparent_7px)] transition-opacity duration-500 group-hover:opacity-0"
        />

        {/* Header — lit icon tile paired with a folio chip */}
        <div className="relative flex items-start justify-between gap-3">
          <span className="grid h-14 w-14 place-items-center rounded-[18px] bg-[linear-gradient(140deg,#E8202A_0%,#B0141A_100%)] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_16px_28px_-14px_rgba(232,32,42,0.95)] transition-all duration-500 ease-out group-hover:-rotate-6 group-hover:scale-105 group-hover:bg-white group-hover:bg-none group-hover:text-alf-red">
            <Icon className="h-7 w-7" strokeWidth={1.9} />
          </span>

          <span
            aria-hidden
            className="rounded-full border border-alf-border px-2.5 py-1 font-heading text-[11px] font-bold tracking-[0.08em] text-alf-text/40 transition-colors duration-500 ease-out group-hover:border-white/35 group-hover:text-white/75"
          >
            {String(index).padStart(2, "0")}
          </span>
        </div>

        <h3 className="relative mt-7 text-[19px] leading-[1.3] transition-colors duration-500 ease-out group-hover:text-white">
          {competency.title}
        </h3>

        {/* Accent rule under the title — stretches and whitens on hover */}
        <span
          aria-hidden
          className="relative mt-3.5 block h-[3px] w-9 rounded-full bg-[linear-gradient(90deg,#E8202A_0%,#FFC24A_100%)] transition-all duration-500 ease-out group-hover:w-16 group-hover:bg-white group-hover:bg-none"
        />

        <p className="relative mt-4 text-[15px] leading-[1.7] text-muted-foreground transition-colors duration-500 ease-out group-hover:text-white/80">
          {competency.description}
        </p>

        {/* Base rail — draws across as the card lights up */}
        <span
          aria-hidden
          className="absolute bottom-0 left-0 h-[3px] w-0 bg-white/45 transition-[width] duration-[650ms] ease-out group-hover:w-full"
        />
      </article>
    </div>
  );
}
