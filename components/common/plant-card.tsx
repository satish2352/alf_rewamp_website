import Image from "next/image";
import type { Plant } from "@/types";

export function PlantCard({ plant }: { plant: Plant }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-alf-border bg-white transition-all duration-200 hover:-translate-y-1 hover:shadow-lift">
      <div className="relative aspect-[16/10] overflow-hidden bg-alf-surface">
        <span className="absolute left-4 top-4 z-10 rounded-full bg-alf-red px-3 py-1.5 font-heading text-[11px] font-bold uppercase tracking-[0.1em] text-white">
          {plant.shortName ?? plant.state}
        </span>
        <Image
          src={plant.image}
          alt={plant.name}
          fill
          quality={90}
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 33vw, 25vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/50" />
      </div>
      <div className="px-6 pb-7 pt-5">
        <h4 className="text-[19px] font-bold leading-tight">{plant.name}</h4>
        <div className="mt-1 font-heading text-[12px] font-semibold uppercase tracking-[0.08em] text-alf-red">
          {plant.city} · {plant.state}
        </div>
        <p className="mt-3 text-sm text-muted-foreground">{plant.capability}</p>
      </div>
    </article>
  );
}
