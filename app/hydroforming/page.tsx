import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/sections/page-hero";
import { SplitSection } from "@/components/sections/split-section";
import { ProcessFlow } from "@/components/sections/process-flow";
import { CtaStrip } from "@/components/sections/cta-strip";
import { SectionHead } from "@/components/common/section-head";
import { Reveal } from "@/components/common/reveal";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Target,
  Activity,
  PenTool,
  CheckCircle2,
  Cog,
  Users,
  Shield,
  Feather,
  Hexagon,
  TrendingUp,
  Award,
  Gauge,
} from "lucide-react";
import { hydroformedComponents } from "@/lib/data/products";

export const metadata: Metadata = {
  title: "Hydroforming — 7 Presses · 1000T to 5000T · End-to-End Solutions",
  description:
    "ALF Engineering operates 7 hydroforming presses (1000T, 1500T, 3000T ×2, 3500T ×2, 5000T) with in-house design at Nasik. Trailing Arms, Cradles, Cross/Side Members, Roof Rails.",
};

const presses = [
  { ton: "1000T", count: "×1" },
  { ton: "1500T", count: "×1" },
  { ton: "3000T", count: "×2" },
  { ton: "3500T", count: "×2" },
  { ton: "5000T", count: "×1" },
  { ton: "7", count: "Total Presses · Pan-India" },
];

