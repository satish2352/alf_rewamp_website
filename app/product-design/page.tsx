import type { Metadata } from "next";
import { PageHero } from "@/components/sections/page-hero";
import { SplitSection } from "@/components/sections/split-section";
import { ProcessFlow } from "@/components/sections/process-flow";
import { StatsStrip } from "@/components/sections/stats-strip";
import { CtaStrip } from "@/components/sections/cta-strip";
import { PlantCard } from "@/components/common/plant-card";
import { SectionHead } from "@/components/common/section-head";
import { Reveal } from "@/components/common/reveal";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CircleDot, Layers, TrendingUp, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Product Design — FSS Full Service Supplier · Chassis Engineering",
  description:
    "ALF Engineering's Product Engineering Division offers Full Service Supplier (FSS) capabilities — from concept generation, comprehensive product engineering, manufacturing analysis to prototype & final part development.",
};

const engineeringOffices = [
  {
    id: "nashik-eng",
    name: "Nashik · India",
    shortName: "India",
    state: "Maharashtra",
    region: "West" as const,
    city: "Nashik",
    capability: "Hydroforming design centre & product engineering hub.",
    image: "/images/alf/wp9616411c_05.jpg",
    mapPosition: { left: "0%", top: "0%" },
  },
  {
    id: "pune-eng",
    name: "Pune · India",
    shortName: "India",
    state: "Maharashtra",
    region: "West" as const,
    city: "Pune",
    capability: "Engineering team supporting chassis & PHS programs.",
    image: "/images/alf/wpf6ec91fd_05.jpg",
    mapPosition: { left: "0%", top: "0%" },
  },
  {
    id: "office-3",
    name: "Engineering Office 3",
    shortName: "Global",
    state: "Strategic Partner Network",
    region: "West" as const,
    city: "Global",
    capability: "Engineering support and tool design partnerships.",
    image: "/images/alf/wp89d4b1f5_05.jpg",
    mapPosition: { left: "0%", top: "0%" },
  },
  {
    id: "office-4",
    name: "Engineering Office 4",
    shortName: "Global",
    state: "Strategic Partner Network",
    region: "West" as const,
    city: "Global",
    capability: "Long-term partnerships with leading OEMs.",
    image: "/images/alf/wp1a2f9e51_05.jpg",
    mapPosition: { left: "0%", top: "0%" },
  },
];

