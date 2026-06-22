import { Reveal } from "@/components/common/reveal";
import { SectionHead } from "@/components/common/section-head";
import { certifications } from "@/lib/data/certifications";
import { cn } from "@/lib/utils";

const colorMap = {
  blue: "bg-gradient-to-b from-[#2C5DA8] to-[#1F4178]",
  green: "bg-gradient-to-b from-[#2EA049] to-[#197232]",
  amber: "bg-gradient-to-b from-[#E0A82E] to-[#B27A12]",
  red: "bg-gradient-to-b from-alf-red to-[#8E0F14]",
} as const;

type Props = {
  title?: React.ReactNode;
  description?: string;
  variant?: "default" | "tight";
};

export function CertificationsRow({
  title = "All Plants Certified & Linked",
  description = "Every ALF plant is IATF Certified, with EMS & OHSAS standards in place across the network.",
  variant = "default",
}: Props) {
  return (
    <section className={variant === "tight" ? "py-16" : "py-16 md:py-20"}>
      <div className="container">
        <SectionHead
          eyebrow="Certifications & Ratings"
          title={title}
          description={description}
        />
        <Reveal>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {certifications.map((c) => (
              <div
                key={c.id}
                className="rounded-xl border border-alf-border bg-white px-4 py-5 text-center transition-all duration-200 hover:-translate-y-0.5 hover:border-alf-red hover:shadow-soft"
              >
                <div
                  className={cn(
                    "mx-auto flex h-14 w-14 items-center justify-center rounded-full text-white",
                    colorMap[c.badgeColor]
                  )}
                >
                  <span className="font-heading text-[11px] font-extrabold">
                    {c.badgeLabel}
                  </span>
                </div>
                <div className="mt-3 font-heading text-[13px] font-bold text-alf-ink">
                  {c.name}
                </div>
                {c.sub && (
                  <div className="text-[11px] text-muted-foreground">
                    {c.sub}
                  </div>
                )}
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
