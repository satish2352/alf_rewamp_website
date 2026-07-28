import Image from "next/image";
import { Check, Cog } from "lucide-react";
import { Reveal } from "@/components/common/reveal";
import { SlideIn } from "@/components/common/slide-in";

const highlights = [
  "Supplying strength. Driving mobility.",
  "1,700+ frames per day from 14 facilities pan-India",
  "2 new Greenfield plants for next-generation chassis",
];

export function CompanyOverview() {
  return (
    <section
      id="company-overview"
      className="relative isolate scroll-mt-24 overflow-hidden bg-[#F8F8F8] py-20 md:py-24 lg:py-28"
    >
      {/* Decorative field */}
      <div
        aria-hidden
        className="pointer-events-none absolute right-[4%] top-[8%] hidden h-32 w-40 bg-[radial-gradient(rgba(227,30,36,0.32)_2px,transparent_2px)] bg-[length:16px_16px] lg:block"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 bottom-[12%] hidden h-[420px] w-[420px] rounded-full border border-alf-ink/[0.05] lg:block"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(50%_40%_at_80%_10%,rgba(227,30,36,0.07)_0%,transparent_70%)]"
      />

      <div className="container">
        <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-20">
          {/* ── Editorial column ───────────────────────────── */}
          <Reveal>
            <div className="font-heading text-[12px] font-bold uppercase tracking-[0.24em] text-[#E31E24]">
              <span
                aria-hidden
                className="mr-3 inline-block h-[2px] w-8 -translate-y-1 bg-[#E31E24] align-middle"
              />
              Company Overview
            </div>

            <h2 className="mt-6 text-[clamp(1.9rem,3.4vw,2.75rem)] font-extrabold leading-[1.14] tracking-[-0.035em] text-[#111111]">
              An Auto Ancillary Born in Mumbai.
              <br />
              <span className="bg-[linear-gradient(100deg,#E31E24_0%,#B11217_100%)] bg-clip-text text-transparent">
                Built For India.
              </span>
            </h2>

            <p className="mt-7 max-w-[560px] text-[16px] leading-[1.9] text-[#667085]">
              ALF Engineering Pvt Ltd is an auto ancillary, a company
              established in 1980 in suburban Mumbai. Recognized as a leading,
              and much awarded, supplier to OE&apos;s in India, its main
              business areas are in the Chassis Frame, Front &amp; Rear Cradles,
              Suspension assemblies, Hydroformed components for SUV&apos;s,
              MUV&apos;s &amp; LCV&apos;s.
            </p>

            <p className="mt-5 max-w-[560px] text-[16px] leading-[1.9] text-[#667085]">
              It currently manufactures and supplies over{" "}
              <strong className="font-semibold text-[#111111]">
                1,700 frames per day from 14 facilities pan India
              </strong>{" "}
              to Mahindra &amp; Mahindra, Ashok-Leyland, Tata Motors, Isuzu
              Motors, Stellantis and Daimler India.
            </p>

            <ul className="mt-9 space-y-4">
              {highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3.5 text-[15px] font-semibold leading-[1.5] text-[#111111]"
                >
                  <span
                    aria-hidden
                    className="mt-0.5 grid h-[22px] w-[22px] shrink-0 place-items-center rounded-full bg-[linear-gradient(140deg,#E31E24_0%,#B11217_100%)] text-white shadow-[0_8px_18px_-8px_rgba(227,30,36,0.9)]"
                  >
                    <Check className="h-3 w-3" strokeWidth={3.5} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>

          {/* ── Visual column ──────────────────────────────── */}
          <SlideIn from="right" delay={0.15}>
            <div className="relative">
              <div className="group relative aspect-[16/11] overflow-hidden rounded-[24px] shadow-[0_34px_70px_-34px_rgba(15,23,42,0.6)]">
                <Image
                  src="/images/alf/wp89d4b1f5_05.jpg"
                  alt="Chassis production line"
                  fill
                  quality={92}
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]"
                />
                <span
                  aria-hidden
                  className="absolute inset-0 bg-[linear-gradient(160deg,transparent_35%,rgba(11,11,12,0.55)_100%)]"
                />
              </div>

              {/* Floating glass card, overlapping the image */}
              <div className="relative z-10 -mt-16 ml-auto w-[92%] rounded-[22px] border border-white/10 bg-[rgba(17,17,17,0.82)] p-7 text-white shadow-[0_30px_70px_-28px_rgba(0,0,0,0.75)] backdrop-blur-xl sm:w-[76%] lg:absolute lg:-bottom-10 lg:right-[-6%] lg:mt-0 lg:w-[300px] lg:p-8">
                <div className="flex items-start justify-between gap-4">
                  <span className="font-heading text-[13px] font-bold uppercase tracking-[0.18em] text-[#FF3F48]">
                    Our Focus
                  </span>
                  <Cog
                    aria-hidden
                    className="h-5 w-5 animate-[spin_9s_linear_infinite] text-[#FF3F48] motion-reduce:animate-none"
                  />
                </div>

                <h3 className="mt-4 text-[22px] font-extrabold leading-[1.2] tracking-[-0.025em] text-white">
                  Precision Manufacturing
                </h3>
                <p className="mt-3 text-[14px] leading-[1.75] text-white/65">
                  Advanced processes, a skilled workforce and robust quality
                  systems — delivered across every plant, every day.
                </p>

                <span
                  aria-hidden
                  className="mt-6 block h-[2px] w-14 rounded-full bg-[linear-gradient(90deg,#E31E24_0%,transparent_100%)]"
                />
              </div>
            </div>
          </SlideIn>
        </div>
      </div>
    </section>
  );
}
