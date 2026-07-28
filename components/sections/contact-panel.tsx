"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Briefcase, FileText, Globe, Mail, Phone } from "lucide-react";
import { ContactForm } from "@/components/sections/contact-form";
import { RevealWords } from "@/components/common/reveal-words";
import { siteConfig } from "@/lib/site-config";

export function ContactPanel() {
  const reduce = useReducedMotion();

  return (
    <section
      id="message"
      className="relative isolate overflow-hidden bg-[#FAFAFA] py-12 md:py-16"
    >
      {/* Engineering field */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-20 bg-[linear-gradient(rgba(17,17,17,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(17,17,17,0.035)_1px,transparent_1px)] bg-[length:64px_64px] [mask-image:radial-gradient(80%_62%_at_50%_25%,black,transparent)]"
      />
      <span
        aria-hidden
        className="hidden md:block animate-alf-drift pointer-events-none absolute -left-40 top-1/4 -z-20 h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,rgba(227,30,36,0.10)_0%,transparent_68%)] blur-3xl"
      />
      <span
        aria-hidden
        className="hidden md:block animate-alf-float pointer-events-none absolute -right-36 bottom-0 -z-20 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle,rgba(227,30,36,0.08)_0%,transparent_66%)] blur-3xl"
      />
      <span
        aria-hidden
        className="alf-noise pointer-events-none absolute inset-0 -z-20 opacity-[0.05]"
      />

      <div className="container relative">
        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-8">
          {/* ── Form panel ─────────────────────────────── */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 34 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -80px 0px" }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-[30px] bg-[linear-gradient(150deg,rgba(227,30,36,0.35)_0%,rgba(255,194,74,0.28)_45%,rgba(17,17,17,0.10)_100%)] p-px shadow-[0_36px_72px_-44px_rgba(17,17,17,0.6)]"
          >
            <div className="relative overflow-hidden rounded-[29px] bg-white/85 p-6 backdrop-blur-xl md:p-8">
              {/* Corner wash */}
              <span
                aria-hidden
                className="pointer-events-none absolute -right-24 -top-28 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(227,30,36,0.12)_0%,transparent_70%)] blur-2xl"
              />

              <div className="relative">
                <span className="inline-flex items-center gap-2.5 rounded-full border border-[#E31E24]/25 bg-[#E31E24]/[0.07] px-4 py-2 font-heading text-[12px] font-bold uppercase tracking-[0.24em] text-[#E31E24]">
                  <span
                    aria-hidden
                    className="relative flex h-1.5 w-1.5 shrink-0"
                  >
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#E31E24] opacity-70" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#E31E24]" />
                  </span>
                  Send Us A Message
                </span>

                <h2 className="mt-5 text-[clamp(1.6rem,3vw,2.25rem)] font-extrabold leading-[1.12] tracking-[-0.04em] text-[#111111]">
                  <RevealWords
                    segments={[
                      { text: "Tell Us About", className: "text-[#111111]" },
                      {
                        text: "Your Programme",
                        className:
                          "bg-[linear-gradient(100deg,#FF5965_0%,#E31E24_45%,#B11217_100%)] bg-clip-text text-transparent",
                      },
                    ]}
                    stagger={0.045}
                  />
                </h2>

                <p className="mt-3 max-w-[560px] text-[14px] leading-[1.7] text-[#666666] md:text-[15px]">
                  Whether you have a question, require a solution, or want to
                  explore new opportunities — our team is here to help.
                </p>

                <div className="mt-7">
                  <ContactForm />
                </div>
              </div>
            </div>
          </motion.div>

          {/* ── Contact rail ───────────────────────────── */}
          <div className="flex flex-col gap-4">
            <ContactCard
              id="rfq"
              index={0}
              reduce={Boolean(reduce)}
              icon={FileText}
              label="RFQ Enquiries"
              title="Submit a Request For Quote"
              body="All enquiries / RFQ's for our products from customers, may kindly be addressed to:"
            >
              <Link
                href={`mailto:${siteConfig.rfqContact.email}`}
                className="group/link flex items-center gap-3.5 rounded-2xl border border-[#111111]/[0.08] bg-white px-4 py-3 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-[#E31E24]/40 hover:shadow-[0_18px_36px_-24px_rgba(227,30,36,0.8)]"
              >
                <span
                  aria-hidden
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#E31E24]/[0.08] text-[#E31E24] transition-colors duration-300 group-hover/link:bg-[linear-gradient(140deg,#E31E24_0%,#B11217_100%)] group-hover/link:text-white"
                >
                  <Mail className="h-4 w-4" strokeWidth={2} />
                </span>
                <span className="min-w-0">
                  <span className="block font-heading text-[14px] font-bold text-[#111111]">
                    {siteConfig.rfqContact.name}
                  </span>
                  <span className="block truncate text-[14px] font-semibold text-[#E31E24]">
                    {siteConfig.rfqContact.email}
                  </span>
                </span>
              </Link>
            </ContactCard>

            <ContactCard
              id="careers"
              index={1}
              reduce={Boolean(reduce)}
              icon={Briefcase}
              label="Careers"
              title="Join the ALF Team"
              body="Candidates seeking employment may send their resumes to:"
            >
              <Link
                href={`mailto:${siteConfig.careersEmail}`}
                className="group/link flex items-center gap-3.5 rounded-2xl border border-[#111111]/[0.08] bg-white px-4 py-3 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-[#E31E24]/40 hover:shadow-[0_18px_36px_-24px_rgba(227,30,36,0.8)]"
              >
                <span
                  aria-hidden
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#E31E24]/[0.08] text-[#E31E24] transition-colors duration-300 group-hover/link:bg-[linear-gradient(140deg,#E31E24_0%,#B11217_100%)] group-hover/link:text-white"
                >
                  <Mail className="h-4 w-4" strokeWidth={2} />
                </span>
                <span className="truncate text-[14px] font-semibold text-[#E31E24]">
                  {siteConfig.careersEmail}
                </span>
              </Link>
            </ContactCard>

            <ContactCard
              index={2}
              reduce={Boolean(reduce)}
              icon={Phone}
              label="Direct Contact"
              title="Speak To Our Team"
            >
              <div className="grid gap-2">
                <a
                  href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
                  className="group/link flex items-center gap-3.5 rounded-2xl border border-[#111111]/[0.08] bg-white px-4 py-3 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-[#E31E24]/40 hover:shadow-[0_18px_36px_-24px_rgba(227,30,36,0.8)]"
                >
                  <span
                    aria-hidden
                    className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#E31E24]/[0.08] text-[#E31E24] transition-colors duration-300 group-hover/link:bg-[linear-gradient(140deg,#E31E24_0%,#B11217_100%)] group-hover/link:text-white"
                  >
                    <Phone className="h-4 w-4" strokeWidth={2} />
                  </span>
                  <span className="font-heading text-[15px] font-bold text-[#111111]">
                    {siteConfig.phone}
                  </span>
                </a>

                <Link
                  href="https://www.alfengineering.com"
                  className="group/link flex items-center gap-3.5 rounded-2xl border border-[#111111]/[0.08] bg-white px-4 py-3 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-[#E31E24]/40 hover:shadow-[0_18px_36px_-24px_rgba(227,30,36,0.8)]"
                >
                  <span
                    aria-hidden
                    className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#E31E24]/[0.08] text-[#E31E24] transition-colors duration-300 group-hover/link:bg-[linear-gradient(140deg,#E31E24_0%,#B11217_100%)] group-hover/link:text-white"
                  >
                    <Globe className="h-4 w-4" strokeWidth={2} />
                  </span>
                  <span className="text-[15px] font-semibold text-[#111111]">
                    www.alfengineering.com
                  </span>
                </Link>
              </div>
            </ContactCard>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactCard({
  id,
  index,
  reduce,
  icon: Icon,
  label,
  title,
  body,
  children,
}: {
  id?: string;
  index: number;
  reduce: boolean;
  icon: typeof Phone;
  label: string;
  title: string;
  body?: string;
  children: React.ReactNode;
}) {
  return (
    <motion.article
      id={id}
      initial={reduce ? false : { opacity: 0, x: 28 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      transition={{
        duration: 0.75,
        ease: [0.22, 1, 0.36, 1],
        delay: 0.1 + index * 0.1,
      }}
      className="group relative scroll-mt-28 overflow-hidden rounded-[26px] border border-white/70 bg-white/70 p-6 shadow-[0_24px_50px_-34px_rgba(17,17,17,0.55)] backdrop-blur-xl transition-all duration-500 ease-out hover:-translate-y-1.5 hover:border-[#E31E24]/30 hover:shadow-[0_34px_62px_-32px_rgba(227,30,36,0.45)]"
    >
      {/* Accent rail down the leading edge */}
      <span
        aria-hidden
        className="absolute inset-y-0 left-0 w-[3px] origin-top scale-y-100 bg-[linear-gradient(180deg,#E31E24_0%,rgba(227,30,36,0.15)_100%)] transition-transform duration-500 ease-out"
      />
      {/* Wash that warms on hover */}
      <span
        aria-hidden
        className="pointer-events-none absolute -right-16 -top-20 h-52 w-52 rounded-full bg-[radial-gradient(circle,rgba(227,30,36,0.14)_0%,transparent_70%)] opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
      />

      <div className="relative flex items-center gap-3">
        <span className="grid h-11 w-11 place-items-center rounded-[14px] bg-[linear-gradient(140deg,#E31E24_0%,#B11217_100%)] text-white shadow-[0_14px_26px_-12px_rgba(227,30,36,0.95)] transition-transform duration-500 ease-out group-hover:-rotate-6 group-hover:scale-105">
          <Icon className="h-5 w-5" strokeWidth={1.9} />
        </span>
        <span className="font-heading text-[11px] font-bold uppercase tracking-[0.2em] text-[#E31E24]">
          {label}
        </span>
      </div>

      <h3 className="relative mt-4 text-[18px] font-extrabold leading-[1.25] tracking-[-0.03em] text-[#111111]">
        {title}
      </h3>

      {body && (
        <p className="relative mt-2.5 text-[13.5px] leading-[1.65] text-[#666666]">
          {body}
        </p>
      )}

      <div className="relative mt-4">{children}</div>
    </motion.article>
  );
}
