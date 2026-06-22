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
    <section className="bg-alf-surface py-16 md:py-20">
      <div className="container">
        <SectionHead
          eyebrow="Manufacturing Competencies"
          title="End-to-End Capabilities Under One Roof"
          description="From child part preparation to final assembly and surface coating — engineered with world-class equipment."
        />
        <Reveal>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {competencies.map((c) => {
              const Icon = iconMap[c.icon] ?? Box;
              return (
                <div
                  key={c.id}
                  className="group rounded-2xl border border-alf-border bg-white p-8 transition-all duration-200 hover:-translate-y-1 hover:border-transparent hover:shadow-lift"
                >
                  <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-alf-red/10 text-alf-red transition-colors group-hover:bg-alf-red group-hover:text-white">
                    <Icon className="h-7 w-7" />
                  </div>
                  <h3 className="mt-6 text-xl">{c.title}</h3>
                  <p className="mt-3 text-[15px] text-muted-foreground">
                    {c.description}
                  </p>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
