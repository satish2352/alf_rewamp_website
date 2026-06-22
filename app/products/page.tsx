import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHeader } from "@/components/sections/page-header";
import { SplitSection } from "@/components/sections/split-section";
import { ProductGrid } from "@/components/sections/product-grid";
import { CtaStrip } from "@/components/sections/cta-strip";
import { SectionHead } from "@/components/common/section-head";
import { Reveal } from "@/components/common/reveal";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Hexagon } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import {
  productCategories,
  vehicleSegments,
  productPortfolio,
  hotStampedComponents,
  chassisComponents,
} from "@/lib/data/products";

export const metadata: Metadata = {
  title:
    "Products — Chassis · Hydroformed · Hot Stamped · Suspension Assemblies",
  description:
    "ALF Engineering's product portfolio: Chassis, Hydroformed Parts, Suspension Assemblies, Stampings, Hot Stamped Parts, Loadbodies — for SCV/Light Trucks, SUV, Crossover, LCV, Tractor, EV 3-Wheelers.",
};

export default function ProductsPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Home", href: "/" }, { label: "Products" }]}
        title={
          <>
            Built For
            <br />
            <span className="alf-accent-gradient">Excellence</span>
          </>
        }
        lead="ALF Engineering specializes in manufacturing high strength, precision engineered components and assemblies for the automotive industry — supplied directly as OE."
        image="/images/alf/wpf5a889c1.jpg"
      />

      {/* Product category tags */}
      <section className="py-12 md:py-16">
        <div className="container">
          <Reveal>
            <div className="text-center">
              <p className="mx-auto max-w-[640px] text-muted-foreground">
                ALF manufactures the following products. All these are only
                supplied as OE directly to the vehicle manufacturers:
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-2">
                {productCategories.map((cat, i) => (
                  <span
                    key={cat}
                    className={
                      i === 0
                        ? "rounded-full bg-alf-red px-4 py-2 font-heading text-[14px] font-semibold text-white"
                        : "rounded-full border border-alf-border bg-white px-4 py-2 font-heading text-[14px] font-semibold text-alf-text transition-colors hover:border-alf-red hover:text-alf-red"
                    }
                  >
                    {cat}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <ProductGrid
        items={vehicleSegments}
        eyebrow="Vehicle Platforms"
        title="Serving Diverse Automotive Segments"
        variant="feature"
      />

      <SplitSection
        eyebrow="Load Bodies"
        title="Heavy-Duty Bodies Built For Indian Roads"
        body={
          <p>
            ALF designs and manufactures load bodies optimized for Indian
            commercial use — combining durability, payload efficiency and
            competitive cost.
          </p>
        }
        image="/images/alf/wpe783dbff_05.jpg"
        imageAlt="Load body"
      />

      {/* Hot stamped parts dark section */}
      <section className="bg-alf-ink py-16 text-white md:py-20">
        <div className="container">
          <SectionHead
            eyebrow="New Capability"
            title="ALF Has Recently Developed & Commenced Supply of Hot Stamped Parts"
            description="Crash-worthy, safety-critical components manufactured at our state-of-the-art Khed City PHS facility."
            invert
          />
          <Reveal>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
              {hotStampedComponents.map((c) => (
                <div
                  key={c}
                  className="rounded-2xl border border-white/10 bg-[#141414] p-6 text-center transition-colors hover:border-alf-red/40"
                >
                  <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-xl bg-alf-red/15 text-alf-red">
                    <Hexagon className="h-6 w-6" />
                  </div>
                  <h4 className="mt-4 text-white">{c}</h4>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Chassis subassembly component grid */}
      <section className="py-16 md:py-20">
        <div className="container">
          <SectionHead
            eyebrow="Chassis Sub-Assemblies"
            title="Our Component Portfolio"
            description="Engineered for strength, durability and consistent supply across Indian OEM platforms."
          />
          <Reveal>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
              {chassisComponents.map((c) => (
                <Card
                  key={c.code}
                  className="flex flex-col items-center p-5 text-center transition-all hover:-translate-y-0.5 hover:border-alf-red hover:shadow-soft"
                >
                  <div className="relative h-20 w-full">
                    <Image
                      src={c.image}
                      alt={`${c.code} — ${c.label}`}
                      fill
                      quality={90}
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                      className="object-contain"
                    />
                  </div>
                  <div className="mt-3 font-heading text-xl font-extrabold tracking-tight text-alf-red">
                    {c.code}
                  </div>
                  <div className="mt-1 font-heading text-[11px] font-bold uppercase tracking-[0.12em] text-muted-foreground">
                    {c.label}
                  </div>
                </Card>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <ProductGrid
        items={productPortfolio}
        eyebrow="Our Product Portfolio"
        title="From Pillars to Frames. Built To Spec."
        variant="portfolio"
        bg="gray"
      />

      {/* Segments strip */}
      <section className="bg-alf-ink py-12 text-white md:py-16">
        <div className="container">
          <SectionHead
            eyebrow="Serving Diverse Automotive Segments"
            title="From Passenger Vehicles to Tractors & EV 3-Wheelers"
            invert
          />
          <Reveal>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
              {[
                "Passenger Vehicles",
                "SUV & MPV",
                "Commercial Vehicles",
                "LCV",
                "Tractors",
                "3 Wheelers",
              ].map((s) => (
                <div
                  key={s}
                  className="rounded-2xl border border-white/10 bg-[#141414] p-6 text-center"
                >
                  <h4 className="text-base text-white">{s}</h4>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* RFQ CTA */}
      <section className="py-12 md:py-16">
        <div className="container">
          <Reveal>
            <div className="relative flex flex-col items-start justify-between gap-6 overflow-hidden rounded-2xl bg-alf-ink p-8 text-white md:flex-row md:items-center md:p-10">
              <div
                aria-hidden
                className="absolute -right-48 -top-24 h-[500px] w-[500px] rounded-full"
                style={{
                  background:
                    "radial-gradient(circle, rgba(215,25,32,0.3), transparent 70%)",
                }}
              />
              <div className="relative">
                <Badge variant="light" className="mb-4">
                  Request for Quote
                </Badge>
                <h2 className="text-white">
                  Need a custom chassis or sub-assembly?
                </h2>
                <p className="mt-3 max-w-[60ch] text-white/75">
                  Address all RFQs to{" "}
                  <strong className="text-white">
                    {siteConfig.rfqContact.name}
                  </strong>{" "}
                  at{" "}
                  <Link
                    href={`mailto:${siteConfig.rfqContact.email}`}
                    className="font-bold text-alf-red"
                  >
                    {siteConfig.rfqContact.email}
                  </Link>
                </p>
              </div>
              <Link
                href="/contact-us"
                className="relative inline-flex items-center gap-2 rounded-full bg-alf-red px-7 py-3 font-heading text-[15px] font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-alf-red-dark hover:shadow-red"
              >
                Submit RFQ
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

