import type { Metadata } from "next";
import { PageHero } from "@/components/sections/page-hero";
import { CompanyOverview } from "@/components/sections/company-overview";
import { GrowthStory } from "@/components/sections/growth-story";
import { VisionMissionZ } from "@/components/sections/vision-mission-z";
import { RatingsRecognition } from "@/components/sections/ratings-recognition";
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
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
        titleTop="Four Decades of"
        titleAccent="Engineering Excellence"
        lead="Founded in 1980 in suburban Mumbai. Today: a leading auto ancillary supplying over 1,700 frames per day to India's biggest names in mobility."
        scrollTo="company-overview"
        stats={[
          {
            icon: "CalendarDays",
            value: 1980,
            plain: true,
            label: "Founded in Mumbai",
          },
          {
            icon: "Factory",
            value: 14,
            suffix: "+",
            label: "Facilities Across India",
          },
          { icon: "Cog", value: 1700, suffix: "+", label: "Frames Per Day" },
          {
            icon: "Trophy",
            value: 40,
            suffix: "+",
            label: "Years of Excellence",
          },
        ]}
      />

      <CompanyOverview />

      <GrowthStory />

      {/* Manufacturing Footprint — all 10 named plant locations */}
      <PlantsGrid
        plants={plants.filter(
          (p) =>
            ![
              "khedcity",
              "talegaon",
              "hosur-p2",
              "haridwar-p2",
              "zaheerabad-p2",
            ].includes(p.id),
        )}
        eyebrow="Manufacturing Footprint"
        title="A Plant Within Reach of Every Indian OEM Hub"
        description="Our integrated network spans Nashik, Haridwar, Chakan, Zaheerabad, Hosur, Pantnagar and Sri City — supporting customer growth wherever it happens."
      />

      <FortyYearsBanner
        cta={{ label: "Manufacturing", href: "/manufacturing" }}
      />

      <StatsStrip
        items={[
          { value: 1700, suffix: "+", label: "Frames Per Day" },
          { value: 14, label: "Pan-India Facilities" },
          { value: 7, label: "Hydroforming Presses" },
          { value: 5000, suffix: "+", label: "Employees Pan India" },
        ]}
      />

      <VisionMissionZ />

      <ValuesGrid />

      <RatingsRecognition />

      <CtaStrip
        eyebrow="Get in Touch"
        title="Partner With India's Engineering Tomorrow's Mobility"
        description="Whether it's chassis, hydroformed components or hot-stamped safety parts — let's build it together."
        cta={{ label: "Contact Our Team", href: "/contact-us" }}
      />
    </>
  );
}
