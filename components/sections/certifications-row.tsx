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
    <section
      className={cn(
        "relative isolate overflow-hidden",
        variant === "tight" ? "py-16" : "py-16 md:py-20",
      )}
    >
      <div className="container">
        <SectionHead
          eyebrow="Certifications & Ratings"
          title={title}
          description={description}
        />

        <div className="relative">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {certifications.map((c, i) => (
              <Reveal key={c.id} delay={i * 0.07} className="h-full">
                <div className="group relative h-full rounded-xl border border-alf-border bg-white px-4 py-5 text-center transition-all duration-500 ease-out hover:-translate-y-1.5 hover:border-alf-red hover:shadow-[0_20px_40px_-24px_rgba(215,25,32,0.65)]">
                  <div className="relative mx-auto h-14 w-14">
                    {/* Orbiting sweep — always turning, revealed on hover */}
                    <span
                      aria-hidden
                      className="absolute -inset-[5px] animate-[spin_6s_linear_infinite] rounded-full bg-[conic-gradient(from_0deg,transparent_0deg,rgba(215,25,32,0.7)_70deg,transparent_150deg,transparent_360deg)] opacity-0 transition-opacity duration-500 group-hover:opacity-100 motion-reduce:animate-none"
                    />
                    {/* Verified pulse, radiating out while hovered */}
                    <span
                      aria-hidden
                      className="absolute inset-0 rounded-full border-2 border-alf-red/45 opacity-0 group-hover:animate-[ping_1.8s_cubic-bezier(0,0,0.2,1)_infinite] group-hover:opacity-100 motion-reduce:hidden"
                    />
                    {/* Seal */}
                    <div
                      className={cn(
                        "relative flex h-14 w-14 items-center justify-center rounded-full text-white shadow-[0_10px_20px_-10px_rgba(15,23,42,0.7)] transition-transform duration-500 ease-out group-hover:scale-[1.08]",
                        colorMap[c.badgeColor],
                      )}
                    >
                      <span className="font-heading text-[11px] font-extrabold tracking-[0.04em] transition-[letter-spacing] duration-500 ease-out group-hover:tracking-[0.12em]">
                        {c.badgeLabel}
                      </span>
                    </div>
                  </div>

                  <div className="mt-3 font-heading text-[13px] font-bold text-alf-ink transition-colors duration-500 group-hover:text-alf-red">
                    {c.name}
                  </div>
                  {c.sub && (
                    <div className="text-[11px] text-muted-foreground">
                      {c.sub}
                    </div>
                  )}

                  {/* Base rule that draws in under the seal */}
                  <span
                    aria-hidden
                    className="absolute inset-x-0 bottom-0 mx-auto h-[2px] w-0 rounded-full bg-[linear-gradient(90deg,#E8202A_0%,#FFC24A_100%)] transition-[width] duration-500 ease-out group-hover:w-2/3"
                  />
                </div>
              </Reveal>
            ))}
          </div>

          {/* Light bar that travels the row every few seconds */}
          <span
            aria-hidden
            className="pointer-events-none absolute inset-y-0 left-0 w-[14%] animate-alf-sheen bg-[linear-gradient(90deg,transparent_0%,rgba(215,25,32,0.14)_50%,transparent_100%)] blur-[2px] motion-reduce:hidden"
          />
        </div>
      </div>
    </section>
  );
}
