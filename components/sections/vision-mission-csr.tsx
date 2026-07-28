import { Eye, Target, Heart } from "lucide-react";
import { Reveal } from "@/components/common/reveal";
import { SectionHead } from "@/components/common/section-head";
import { CsrPolicyDialog } from "@/components/sections/csr-policy-dialog";
import { vision, mission, csr } from "@/lib/data/values";

export function VisionMissionCSR() {
  return (
    <section className="bg-alf-ink py-16 text-white md:py-20">
      <div className="container">
        <SectionHead
          eyebrow="Vision · Mission · CSR"
          title="Driven By Purpose. Defined By People."
          invert
        />
        <Reveal>
          <div className="grid gap-6 md:grid-cols-3">
            <Card
              icon={<Eye className="h-7 w-7" />}
              label={vision.label}
              body={vision.body}
            />
            <Card
              icon={<Target className="h-7 w-7" />}
              label={mission.label}
              body={mission.body}
            />
            <Card
              icon={<Heart className="h-7 w-7" />}
              label={csr.label}
              body={csr.body}
              cta
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Card({
  icon,
  label,
  body,
  cta,
}: {
  icon: React.ReactNode;
  label: string;
  body: string;
  cta?: boolean;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#141414] p-8 transition-colors hover:border-alf-red/40">
      <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-alf-red/15 text-alf-red">
        {icon}
      </div>
      <h3 className="mt-6 text-white">{label}</h3>
      <p className="mt-3 text-[15px] leading-relaxed text-white/70">{body}</p>
      {cta && <CsrPolicyDialog />}
    </div>
  );
}
