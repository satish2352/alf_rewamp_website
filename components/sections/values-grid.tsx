"use client";

import { motion, useReducedMotion } from "framer-motion";
import { RevealWords } from "@/components/common/reveal-words";
import { values } from "@/lib/data/values";
import { cn } from "@/lib/utils";

// Angled corner, cut like a machined plate
const CUT =
  "[clip-path:polygon(0_0,calc(100%_-_36px)_0,100%_36px,100%_100%,0_100%)]";

export function ValuesGrid() {
  const reduce = useReducedMotion();

  return (
    <section className="relative isolate overflow-hidden py-16 md:py-20">
      {/* Field */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-20 bg-[linear-gradient(rgba(17,17,17,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(17,17,17,0.03)_1px,transparent_1px)] bg-[length:60px_60px] [mask-image:radial-gradient(70%_55%_at_50%_25%,black,transparent)]"
      />
      <span
        aria-hidden
        className="hidden md:block animate-alf-drift pointer-events-none absolute -left-36 top-1/3 -z-20 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle,rgba(227,30,36,0.09)_0%,transparent_68%)] blur-3xl"
      />

      <div className="container relative">
        {/* Header */}
        <div className="max-w-[760px]">
          <motion.span
            initial={reduce ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="inline-flex items-center gap-2.5 rounded-full border border-[#E31E24]/25 bg-[#E31E24]/[0.07] px-4 py-2 font-heading text-[12px] font-bold uppercase tracking-[0.24em] text-[#E31E24]"
          >
            <span
              aria-hidden
              className="h-1.5 w-1.5 rounded-full bg-[#E31E24]"
            />
            Our Values
          </motion.span>

          <h2 className="mt-6 text-[clamp(1.9rem,4.2vw,3.25rem)] font-extrabold leading-[1.1] tracking-[-0.04em] text-[#111111]">
            <RevealWords
              segments={[
                { text: "The Principles That", className: "text-[#111111]" },
                {
                  text: "Build Our Frames",
                  className:
                    "bg-[linear-gradient(100deg,#FF5965_0%,#E31E24_45%,#B11217_100%)] bg-clip-text text-transparent",
                },
              ]}
              stagger={0.045}
            />
          </h2>
        </div>

        {/* Machined plates, staggered like a stepped assembly */}
        <div className="mt-12 grid gap-5 md:mt-14 md:grid-cols-2 lg:grid-cols-3">
          {values.map((value, i) => (
            <motion.div
              key={value.id}
              initial={reduce ? false : { opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -70px 0px" }}
              transition={{
                duration: 0.8,
                ease: [0.22, 1, 0.36, 1],
                delay: (i % 3) * 0.08,
              }}
              className="group h-full"
            >
              <div
                className={cn(
                  "h-full bg-[linear-gradient(150deg,rgba(227,30,36,0.45)_0%,rgba(255,194,74,0.35)_45%,rgba(17,17,17,0.12)_100%)] p-px transition-transform duration-500 ease-out group-hover:-translate-y-2",
                  CUT,
                )}
              >
                <article
                  className={cn(
                    "relative flex h-full flex-col overflow-hidden bg-white p-6 transition-shadow md:p-7 duration-500 group-hover:shadow-[0_34px_64px_-34px_rgba(227,30,36,0.5)]",
                    CUT,
                  )}
                >
                  {/* Brand fill rising from the base */}
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-0 -z-10 origin-bottom scale-y-0 bg-[linear-gradient(158deg,#E31E24_0%,#C4161D_46%,#8E0F14_100%)] transition-transform duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100"
                  />
                  {/* Machined hatch in the corner */}
                  <span
                    aria-hidden
                    className="alf-mask-br pointer-events-none absolute -bottom-2 -right-2 -z-10 h-24 w-24 bg-[repeating-linear-gradient(135deg,rgba(17,17,17,0.12)_0px,rgba(17,17,17,0.12)_1px,transparent_1px,transparent_7px)] transition-opacity duration-500 group-hover:opacity-0"
                  />

                  <span className="font-heading text-[34px] font-extrabold leading-none tracking-[-0.05em] text-[#111111]/[0.12] transition-colors duration-500 ease-out group-hover:text-white/35">
                    {value.number}
                  </span>

                  <h4 className="mt-5 text-[18px] leading-tight text-[#111111] transition-colors duration-500 ease-out group-hover:text-white">
                    {value.title}
                  </h4>

                  <span
                    aria-hidden
                    className="mt-3 block h-[2px] w-10 rounded-full bg-[linear-gradient(90deg,#E31E24_0%,#FFC24A_100%)] transition-all duration-500 ease-out group-hover:w-20 group-hover:bg-white group-hover:bg-none"
                  />

                  <p className="mt-3.5 text-[14.5px] leading-[1.75] text-[#666666] transition-colors duration-500 ease-out group-hover:text-white/80">
                    {value.description}
                  </p>
                </article>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
