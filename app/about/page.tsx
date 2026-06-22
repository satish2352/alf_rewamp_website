import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/page-header";
import { SplitSection } from "@/components/sections/split-section";
import { PlantsGrid } from "@/components/sections/plants-grid";
import { FortyYearsBanner } from "@/components/sections/forty-years-banner";
import { StatsStrip } from "@/components/sections/stats-strip";
import { ValuesGrid } from "@/components/sections/values-grid";
import { CtaStrip } from "@/components/sections/cta-strip";
import { SectionHead } from "@/components/common/section-head";
import { Reveal } from "@/components/common/reveal";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, TrendingUp, Leaf, Database } from "lucide-react";
import { plants } from "@/lib/data/plants";
import { vision, mission } from "@/lib/data/values";

export const metadata: Metadata = {
  title: "About ALF Engineering — 40+ Years of Chassis Excellence",
  description:
    "Established 1980. ALF Engineering is India's leading auto ancillary supplying chassis, hydroformed components and hot-stamped parts to OEMs from 14 plants pan-India.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
        title={
          <>
            Four Decades of
            <br />
            <span className="alf-accent-gradient">Engineering Excellence</span>
          </>
        }
        lead="Founded in 1980 in suburban Mumbai. Today: a leading auto ancillary supplying over 1,700 frames per day to India's biggest names in mobility."
        image="/images/alf/wpf5a889c1.jpg"
      />

      <SplitSection
        eyebrow="Company Overview"
        title="An Auto Ancillary Born in Mumbai. Built For India."
        body={
          <>
            <p>
              ALF Engineering Pvt Ltd is an auto ancillary, a company
              established in 1980 in suburban Mumbai. Recognized as a leading,
              and much awarded, supplier to OE&apos;s in India, its main business
              areas are in the Chassis Frame, Front &amp; Rear Cradles, Suspension
              assemblies, Hydroformed components for SUV&apos;s, MUV&apos;s &amp; LCV&apos;s.
            </p>
            <p>
              It currently manufactures and supplies over{" "}
              <strong>1,700 frames per day from 14 facilities pan India</strong>{" "}
              to Mahindra &amp; Mahindra, Ashok-Leyland, Tata Motors, Isuzu Motors,
              Stellantis and Daimler India.
            </p>
            <p>
              It is further setting up 2 new Greenfield plants for new
              generation chassis.
            </p>
          </>
        }
        image="/images/alf/wp89d4b1f5_05.jpg"
        imageAlt="Chassis production line"
      />

      {/* History & growth */}
      <section className="bg-alf-surface py-16 md:py-20">
        <div className="container">
          <SectionHead
            eyebrow="Our Story · Our Growth"
            title="From a Single Mumbai Workshop to 14 Plants Pan-India"
          />
          <Reveal>
            <div className="grid gap-6 md:grid-cols-3">
              <Card className="p-8">
                <Badge className="mb-4">Hydroforming</Badge>
                <h3>Largest indigenous developer of hydroformed components</h3>
                <p className="mt-3 text-muted-foreground">
                  ALF is also the leading supplier for design and development of
                  hydroformed components for the automotive industry. The
                  company operates{" "}
                  <strong>7 hydroforming presses (1000–5000 Tons)</strong> with
                  a dedicated design centre supporting customers from concept to
                  production.
                </p>
              </Card>
              <Card className="p-8">
                <Badge className="mb-4">Hot Stamping</Badge>
                <h3>State-of-the-art PHS facility at Khed City</h3>
                <p className="mt-3 text-muted-foreground">
                  ALF&apos;s latest venture is the manufacture of Hotstamped parts,
                  for which a state of the art facility has been set up in Khed
                  City near Pune. The plant has equipment from world&apos;s leading
                  companies in PHS space, including{" "}
                  <strong>AP&amp;T, Benteler &amp; ISGEC</strong>.
                </p>
              </Card>
              <Card className="p-8">
                <Badge className="mb-4">Product Engineering</Badge>
                <h3>Full Service Supplier capability</h3>
                <p className="mt-3 text-muted-foreground">
                  ALF has set up a Product Engineering Division, and has full{" "}
                  <strong>FSS capabilities</strong> to support customers in the
                  area of chassis engineering — from part design &gt; assembly
                  &gt; integration for all chassis parts and assemblies.
                </p>
              </Card>
            </div>
          </Reveal>

          <Reveal>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              <Card className="border-l-4 border-alf-red p-8">
                <h3>Certifications across the network</h3>
                <p className="mt-3 text-muted-foreground">
                  All plants have Certifications in{" "}
                  <strong>IATF 16949, ISO 14001 and ISO 45001</strong>.
                </p>
              </Card>
              <Card className="border-l-4 border-alf-red p-8">
                <h3>Surface Coating presence</h3>
                <p className="mt-3 text-muted-foreground">
                  There are <strong>CED and Autophoretic paint shops</strong>{" "}
                  for chassis at Nasik, Chakan, Sricity, Hosur — offering the
                  latest in cost-effective painting technology.
                </p>
              </Card>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Manufacturing Footprint — all 10 named plant locations */}
      <PlantsGrid
        plants={plants.filter(
          (p) =>
            ![ "khedcity", "talegaon", "hosur-p2", "haridwar-p2", "zaheerabad-p2" ].includes(p.id)
        )}
        eyebrow="Manufacturing Footprint"
        title="A Plant Within Reach of Every Indian OEM Hub"
        description="Our integrated network spans Nashik, Haridwar, Chakan, Zaheerabad, Hosur, Pantnagar and Sri City — supporting customer growth wherever it happens."
      />

      <FortyYearsBanner cta={{ label: "Manufacturing", href: "/manufacturing" }} />

      <StatsStrip
        items={[
          { value: 1700, suffix: "+", label: "Frames Per Day" },
          { value: 14, label: "Pan-India Facilities" },
          { value: 7, label: "Hydroforming Presses" },
          { value: 5000, suffix: "+", label: "Employees Pan India" },
        ]}
      />

      {/* Vision & Mission */}
      <section className="py-16 md:py-20">
        <div className="container">
          <SectionHead
            eyebrow="Vision · Mission · Values"
            title="Why ALF Exists, and How We Operate"
          />
          <Reveal>
            <div className="grid gap-6 md:grid-cols-2">
              <Card className="p-8">
                <Badge className="mb-4">{vision.label}</Badge>
                <h3>{vision.title}</h3>
                <p className="mt-4 text-muted-foreground">{vision.body}</p>
              </Card>
              <Card className="p-8">
                <Badge className="mb-4">{mission.label}</Badge>
                <h3>{mission.title}</h3>
                <p className="mt-4 text-muted-foreground">{mission.body}</p>
              </Card>
            </div>
          </Reveal>
        </div>
      </section>

      <ValuesGrid />

      {/* Ratings & Recognition */}
      <section className="bg-alf-surface py-16 md:py-20">
        <div className="container">
          <SectionHead
            eyebrow="Ratings & Recognition"
            title="Independently Verified. Consistently Highest."
          />
          <Reveal>
            <div className="grid gap-6 md:grid-cols-3">
              <Card className="p-8">
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-alf-red/10 text-alf-red">
                  <TrendingUp className="h-7 w-7" />
                </div>
                <Badge className="mt-5">Financial Rating</Badge>
                <h3 className="mt-3">CRISIL SME 1 · Highest</h3>
                <p className="mt-3 text-muted-foreground">
                  Consistently highest financial rating year after year. ALF
                  Engineering Private Limited — CRISIL Grading: SME 1 (Highest).
                  Indicates the level of creditworthiness adjudged in relation
                  to other SMEs.
                </p>
              </Card>
              <Card className="p-8">
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-alf-red/10 text-alf-red">
                  <Leaf className="h-7 w-7" />
                </div>
                <Badge className="mt-5">Sustainability</Badge>
                <h3 className="mt-3">EcoVadis · Bronze (2021)</h3>
                <p className="mt-3 text-muted-foreground">
                  ALF has been annually evaluated for Sustainability by ECOVADIS
                  — a globally trusted standard for environmental, labour and
                  ethical performance across supply chains.
                </p>
              </Card>
              <Card className="p-8">
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-alf-red/10 text-alf-red">
                  <Database className="h-7 w-7" />
                </div>
                <Badge className="mt-5">Enterprise IT</Badge>
                <h3 className="mt-3">SAP Certified</h3>
                <p className="mt-3 text-muted-foreground">
                  All plants are certified and linked on a unified SAP NetWeaver
                  platform — supporting full traceability, planning and material
                  flow across the network.
                </p>
              </Card>
            </div>
          </Reveal>

          <Reveal>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              <Card className="alf-card-glow p-8">
                <h4>Corporate Information</h4>
                <p className="mt-3 text-muted-foreground">
                  MGT-7 corporate information document available on request. ALF
                  Engineering Pvt Ltd is registered and audited in accordance
                  with the Companies Act and regulatory frameworks applicable to
                  the auto component industry in India.
                </p>
                <Button variant="outline" className="mt-5" asChild>
                  <a
                    href="https://www.alfengineering.com/MGT7_FY22-23.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    download="ALF-Engineering-MGT7-FY22-23.pdf"
                  >
                    Open File
                    <ArrowRight className="btn-arrow h-4 w-4" />
                  </a>
                </Button>
              </Card>
              <Card className="alf-card-glow p-8" style={{ animationDelay: "1.5s" }}>
                <h4>Compliance Certifications</h4>
                <p className="mt-3 text-muted-foreground">
                  All ALF plants are certified for <strong>IATF 16949</strong>{" "}
                  (automotive QMS), <strong>ISO 14001</strong> (Environmental
                  Management) and <strong>ISO 45001 / OHSAS</strong>{" "}
                  (Occupational Health &amp; Safety).
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {["IATF 16949", "ISO 14001", "ISO 45001", "SAP"].map(
                    (c) => (
                      <span
                        key={c}
                        className="rounded-full border border-alf-border bg-white px-4 py-2 font-heading text-[14px] font-semibold text-alf-text transition-all duration-200 hover:-translate-y-0.5 hover:border-alf-red hover:text-alf-red hover:shadow-soft"
                      >
                        {c}
                      </span>
                    )
                  )}
                </div>
              </Card>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaStrip
        eyebrow="Get in Touch"
        title="Partner With India's Engineering Tomorrow's Mobility"
        description="Whether it's chassis, hydroformed components or hot-stamped safety parts — let's build it together."
        cta={{ label: "Contact Our Team", href: "/contact-us" }}
      />
    </>
  );
}