export default function HydroformingPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Hydroforming" }]}
        titleTop="Hydroforming"
        titleAccent="Technology"
        lead="ALF has state-of-the-art hydroforming facilities to engineer and develop complex, high strength and lightweight tubular components — for chassis, suspension and beyond."
        stats={[
          { icon: "CircleDot", value: 7, label: "Hydroforming Presses" },
          {
            icon: "Gauge",
            value: 5000,
            plain: true,
            suffix: "T",
            label: "Maximum Press Capacity",
          },
          {
            icon: "Layers",
            value: 150,
            suffix: "+",
            label: "Chassis Variants",
          },
        ]}
      />

      {/* Chassis experience + table */}
      <section className="py-16 md:py-20">
        <div className="container">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
            <Reveal>
              <div className="eyebrow">Manufacturing Expertise</div>
              <h2 className="mt-4">
                150+ Chassis Variants. Every Type of Construction.
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
                ALF Engineering has integrated facilities for the manufacture
                and assembly of chassis frames. All required{" "}
                <strong>fixturing &amp; Tooling</strong> is also developed and
                produced in house. Currently about{" "}
                <strong>150 variants of chassis</strong> are part of the
                manufacturing mix.
              </p>
              <p className="mt-4 italic text-muted-foreground">
                ALF has experience in Manufacturing all Chassis Designs.
              </p>

              <div className="mt-6 overflow-x-auto rounded-xl border border-alf-border bg-white">
                <table className="w-full min-w-[420px] text-[15px]">
                  <thead>
                    <tr className="bg-alf-surface">
                      <th className="px-5 py-3.5 text-left font-heading text-[13px] font-bold uppercase tracking-[0.06em] text-alf-ink">
                        Type of Construction
                      </th>
                      <th className="px-5 py-3.5 text-left font-heading text-[13px] font-bold uppercase tracking-[0.06em] text-alf-ink">
                        Vehicle Platforms
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ["Tubular", "SUV, Pickup"],
                      ["C-in-C", "MPV, SUV, LCV"],
                      ["Hydroformed", "SUV, LCV"],
                      ["'C' Channel", "LCV"],
                    ].map(([a, b]) => (
                      <tr key={a} className="border-t border-alf-border">
                        <td className="px-5 py-3.5">{a}</td>
                        <td className="px-5 py-3.5">{b}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Reveal>
            <Reveal>
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                <Image
                  src="/images/alf/wp67e80838.png"
                  alt="Chassis frame"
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

      {/* Business idea pullquote */}
      <section className="py-10 md:py-12">
        <div className="container max-w-[1120px]">
          <Reveal>
            <p className="pullquote">
              &ldquo;ALF&apos;s stated business idea in Hydroforming is to make
              the technology and resultant components an enabler that will in
              turn allow ALF to propose and supply complete assemblies that
              create value for the customer, and aid in our market
              growth.&rdquo;
            </p>
          </Reveal>
        </div>
      </section>

      {/* Concept to Production flow */}
      <section className="bg-alf-surface py-16 md:py-20">
        <div className="container">
          <SectionHead
            eyebrow="From Concept to Production"
            title="A Complete Solution in Hydroforming"
            description="ALF offers a complete solution in hydroforming, from concept to production. We have proven this over many development cycles of products for different automotive manufacturers."
          />
          <ProcessFlow
            steps={[
              {
                num: "01",
                title: "Concept",
                desc: "Existing model & load case",
              },
              { num: "02", title: "Simulation", desc: "ALTAIR HyperForm" },
              { num: "03", title: "Tool Design", desc: "NX, CATIA, AutoCAD" },
              { num: "04", title: "Prototype", desc: "First Time Right" },
              { num: "05", title: "Production", desc: "7-press capability" },
            ]}
          />
        </div>
      </section>

      {/* 7 Press detail */}
      <section className="py-16 md:py-20">
        <div className="container">
          <SectionHead
            eyebrow="Press Capacity"
            title="7 Hydroforming Presses · 1000T to 5000T"
            description="From Schuler & Electro-Pneumatics, with all tools designed in-house and manufactured in India from reputed toolrooms."
          />
          <Reveal>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
              {presses.map((p) => (
                <div
                  key={p.ton}
                  className="group relative overflow-hidden rounded-xl border border-alf-border bg-white p-6 text-center transition-all duration-200 hover:-translate-y-0.5 hover:shadow-soft"
                >
                  <div className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-alf-red transition-transform duration-200 group-hover:scale-x-100" />
                  <div className="font-heading text-3xl font-extrabold tracking-tight text-alf-red md:text-4xl">
                    {p.ton}
                  </div>
                  <div className="mt-2 font-heading text-[13px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                    {p.ton === "7" ? "" : "Press"}
                  </div>
                  <div className="mt-1 text-xs text-alf-text/60">{p.count}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Hydroformed components */}
      <section className="bg-alf-ink py-16 text-white md:py-20">
        <div className="container">
          <SectionHead
            eyebrow="Hydroformed Components"
            title="The Parts We Form. The Vehicles We Move."
            invert
          />
          <Reveal>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
              {hydroformedComponents.map((c) => (
                <div
                  key={c}
                  className="rounded-2xl border border-white/10 bg-[#141414] p-7 text-center transition-colors hover:border-alf-red/40"
                >
                  <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-xl bg-alf-red/15 text-alf-red">
                    <Hexagon className="h-6 w-6" />
                  </div>
                  <h4 className="mt-4 text-[17px] text-white">{c}</h4>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* End-to-end solutions detail */}
      <section className="py-16 md:py-20">
        <div className="container">
          <SectionHead
            eyebrow="End-To-End Solutions"
            title="From Concept to Final Part — Under One Roof"
          />
          <Reveal>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <SolutionCard
                icon={<Target className="h-7 w-7" />}
                title="Concept"
                body="Based on an existing or new model & data on load case, we create & submit proposed design for hydroformed version with optimized weight."
              />
              <SolutionCard
                icon={<Activity className="h-7 w-7" />}
                title="Process Simulation"
                body={
                  <>
                    Feasibility analysis using{" "}
                    <strong>ALTAIR Hyperform / Inspireform</strong> — Non Linear
                    Dynamic.
                  </>
                }
              />
              <SolutionCard
                icon={<PenTool className="h-7 w-7" />}
                title="Tool Design"
                body={
                  <>
                    Done in-house using <strong>Unigraphics NX4, CATIA</strong>{" "}
                    and <strong>AutoCAD</strong>. All tools manufactured in
                    India at reputed toolrooms.
                  </>
                }
              />
              <SolutionCard
                icon={<CheckCircle2 className="h-7 w-7" />}
                title="Prototyping"
                body={
                  <>
                    Proven strength — <strong>First Time Right</strong> —
                    shortest time to validation.
                  </>
                }
              />
              <SolutionCard
                icon={<Cog className="h-7 w-7" />}
                title="Production"
                body={
                  <>
                    Manufacturing facilities include{" "}
                    <strong>7 Hydroforming presses</strong> of 1000T, 1500T,
                    3000T (×2), 3500T (×2) &amp; 5000T capacity.
                  </>
                }
              />
              <SolutionCard
                icon={<Users className="h-7 w-7" />}
                title="Competence"
                body="Team of qualified design & development engineers at our Nasik design centre."
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Downstream lasercut */}
      <SplitSection
        eyebrow="Downstream Lasercutting"
        title="All Hydroformed Components Are Laser-Cut In-House"
        body={
          <>
            <p>
              All hydroformed components are lasercut to create high quality
              weld joints, higher productivity, besides component accuracies.
              ALF has invested in top of the line machines from{" "}
              <strong>M/s Trumpf</strong> and <strong>M/s NTC</strong> for this
              purpose.
            </p>
            <div className="flex flex-wrap gap-2">
              {["Trumpf", "NTC", "In-house", "High Edge Quality"].map((c) => (
                <span
                  key={c}
                  className="rounded-full border border-alf-border bg-white px-4 py-2 font-heading text-[14px] font-semibold text-alf-text"
                >
                  {c}
                </span>
              ))}
            </div>
          </>
        }
        image="/images/alf/wpdb7cad7a_05.jpg"
        imageAlt="Laser cutting hydroformed component"
        bg="gray"
        reverse
      />

      {/* Key Benefits */}
      <section className="py-16 md:py-20">
        <div className="container">
          <SectionHead
            eyebrow="Key Benefits"
            title="Why OEMs Choose ALF Hydroforming"
          />
          <Reveal>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
              {[
                {
                  icon: <Shield className="h-6 w-6" />,
                  label: "High Strength",
                },
                { icon: <Feather className="h-6 w-6" />, label: "Lightweight" },
                {
                  icon: <Hexagon className="h-6 w-6" />,
                  label: "Complex Geometry",
                },
                {
                  icon: <Award className="h-6 w-6" />,
                  label: "High Quality & Consistency",
                },
                {
                  icon: <TrendingUp className="h-6 w-6" />,
                  label: "Better Performance",
                },
                {
                  icon: <Gauge className="h-6 w-6" />,
                  label: "Improved Fuel Efficiency",
                },
              ].map((b) => (
                <Card key={b.label} className="p-6 text-center">
                  <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-xl bg-alf-red/10 text-alf-red">
                    {b.icon}
                  </div>
                  <h4 className="mt-4 text-base">{b.label}</h4>
                </Card>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <CtaStrip
        eyebrow="Need a custom solution?"
        title="Talk to our experts about your hydroforming requirements"
        description="From concept generation to validated production parts — let's engineer it together."
        cta={{ label: "Get in Touch", href: "/contact-us" }}
      />
    </>
  );
}

function SolutionCard({
  icon,
  title,
  body,
}: {
  icon: React.ReactNode;
  title: string;
  body: React.ReactNode;
}) {
  return (
    <Card className="p-8">
      <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-alf-red/10 text-alf-red">
        {icon}
      </div>
      <Badge className="mt-5">{title}</Badge>
      <p className="mt-3 text-[15px] text-muted-foreground">{body}</p>
    </Card>
  );
}
