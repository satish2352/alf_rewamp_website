import Image from "next/image";
import { Reveal } from "@/components/common/reveal";

export function OverviewSplit() {
  return (
    <section className="bg-alf-surface py-16 md:py-20">
      <div className="container">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
          <Reveal>
            <div className="eyebrow">Who We Are</div>
            <h2 className="mt-4">
              India&apos;s Indigenous Leader in Chassis &amp; Hydroformed Components
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              ALF Engineering Pvt Ltd is a leading OE manufacturer of automotive
              chassis, with a Hydroforming facility operational at Nasik,
              supported by a design centre dedicated to chassis design and
              development.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              ALF also manufactures and supplies assemblies and parts for
              suspensions — both Front and Rear — including cradles, control
              arms and links. In recent years more companies have come to accept
              the competence and commitment of ALF to develop critical
              Hydroformed components and assemblies for chassis and suspension.
            </p>

            <h4 className="mt-8">Operations</h4>
            <p className="mt-2 text-lg text-muted-foreground">
              ALF manufactures chassis and assemblies for Pickups · SUVs · MPVs
              · LCVs · SCVs · 3-Wheelers.
            </p>

            <h4 className="mt-6">Core Strengths &amp; Proven Competencies</h4>
            <ul className="mt-3 space-y-2.5">
              {[
                "Child Part preparation — Press Shop, CNC Bending, Hydroforming, Lasercutting, Hot Forming",
                "Robotic & Manual Assembly operations",
                "Surface Coating — ACC & CED",
              ].map((item) => (
                <li key={item} className="flex gap-3 text-[16px] text-alf-text">
                  <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-alf-red" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image
                src="/images/alf/wp9616411c_05.jpg"
                alt="Robotic welding line for automotive chassis"
                fill
                quality={90}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
