import type { Metadata } from "next";
import { PageHero } from "@/components/sections/page-hero";
import { SplitSection } from "@/components/sections/split-section";
import { ProcessFlow } from "@/components/sections/process-flow";
import { CertificationsRow } from "@/components/sections/certifications-row";
import { CtaStrip } from "@/components/sections/cta-strip";
import { SectionHead } from "@/components/common/section-head";
import { Reveal } from "@/components/common/reveal";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import { SprayCan, Droplet, Wind } from "lucide-react";

export const metadata: Metadata = {
  title:
    "Manufacturing — Press Shop, Laser Cutting, Robotic Welding, Surface Coating",
  description:
    "ALF Engineering's manufacturing capabilities: servo-mechanical presses, 3D laser cutting (Trumpf, NTC Komatsu), hydroforming, robotic welding, CNC bending, ACC & CED coating, autophoretic painting.",
};

export default function ManufacturingPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Manufacturing" }]}
        titleTop="Manufacturing"
        titleAccent="Excellence"
        lead="Equipped with world-class infrastructure and advanced technology, we deliver high quality automotive components with precision and consistency."
        stats={[
          {
            icon: "Factory",
            value: 14,
            suffix: "+",
            label: "Manufacturing Facilities",
          },
          { icon: "Zap", value: 12, suffix: "+", label: "3D Laser Machines" },
          { icon: "CircleDot", value: 7, label: "Hydroforming Presses" },
        ]}
      />

      {/* Quality Policy pullquote */}
      <section className="py-16 md:py-20">
        <div className="container max-w-[1120px]">
          <Reveal>
            <div className="text-center">
              <div className="eyebrow justify-center">Quality Policy</div>
            </div>
            <p className="pullquote mt-8 text-left">
              &ldquo;ALF Engineering Company is committed to Total Customer
              Satisfaction through Continual Improvement in its Products,
              Processes and Systems.&rdquo;
            </p>
          </Reveal>
        </div>
      </section>

      <SplitSection
        eyebrow="Integrated Facilities"
        title="Dedicated Lines For Every Chassis. Built For Mass Production."
        body={
          <>
            <p>
              ALF has integrated facilities, with dedicated production lines for
              the manufacture of chassis&apos; for various vehicles. Assembly
              lines are also installed for mass production of suspension and
              other assemblies.
            </p>
            <p>
              ALF has attained a high level of competence and score in mass
              manufacturing approvals, and the continuous improvements achieved
              when developing the latest products is horizontally deployed on
              the older lines as well.
            </p>
          </>
        }
        image="/images/alf/wp89d4b1f5_05.jpg"
        imageAlt="Chassis assembly line"
        bg="gray"
      />

      <SplitSection
        eyebrow="Press Shop"
        title="Servo-Mechanical Presses for Productivity & Lower Noise"
        body={
          <>
            <p>
              Besides conventional hydraulic and mechanical presses, ALF has
              also invested in <strong>servo-mechanical presses</strong>, to
              benefit from improved productivity, besides lower levels of noise
              pollution.
            </p>
            <ul className="space-y-2.5">
              {[
                "Hydraulic, mechanical and servo-mechanical presses across all plants",
                "Tandem Press Lines to improve productivity and value for BIW parts",
                "Dedicated lines for chassis, suspension and other assemblies",
              ].map((item) => (
                <li key={item} className="flex gap-3 text-[16px] text-alf-text">
                  <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-alf-red" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </>
        }
        image="/images/alf/wp1b2a55a3_05.jpg"
        imageAlt="Press shop"
        reverse
      />

      <SplitSection
        eyebrow="3D Laser Cutting"
        title="Best-in-Class Machines from Trumpf & NTC Komatsu"
        body={
          <>
            <p>
              In the quest for continuous improvement of productivity and
              product quality, ALF has first invested in{" "}
              <strong>3D laser cutting machines</strong>, with the best in class
              machines from <strong>Trumpf and NTC Komatsu</strong>.
            </p>
            <p>
              Today we have over <strong>12 such machines</strong> with
              resultant edge quality of parts that supports downstream
              high-quality weld joints and component accuracies.
            </p>
            <div className="flex flex-wrap gap-2">
              {["Trumpf", "NTC Komatsu", "12+ Machines", "3D Cutting"].map(
                (c) => (
                  <span
                    key={c}
                    className="rounded-full border border-alf-border bg-white px-4 py-2 font-heading text-[14px] font-semibold text-alf-text"
                  >
                    {c}
                  </span>
                ),
              )}
            </div>
          </>
        }
        image="/images/alf/wpdb7cad7a_05.jpg"
        imageAlt="3D laser cutting machine"
        bg="gray"
      />

      {/* Hydroforming / Robotic Welding / CNC Bending feature cards */}
      <section className="py-16 md:py-20">
        <div className="container">
          <Reveal>
            <div className="grid gap-6 md:grid-cols-3">
              <FeatureCard
                tag="Hydroforming"
                title="7 Presses · 1000T to 5000T"
                body="From Schuler & Electro-Pneumatics, with in-house tool design at Nasik."
                image="/images/alf/wpcbf34fe7_05.jpg"
              />
              <FeatureCard
                tag="Robotic Welding"
                title="Fully Robotized Assembly Lines"
                body="Robotic welding was first introduced 15 years ago, and has since been expanded. Now all assembly lines are robotized for maximum productivity and high quality welds."
                image="/images/alf/wp45630696_05.jpg"
              />
              <FeatureCard
                tag="CNC Bending"
                title="Newer Machines, Higher Accuracy"
                body="In the continuous improvement cycle, ALF has re-invested in newer CNC bending machines, which offer much higher productivity and better component accuracies."
                image="/images/alf/wp1a2f9e51_05.jpg"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Surface Coating */}
      <section className="bg-alf-ink py-16 text-white md:py-20">
        <div className="container">
          <SectionHead
            eyebrow="Surface Coating"
            title="From Autophoretic Painting to CED — Built For Durability"
            description="ALF had installed a number of Autophoretic painting lines, as a 'green' revolutionary process that delivers a high quality finish, and is less capital intensive, compared to E-coat solutions. In the constant push for more durable surface coating demands from our customers, a number of CED plants are also installed at Sricity, Hosur, Nasik, etc."
            invert
          />
          <Reveal>
            <div className="grid gap-6 md:grid-cols-3">
              <DarkCard
                icon={<SprayCan className="h-7 w-7" />}
                title="ACC Coating"
                body="Zinc-based powder coating for corrosion-resistant chassis components, deployed across multiple plants."
              />
              <DarkCard
                icon={<Droplet className="h-7 w-7" />}
                title="CED Coating"
                body={
                  <>
                    Cathodic Electro Deposition lines at{" "}
                    <strong>Sricity, Hosur, Nasik</strong> deliver superior
                    corrosion resistance for the most demanding chassis
                    applications.
                  </>
                }
              />
              <DarkCard
                icon={<Wind className="h-7 w-7" />}
                title="Autophoretic Painting"
                body="A 'green' revolutionary process delivering high quality finish, less capital intensive compared to E-coat solutions."
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Tool Shop & Tandem Press */}
      <section className="py-16 md:py-20">
        <div className="container">
          <div className="grid gap-6 md:grid-cols-2">
            <Reveal>
              <Card className="p-8">
                <div className="eyebrow">Tool Shop Nashik</div>
                <h3 className="mt-4">In-House Tooling Competence</h3>
                <p className="mt-4 text-lg text-muted-foreground">
                  ALF recognizes that inhouse Tooling competence for design and
                  manufacture will benefit our customers. Accordingly, it has
                  started the investments and manufacturing at a{" "}
                  <strong>ToolShop in Nasik</strong>.
                </p>
                <ul className="mt-5 space-y-2.5">
                  {[
                    "In-house tool design & manufacture",
                    "Shorter cycle times for customers",
                    "Better cost-of-tool optimization",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex gap-3 text-[16px] text-alf-text"
                    >
                      <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-alf-red" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </Reveal>
            <Reveal>
              <Card className="p-8">
                <div className="eyebrow">Tandem Press Lines</div>
                <h3 className="mt-4">Investing in BIW Parts Productivity</h3>
                <p className="mt-4 text-lg text-muted-foreground">
                  ALF is also investing in <strong>Tandem Press Lines</strong>{" "}
                  to improve productivity and value proposition to customers
                  requiring BIW Parts.
                </p>
                <ul className="mt-5 space-y-2.5">
                  {[
                    "Higher stroke rates per minute",
                    "Better utilization of die sets",
                    "Value proposition for BIW customers",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex gap-3 text-[16px] text-alf-text"
                    >
                      <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-alf-red" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Manufacturing Process Flow */}
      <section className="bg-alf-surface py-16 md:py-20">
        <div className="container">
          <SectionHead
            eyebrow="Manufacturing Process"
            title="From Raw Material to Dispatch — Every Step Controlled"
          />
          <ProcessFlow
            steps={[
              {
                num: "01",
                title: "Material",
                desc: "Raw material inspection & planning",
              },
              {
                num: "02",
                title: "Forming",
                desc: "Pressing, stamping, hydroforming",
              },
              {
                num: "03",
                title: "Cut & Bend",
                desc: "3D laser cutting & CNC bending",
              },
              { num: "04", title: "Weld", desc: "Robotic welding cells" },
              {
                num: "05",
                title: "Coat & Ship",
                desc: "Surface treatment & dispatch",
              },
            ]}
          />
        </div>
      </section>

      {/* Industry We Serve */}
      <section className="py-16 md:py-20">
        <div className="container">
          <SectionHead
            eyebrow="Industry We Serve"
            title="Built For Every Indian Mobility Platform"
          />
          <Reveal>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {[
                ["SCV", "Light Trucks"],
                ["SUV", "Sport Utility"],
                ["LCV", "Commercial"],
                ["MPV", "Multi-Purpose"],
                ["TR", "Tractors"],
                ["EV3W", "EV 3-Wheelers"],
              ].map(([num, label]) => (
                <div
                  key={num}
                  className="rounded-xl border border-alf-border bg-white p-6 text-center transition-all hover:-translate-y-0.5 hover:border-alf-red hover:shadow-soft"
                >
                  <div className="font-heading text-3xl font-extrabold tracking-tight text-alf-red">
                    {num}
                  </div>
                  <div className="mt-2 font-heading text-[13px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                    {label}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <CertificationsRow
        title={
          <>
            All ALF Plants Are IATF Certified ·{" "}
            <span className="text-alf-red">EMS · OHSAS</span>
          </>
        }
        description="All ALF plants are IATF Certified, as also for EMS and OHSAS."
      />

      <CtaStrip
        eyebrow="Need a custom solution?"
        title="Talk to our experts about your component requirements"
        description="From child part preparation to final assembly — we'll engineer the right solution for your platform."
        cta={{ label: "Get in Touch", href: "/contact-us" }}
      />
    </>
  );
}

function FeatureCard({
  tag,
  title,
  body,
  image,
}: {
  tag: string;
  title: string;
  body: string;
  image: string;
}) {
  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-alf-border bg-white">
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          quality={90}
          sizes="(max-width: 1024px) 100vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      <div className="px-7 pb-7 pt-6">
        <Badge className="mb-3">{tag}</Badge>
        <h3 className="text-xl">{title}</h3>
        <p className="mt-3 text-[15px] text-muted-foreground">{body}</p>
      </div>
    </div>
  );
}

function DarkCard({
  icon,
  title,
  body,
}: {
  icon: React.ReactNode;
  title: string;
  body: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#141414] p-8 text-white/75 transition-colors hover:border-alf-red/40">
      <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-alf-red/15 text-alf-red">
        {icon}
      </div>
      <h3 className="mt-6 text-white">{title}</h3>
      <p className="mt-3 text-[15px]">{body}</p>
    </div>
  );
}
