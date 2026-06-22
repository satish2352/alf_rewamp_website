import { Reveal } from "@/components/common/reveal";

type Step = { num: string; title: string; desc: string };

type Props = {
  steps: Step[];
};

export function ProcessFlow({ steps }: Props) {
  return (
    <Reveal>
      <div className="relative grid grid-cols-1 gap-6 md:grid-cols-3 lg:grid-cols-5">
        {steps.map((s, i) => (
          <div key={s.num} className="relative px-4 py-6 text-center">
            {/* arrow connector between steps */}
            {i < steps.length - 1 && (
              <div
                aria-hidden
                className="pointer-events-none absolute right-[-12px] top-[58px] hidden h-[2px] w-5 items-center bg-alf-red lg:flex"
              >
                <span className="absolute -right-1 top-1/2 h-0 w-0 -translate-y-1/2 border-y-[6px] border-y-transparent border-l-[8px] border-l-alf-red" />
              </div>
            )}
            <div className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-full border-2 border-alf-red bg-white font-heading text-xl font-extrabold text-alf-red">
              {s.num}
            </div>
            <div className="mt-4 font-heading text-[15px] font-bold uppercase tracking-[0.06em] text-alf-ink">
              {s.title}
            </div>
            <p className="mt-1.5 text-[13px] text-muted-foreground">{s.desc}</p>
          </div>
        ))}
      </div>
    </Reveal>
  );
}
