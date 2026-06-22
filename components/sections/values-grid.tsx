import { Reveal } from "@/components/common/reveal";
import { SectionHead } from "@/components/common/section-head";
import { values } from "@/lib/data/values";

export function ValuesGrid() {
  return (
    <section className="py-16 md:py-20">
      <div className="container">
        <SectionHead
          eyebrow="Our Values"
          title="The Principles That Build Our Frames"
        />
        <Reveal>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {values.map((v) => (
              <div
                key={v.id}
                className="flex gap-4 rounded-2xl border border-alf-border bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-alf-red"
              >
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-alf-red/10 font-heading font-extrabold text-alf-red">
                  {v.number}
                </span>
                <div>
                  <h4 className="text-lg">{v.title}</h4>
                  <p className="mt-1 text-[15px] text-muted-foreground">
                    {v.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
