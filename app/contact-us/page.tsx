import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/sections/page-header";
import { IndiaMap } from "@/components/sections/india-map";
import { PlantsGrid } from "@/components/sections/plants-grid";
import { CtaStrip } from "@/components/sections/cta-strip";
import { ContactForm } from "@/components/sections/contact-form";
import { SectionHead } from "@/components/common/section-head";
import { Reveal } from "@/components/common/reveal";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Phone, Globe } from "lucide-react";
import { plants } from "@/lib/data/plants";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title:
    "Contact Us — Corporate Office, 14 Plants Pan-India, RFQ, Careers",
  description:
    "Contact ALF Engineering — Corporate Office in Pune. 14 plants across Haridwar, Pantnagar, Nashik, Chakan, Khed City, Zaheerabad, Hosur, Sri City. RFQ: koshyninan@alfengineering.com. Careers: careers@alfengineering.com",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Home", href: "/" }, { label: "Contact Us" }]}
        title={
          <>
            Let&apos;s Build
            <br />
            <span className="alf-accent-gradient">Tomorrow Together</span>
          </>
        }
        lead="We are always excited to connect with customers, partners and industry experts. Reach out to us for enquiries, partnerships or any information."
        image="/images/alf/wpf5a889c1.jpg"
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

      {/* Message form + RFQ + Careers */}
      <section className="py-16 md:py-20" id="message">
        <div className="container">
          <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-12">
            <Reveal>
              <div className="eyebrow">Send Us A Message</div>
              <h2 className="mt-4">Tell Us About Your Programme</h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Whether you have a question, require a solution, or want to
                explore new opportunities — our team is here to help.
              </p>
              <div className="mt-8">
                <ContactForm />
              </div>
            </Reveal>

            <Reveal className="flex flex-col gap-5">
              {/* RFQ */}
              <Card id="rfq" className="border-l-4 border-l-alf-red p-8">
                <Badge className="mb-4">RFQ Enquiries</Badge>
                <h3>Submit a Request For Quote</h3>
                <p className="mt-3 text-muted-foreground">
                  All enquiries / RFQ&apos;s for our products from customers, may
                  kindly be addressed to:
                </p>
                <div className="mt-4 rounded-xl bg-alf-surface p-5">
                  <strong className="font-heading">
                    {siteConfig.rfqContact.name}
                  </strong>
                  <br />
                  <Link
                    href={`mailto:${siteConfig.rfqContact.email}`}
                    className="font-semibold text-alf-red hover:underline"
                  >
                    {siteConfig.rfqContact.email}
                  </Link>
                </div>
              </Card>

              {/* Careers */}
              <Card id="careers" className="border-l-4 border-l-alf-red p-8">
                <Badge className="mb-4">Careers</Badge>
                <h3>Join the ALF Team</h3>
                <p className="mt-3 text-muted-foreground">
                  Candidates seeking employment may send their resumes to:
                </p>
                <div className="mt-4 rounded-xl bg-alf-surface p-5">
                  <Link
                    href={`mailto:${siteConfig.careersEmail}`}
                    className="font-semibold text-alf-red hover:underline"
                  >
                    {siteConfig.careersEmail}
                  </Link>
                </div>
              </Card>

              {/* Direct contact */}
              <Card className="p-8">
                <Badge className="mb-4">Direct Contact</Badge>
                <h3>Speak To Our Team</h3>
                <div className="mt-4 space-y-3">
                  <div className="flex items-center gap-3 text-base">
                    <Phone className="h-4 w-4 text-alf-red" />
                    <strong>{siteConfig.phone}</strong>
                  </div>
                  <div className="flex items-center gap-3 text-base">
                    <Globe className="h-4 w-4 text-alf-red" />
                    <Link
                      href="https://www.alfengineering.com"
                      className="hover:text-alf-red"
                    >
                      www.alfengineering.com
                    </Link>
                  </div>
                </div>
              </Card>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaStrip
        eyebrow="Let's Build Tomorrow's Mobility Together"
        title="Partner with India's Engineering Tomorrow's Mobility"
        description="14 plants pan-India. 40+ years of expertise. 1700+ frames per day. Your chassis & sub-assembly partner."
        cta={{ label: "Start a Conversation", href: "#message" }}
      />
    </>
  );
}
