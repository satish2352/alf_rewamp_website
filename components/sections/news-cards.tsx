import { Reveal } from "@/components/common/reveal";
import { SectionHead } from "@/components/common/section-head";

export function NewsCards() {
  return (
    <section className="py-12 md:py-16">
      <div className="container">
        <SectionHead
          eyebrow="Latest News"
          title="Building India's Next Generation Mobility"
          align="left"
        />
        <Reveal>
          <div className="grid gap-5 md:grid-cols-2">
            <NewsCard tag="New Plant">
              <strong>ALF has setup and commissioned a new plant</strong> for
              Hot Stamped Parts at Khedcity near Pune.
            </NewsCard>
            <NewsCard tag="Expansion">
              <strong>ALF has commissioned 2 new Frame assembly plants</strong>{" "}
              at Talegaon and Nasik.
            </NewsCard>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function NewsCard({ tag, children }: { tag: string; children: React.ReactNode }) {
  return (
    <article className="flex items-start gap-5 rounded-2xl border border-alf-border bg-white p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-alf-red hover:shadow-soft">
      <span className="shrink-0 rounded-md bg-alf-red px-2.5 py-1 font-heading text-[11px] font-bold uppercase tracking-[0.12em] text-white">
        {tag}
      </span>
      <p className="m-0 text-base text-alf-text">{children}</p>
    </article>
  );
}
