import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/sections/page-hero";
import { IndiaMap } from "@/components/sections/india-map";
import { PlantsGrid } from "@/components/sections/plants-grid";
import { CtaStrip } from "@/components/sections/cta-strip";
import { ContactPanel } from "@/components/sections/contact-panel";
import { SectionHead } from "@/components/common/section-head";
import { Reveal } from "@/components/common/reveal";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Phone, Globe } from "lucide-react";
import { plants } from "@/lib/data/plants";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contact Us — Corporate Office, 14 Plants Pan-India, RFQ, Careers",
  description:
    "Contact ALF Engineering — Corporate Office in Pune. 14 plants across Haridwar, Pantnagar, Nashik, Chakan, Khed City, Zaheerabad, Hosur, Sri City. RFQ: koshyninan@alfengineering.com. Careers: careers@alfengineering.com",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Contact Us" }]}
        titleTop="Let's Build"
        titleAccent="Tomorrow Together"
        lead="We are always excited to connect with customers, partners and industry experts. Reach out to us for enquiries, partnerships or any information."
        stats={[
          {
            icon: "Factory",
            value: 14,
            suffix: "+",
            label: "Facilities Across India",
          },
          {
            icon: "Users",
            value: 5000,
            suffix: "+",
            label: "Employees Pan India",
          },
          { icon: "Cog", value: 1700, suffix: "+", label: "Frames Per Day" },
        ]}
      />

      <IndiaMap />

      <PlantsGrid
        plants={plants}
        eyebrow="Plant Network"
        title="Inside Every ALF Facility"
        description="Each plant is purpose-built for the customer hub it serves — from chassis to PHS, hydroforming to CED painting."
      />

      {/* Full plant addresses */}
      <section className="bg-alf-surface py-16 md:py-20" id="addresses">
        <div className="container">
          <SectionHead
            eyebrow="Plant Addresses"
            title="Every Address. Every Phone. Every Plant."
          />
          <Reveal>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {plants
                .filter((p) => p.address)
                .map((p) => (
                  <Card key={p.id} className="p-7">
                    <Badge className="mb-3">{p.shortName ?? p.state}</Badge>
                    <div className="text-sm leading-relaxed">
                      <strong className="font-heading">{p.name}</strong>
                      <br />
                      {p.address}
                      {p.phone && (
                        <>
                          <br />
                          <strong>Ph:</strong> {p.phone}
                        </>
                      )}
                      {p.fax && (
                        <>
                          <br />
                          <strong>Fax:</strong> {p.fax}
                        </>
                      )}
                    </div>
                  </Card>
                ))}

              {/* Corporate office card */}
              <Card className="border-alf-ink bg-alf-ink p-7 text-white">
                <Badge variant="light" className="mb-3">
                  Corporate Office
                </Badge>
                <div className="text-sm leading-relaxed text-white/85">
                  <strong className="font-heading text-white">
                    Gat No. 1411, Village Undri
                  </strong>
                  <br />
                  Post Bhosari, Taluka Haveli
                  <br />
                  Pune · 411 026 · Maharashtra
                  <br />
                  <strong>Ph:</strong> {siteConfig.phone}
                </div>
              </Card>
            </div>
          </Reveal>
        </div>
      </section>

      <ContactPanel />

      <CtaStrip
        eyebrow="Let's Build Tomorrow's Mobility Together"
        title="Partner with India's Engineering Tomorrow's Mobility"
        description="14 plants pan-India. 40+ years of expertise. 1700+ frames per day. Your chassis & sub-assembly partner."
        cta={{ label: "Start a Conversation", href: "#message" }}
      />
    </>
  );
}
