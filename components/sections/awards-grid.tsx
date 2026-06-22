import Image from "next/image";
import { Reveal } from "@/components/common/reveal";
import { SectionHead } from "@/components/common/section-head";
import { awards } from "@/lib/data/awards";

export function AwardsGrid() {
  return (
    <section className="bg-alf-surface py-16 md:py-20">
      <div className="container">
        <SectionHead
          eyebrow="Awards & Recognition"
          title="Recognised Year After Year, By Those Who Matter Most"
          description="ALF has received awards from its customers regularly, with recognition across various fields of endeavour."
        />
        <Reveal>
          <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {awards.map((a) => (
              <article
                key={a.id}
                className="group flex h-full flex-col items-center rounded-2xl border border-alf-border bg-white p-5 text-center transition-all duration-200 hover:-translate-y-1 hover:border-alf-red hover:shadow-lift"
              >
                <div className="relative flex h-32 w-full items-center justify-center">
                  <Image
                    src={a.image}
                    alt={`${a.customer} ${a.year} · ${a.title}`}
                    fill
                    quality={95}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 20vw"
                    className="object-contain"
                  />
                </div>
                <div className="mt-4 flex items-center gap-2">
                  <span className="font-heading text-[12px] font-bold uppercase tracking-[0.14em] text-alf-red">
                    {a.customer}
                  </span>
                  <span className="text-alf-border">·</span>
                  <span className="font-heading text-[11px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                    {a.year}
                  </span>
                </div>
                <h4 className="mt-2 text-balance font-heading text-[14px] font-bold leading-snug text-alf-ink">
                  {a.title}
                </h4>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