export default function ProductDesignPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Product Design" }]}
        titleTop="Product"
        titleAccent="Design"
        lead="As a Full Service Supplier (FSS), ALF specializes in Product Design and Development — providing end-to-end solutions from concept to production."
      />

      <SplitSection
        eyebrow="Product Engineering Division"
        title="From Manufacturer to Full Service Supplier"
        body={
          <>
            <p>
              ALF has started a separate{" "}
              <strong>Product Engineering function</strong> to support customers
              in the area of Chassis Engineering. ALF already has a very strong
              manufacturing base and experience in the area of Chassis parts
              manufacturing spanning over <strong>4 decades</strong>.
            </p>
            <p>
              ALF is known for its commitment and{" "}
              <strong>
                frugal manufacturing techniques coupled with consistent good
                quality
              </strong>{" "}
              over years of industry challenges / needs.
            </p>
            <p className="font-heading font-bold text-alf-red">
              Now adding design solutions from concept to production.
            </p>
          </>
        }
        image="/images/alf/wp65c24198_05.jpg"
        imageAlt="Engineer designing chassis on CAD"
      />

      {/* FSS Offering */}
      <section className="bg-alf-ink py-16 text-white md:py-20">
        <div className="container">
          <SectionHead
            eyebrow="FSS · Full Service Supplier"
            title="Now Offering: End-to-End Chassis Engineering"
            description="Concept Generation · Comprehensive Product Engineering · Detailed Manufacturing Analysis · Prototype and Final Part Development."
            invert
          />
          <Reveal>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              <FssCard
                icon={<CircleDot className="h-7 w-7" />}
                title="Concept Generation"
                body="Generate platform-aligned concepts based on load case, package and target weight."
              />
              <FssCard
                icon={<Layers className="h-7 w-7" />}
                title="Comprehensive Product Engineering"
                body="3D modeling, detailing, engineering drawings & GD&T, FEA and design validation."
              />
              <FssCard
                icon={<TrendingUp className="h-7 w-7" />}
                title="Detailed Manufacturing Analysis"
                body="DFM, tooling & process feasibility, cost analysis and optimization, simulation and validation."
              />
              <FssCard
                icon={<CheckCircle2 className="h-7 w-7" />}
                title="Prototype & Final Part Development"
                body="Prototype development, tooling development, testing & validation, final part approval."
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Product scope */}
      <section className="py-16 md:py-20">
        <div className="container">
          <SectionHead
            eyebrow="Product Scope"
            title="The Components We Engineer For OEMs"
          />
          <Reveal>
            <div className="grid gap-6 md:grid-cols-2">
              <Card className="p-8">
                <h3>Products</h3>
                <ul className="mt-5 space-y-2.5">
                  {[
                    "Full Frames, Subframes, Engine cradles",
                    "Complete corner modules along with suspension components and brake components",
                    "Complete axle assemblies for rear twist axles, Axle beams assemblies for Drive axles",
                    "Cross Car beams, B & C Pedal assemblies, Mechanical parking brake levers and systems",
                  ].map((p) => (
                    <li
                      key={p}
                      className="flex gap-3 text-[16px] text-alf-text"
                    >
                      <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-alf-red" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </Card>
              <Card className="p-8">
                <h3>Scope of Engineering Support</h3>
                <ul className="mt-5 space-y-2.5">
                  {[
                    "Concept Generation",
                    "Detail Product Engineering",
                    "Detail Manufacturing Analysis",
                    "Prototype and Final Part development",
                  ].map((p) => (
                    <li
                      key={p}
                      className="flex gap-3 text-[16px] text-alf-text"
                    >
                      <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-alf-red" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Engineering process */}
      <section className="bg-alf-surface py-16 md:py-20">
        <div className="container">
          <SectionHead
            eyebrow="Our Process"
            title="How We Move Customers From Idea to Approved Part"
          />
          <ProcessFlow
            steps={[
              {
                num: "01",
                title: "Concept Idea",
                desc: "Voice of customer & requirements",
              },
              { num: "02", title: "Design & Sim", desc: "CAD modelling & FEA" },
              {
                num: "03",
                title: "Tool Development",
                desc: "DFM-aligned tool design",
              },
              {
                num: "04",
                title: "Prototype & Trial",
                desc: "First Time Right validation",
              },
              {
                num: "05",
                title: "Production Launch",
                desc: "Ramp at suitable plant",
              },
            ]}
          />
        </div>
      </section>

      {/* Engineering team & offices */}
      <section className="py-16 md:py-20">
        <div className="container">
          <SectionHead
            eyebrow="Engineering Team & Office"
            title="State-of-the-Art Engineering Centres. Highly Skilled Team."
            description="Our engineering offices are equipped with the latest technology and staffed by qualified design & development engineers."
          />
          <Reveal>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {engineeringOffices.map((p) => (
                <PlantCard key={p.id} plant={p} />
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <StatsStrip
        items={[
          { value: 300, suffix: "+", label: "Design Engineers" },
          { value: 10, suffix: "+", label: "Advanced Design Software" },
          { value: 1000, suffix: "+", label: "Projects Completed" },
          { value: 40, suffix: "+", label: "Years of Manufacturing" },
        ]}
      />

      {/* Software stack */}
      <section className="py-16 md:py-20">
        <div className="container">
          <SectionHead
            eyebrow="Engineering Software Stack"
            title="Powered By Industry's Best Engineering Tools"
          />
          <Reveal>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  name: "ALTAIR",
                  body: "Hyperform & Inspireform — non-linear dynamic feasibility analysis.",
                },
                {
                  name: "NX",
                  body: "Unigraphics NX for advanced tool & product modelling.",
                },
                {
                  name: "CATIA",
                  body: "Dassault Systèmes CATIA — high precision & manufacturability.",
                },
                {
                  name: "AutoCAD",
                  body: "Detail drawings, GD&T and engineering documentation.",
                },
              ].map((s) => (
                <Card key={s.name} className="p-7 text-center">
                  <h3 className="text-alf-red">{s.name}</h3>
                  <p className="mt-3 text-muted-foreground">{s.body}</p>
                </Card>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <CtaStrip
        eyebrow="FSS · Full Service Supplier"
        title="Engage ALF Engineering as Your Chassis Design Partner"
        description="From concept and engineering through tooling and validated production — under one roof."
        cta={{ label: "Discuss Your Program", href: "/contact-us" }}
      />
    </>
  );
}

function FssCard({
  icon,
  title,
  body,
}: {
  icon: React.ReactNode;
  title: string;
  body: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#141414] p-8 transition-colors hover:border-alf-red/40">
      <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-alf-red/15 text-alf-red">
        {icon}
      </div>
      <h3 className="mt-6 text-white">{title}</h3>
      <p className="mt-3 text-[15px] text-white/70">{body}</p>
    </div>
  );
}
