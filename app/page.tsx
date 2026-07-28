import type { Metadata } from "next";
import { Hero } from "@/components/sections/hero";
import { BharatMobilityBanner } from "@/components/sections/bharat-mobility-banner";
import { NewsCards } from "@/components/sections/news-cards";
import { OverviewSplit } from "@/components/sections/overview-split";
import { VisionMissionCSR } from "@/components/sections/vision-mission-csr";
import { ValuesGrid } from "@/components/sections/values-grid";
import { StatsStrip } from "@/components/sections/stats-strip";
import { OemLogos } from "@/components/sections/oem-logos";
import { ManufacturingCompetencies } from "@/components/sections/manufacturing-competencies";
import { HydroformingSpotlight } from "@/components/sections/hydroforming-spotlight";
import { PlantsGrid } from "@/components/sections/plants-grid";
import { AwardsGrid } from "@/components/sections/awards-grid";
import { FortyYearsBanner } from "@/components/sections/forty-years-banner";
import { CertificationsRow } from "@/components/sections/certifications-row";
import { CtaStrip } from "@/components/sections/cta-strip";
import { plants } from "@/lib/data/plants";

export const metadata: Metadata = {
  title: "ALF Engineering — Engineering Tomorrow's Mobility",
  description:
    "Leading OE manufacturer of automotive chassis, hydroformed components, hot-stamped parts and suspension assemblies. 14 plants pan-India, 1400+ frames per day.",
};

// 8 representative plants for the home page card grid (full list lives on /contact-us & /about).
const homePlants = plants.filter((p) =>
  [
    "nashik-p1",
    "chakan",
    "zaheerabad-p1",
    "haridwar-p1",
    "pantnagar",
    "hosur-p1",
    "sricity",
    "khedcity",
  ].includes(p.id),
);

export default function HomePage() {
  return (
    <>
      <Hero
        eyebrow="Tier-1 OEM Supplier · Est. 1980"
        title={
          <>
            Engineering
            <br />
            <span className="alf-accent-gradient">
              Tomorrow&apos;s Mobility
            </span>
          </>
        }
        lead="A leading OE manufacturer of automotive chassis. ALF Engineering currently manufactures over 1,400 frames per day from its plants across India, and is the largest indigenous designer and developer of hydroformed components for the automotive industry."
        video="/videos/hero.mp4"
        poster="/images/alf/wpf5a889c1.jpg"
        ctaPrimary={{ label: "Explore Our Products", href: "/products" }}
        ctaSecondary={{ label: "Request a Quote", href: "/contact-us" }}
      />

      <BharatMobilityBanner />
      <NewsCards />
      <OverviewSplit />
      <VisionMissionCSR />
      <ValuesGrid />

      <StatsStrip
        items={[
          { value: 1400, suffix: "+", label: "Frames Per Day" },
          { value: 14, label: "Manufacturing Facilities" },
          { value: 40, suffix: "+", label: "Years of Expertise" },
          { value: 5000, suffix: "+", label: "Employees Pan India" },
        ]}
      />

      <OemLogos />
      <ManufacturingCompetencies />
      <HydroformingSpotlight />

      <PlantsGrid
        plants={homePlants}
        eyebrow="Frame Assembly Plants"
        title="14 Facilities · One Pan-India Network"
        description="ALF's main business areas are in the Chassis Frame, Front & Rear Cradles, Suspension assemblies and Hydroformed components for SUVs, MUVs & LCVs."
        variant="gray"
      />

      <AwardsGrid />
      <FortyYearsBanner />
      <CertificationsRow />

      <CtaStrip
        eyebrow="Multi-Locational Infrastructure"
        title="14 Facilities. Pan-India Presence."
        description="From Haridwar to Sri City, our integrated plants put ALF within reach of every major OEM hub in the country."
        cta={{ label: "View Plant Network", href: "/contact-us" }}
      />
    </>
  );
}
