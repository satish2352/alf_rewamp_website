import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { RevealWords } from "@/components/common/reveal-words";
import { SlideIn } from "@/components/common/slide-in";
import { OperationsShowcase } from "@/components/sections/operations-showcase";
import { CoreStrengths } from "@/components/sections/core-strengths";

// Warm brand spectrum — painted into a 2px shell around both cards
const BORDER =
  "bg-[linear-gradient(135deg,#E8202A_0%,#FF5965_26%,#FFC24A_50%,#FF5965_74%,#9E1017_100%)] p-[2px]";

export function OverviewSplit() {
  return (
    <section className="relative isolate overflow-hidden bg-[#FAFAFA] pb-20 pt-14 md:pt-16 lg:pb-[120px] lg:pt-20">
      <div className="container">
        {/* Photo left, floating card overlapping from the right */}
        <div className="relative lg:grid lg:grid-cols-12 lg:items-start lg:pb-[56px]">
          <SlideIn
            from="left"
            className="lg:col-start-1 lg:col-span-7 lg:row-start-1"
          >
            <div
              className={`rounded-[14px] shadow-[0_18px_40px_rgba(0,0,0,0.10)] ${BORDER}`}
            >
              {/* 3:2, exactly as the reference */}
              <div className="group relative aspect-[3/2] overflow-hidden rounded-[12px]">
                <Image
                  src="/images/alf/wp9616411c_05.jpg"
                  alt="Robotic welding line for automotive chassis"
                  fill
                  quality={90}
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.05]"
                />
              </div>
            </div>
          </SlideIn>

          {/* Flowing brand linework — soft, drawn, no hard grid */}
          <svg
            aria-hidden
            viewBox="0 0 260 150"
            fill="none"
            className="pointer-events-none absolute -top-6 right-0 hidden h-[150px] w-[260px] lg:block"
          >
            <defs>
              <linearGradient id="alf-flow" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#E8202A" stopOpacity="0" />
                <stop offset="45%" stopColor="#E8202A" stopOpacity="0.55" />
                <stop offset="100%" stopColor="#FFC24A" stopOpacity="0.35" />
              </linearGradient>
            </defs>
            <path
              d="M4 122C58 122 74 18 132 18s70 62 124 62"
              stroke="url(#alf-flow)"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <path
              d="M4 138C64 138 82 42 140 42s70 58 116 58"
              stroke="url(#alf-flow)"
              strokeWidth="1.25"
              strokeLinecap="round"
              opacity="0.65"
            />
            <path
              d="M12 150C72 150 92 66 150 66s66 54 106 54"
              stroke="url(#alf-flow)"
              strokeWidth="1"
              strokeLinecap="round"
              opacity="0.4"
            />
          </svg>

          {/* Warm light pooling under the card's outer corner */}
          <span
            aria-hidden
            className="pointer-events-none absolute -bottom-16 right-[-60px] hidden h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(232,32,42,0.16)_0%,rgba(255,194,74,0.10)_45%,transparent_72%)] blur-2xl lg:block"
          />
          <span
            aria-hidden
            className="pointer-events-none absolute -bottom-6 right-6 hidden h-32 w-32 rounded-full border border-alf-red/15 lg:block"
          />

          <SlideIn
            from="bottom-right"
            delay={0.18}
            className="relative z-10 -mt-10 px-4 sm:px-8 lg:col-start-7 lg:col-span-6 lg:row-start-1 lg:mt-[52px] lg:px-0"
          >
            <div
              className={`rounded-[18px] shadow-[0_24px_60px_rgba(0,0,0,0.10)] ${BORDER}`}
            >
              <div className="rounded-[16px] bg-white p-8 sm:p-10 lg:p-[42px]">
                <div className="font-heading text-[13px] font-bold uppercase leading-none tracking-[0.19em] text-alf-red">
                  Who We Are
                </div>
                <span
                  aria-hidden
                  className="mt-3 block h-[3px] w-[57px] bg-alf-red"
                />

                <h2 className="mt-[22px] text-[28px] font-extrabold leading-[1.2] tracking-[-0.025em] md:text-[34px]">
                  <RevealWords
                    segments={[
                      {
                        text: "India's Indigenous Leader in",
                        className: "text-[#1A1A1A]",
                      },
                      {
                        text: "Chassis & Hydroformed Components",
                        className: "text-alf-red",
                      },
                    ]}
                  />
                </h2>

                <SlideIn from="up" delay={0.35}>
                  <p className="mt-6 text-[15.5px] leading-[1.6] text-[#667085]">
                    <span className="font-semibold text-alf-red">
                      ALF Engineering Pvt Ltd
                    </span>{" "}
                    is a leading OE manufacturer of automotive chassis, with a
                    Hydroforming facility operational at Nasik, supported by a
                    design centre dedicated to chassis design and development.
                  </p>
                </SlideIn>

                <SlideIn from="up" delay={0.45}>
                  <p className="mt-4 text-[15.5px] leading-[1.6] text-[#667085]">
                    ALF also manufactures and supplies assemblies and parts for
                    suspensions — both Front and Rear — including cradles,
                    control arms and links. In recent years more companies have
                    come to accept the competence and commitment of ALF to
                    develop critical Hydroformed components and assemblies for
                    chassis and suspension.
                  </p>
                </SlideIn>

                <SlideIn from="up" delay={0.55}>
                  <Link
                    href="/about"
                    className="group mt-7 inline-flex items-center gap-[14px]"
                  >
                    <span className="font-heading text-[15px] font-bold text-[#1A1A1A] transition-colors duration-300 group-hover:text-alf-red">
                      Discover More About ALF
                    </span>
                    <span
                      aria-hidden
                      className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-alf-red text-white shadow-[0_12px_26px_-12px_rgba(215,25,32,0.85)] transition-all duration-300 ease-out group-hover:scale-105 group-hover:shadow-[0_16px_34px_-10px_rgba(215,25,32,0.95)]"
                    >
                      <ArrowRight className="btn-arrow h-4 w-4" />
                    </span>
                  </Link>
                </SlideIn>
              </div>
            </div>
          </SlideIn>
        </div>
      </div>

      {/* Operations — interactive process showcase, own 1400px frame */}
      <OperationsShowcase />

      {/* Core strengths — full-width capability panels */}
      <CoreStrengths />
    </section>
  );
}
