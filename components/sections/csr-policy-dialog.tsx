"use client";

import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { ArrowRight, X } from "lucide-react";

const thrustAreas = [
  "Healthcare",
  "Drinking Water",
  "Education",
  "Vocational Skills",
  "Public Libraries",
  "Employment Opportunities",
  "Rural Development",
  "Gender Equality",
  "Old Aged Homes and Orphans Homes",
  "Environment Protection",
  "Animal Welfare",
  "Promoting and development of Art and Culture",
  "Protection of National Heritage",
  "Promotion and development of rural sports",
  "Contribution to Prime Minister's National Relief Fund or any other fund set up by the Central Government for socio-economic development and relief and welfare of the scheduled castes, the scheduled tribes, other backward classes, minorities and women",
  "Any other area as may be prescribed by Schedule VII amended from time to time",
];

const committeePowers = [
  "Formulate CSR Policy and recommend the same to the Board of Directors of the Company for approval.",
  "Recommend CSR activities as stated under Schedule VII of the Act.",
  "Approve to undertake CSR activities and to separately report the same in accordance with the CSR Rules.",
  "Recommend the CSR Budget.",
  "Spend the allocated CSR amount on the CSR activities once it is approved by the Board of Directors of the Company in accordance with the Act and the CSR Rules.",
  "Create transparent monitoring mechanism for implementation of CSR Initiatives.",
  "Submit the Reports to the Board in respect of the CSR activities undertaken by the Company.",
  "Monitor CSR Policy from time to time.",
  "Monitor activities/charter of Joint Working Group (JWG) who are authorized to ensure that the CSR activities of the Company are implemented effectively.",
  "Authorize executives of the Company to attend the CSR Committee Meetings.",
];

export function CsrPolicyDialog() {
  return (
    <DialogPrimitive.Root>
      <DialogPrimitive.Trigger asChild>
        <button
          type="button"
          className="mt-4 inline-flex items-center gap-2 font-heading text-sm font-bold text-alf-red transition-colors hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-alf-red focus-visible:ring-offset-2 focus-visible:ring-offset-alf-ink"
        >
          Read More
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </DialogPrimitive.Trigger>

      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
        <DialogPrimitive.Content className="fixed left-1/2 top-1/2 z-50 flex max-h-[90vh] w-[min(960px,calc(100vw-2rem))] -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-2xl bg-white shadow-2xl outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95">
          <header className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-alf-border bg-white px-7 py-5">
            <div>
              <p className="font-heading text-[11px] font-bold uppercase tracking-[0.18em] text-alf-red">
                Policy Document
              </p>
              <DialogPrimitive.Title className="mt-1 font-heading text-xl font-extrabold leading-tight text-alf-ink md:text-2xl">
                Corporate Social Responsibility (CSR) Policy
              </DialogPrimitive.Title>
            </div>
            <DialogPrimitive.Close
              aria-label="Close"
              className="-mr-1 -mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-alf-ink/60 transition-colors hover:bg-alf-surface hover:text-alf-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-alf-red"
            >
              <X className="h-5 w-5" />
            </DialogPrimitive.Close>
          </header>

          <div className="overflow-y-auto px-7 py-6 text-[15px] leading-relaxed text-alf-ink/80">
            <Section title="Preamble">
              <p>
                The Companies Act 2013 has brought the concept of Corporate
                Social Responsibility in the limelight for all the qualifying
                companies through its &ldquo;Comply &ndash; or &ndash; Explain
                mandate.&rdquo; The concept of Corporate Social Responsibility
                has gained prominence from all avenues. Organizations have
                realized that Government alone will not be able to get success
                in its endeavor to uplift the downtrodden of Society. With the
                rapidly changing corporate environment, more functional
                autonomy, operational freedom etc., the Company has adopted CSR
                as a strategic tool for sustainable growth. For the Company in
                the present context, CSR means not only investment of funds for
                social activity but also integration of business processes with
                social processes.
              </p>
              <p>
                The concept of CSR provisions puts a formal and a greater
                responsibility on companies to set out clear framework and
                process to ensure strict compliance.
              </p>
            </Section>

            <Section title="Objective">
              <p>
                The main objective of the CSR policy is to lay down guidelines
                for the companies to make CSR a key business process for
                sustainable development for the Society. It aims at
                supplementing the role of the Government in enhancing welfare
                measures of the society based on the immediate and long-term
                social and environmental consequences of their activities. The
                Company will act as a good Corporate Citizen, subscribing to the
                principles of Global Compact for implementation.
              </p>
            </Section>

            <Section title="Constitution of CSR Committee">
              <p>
                In terms of Section 135 of the Companies Act, 2013 and the Rules
                made thereunder, the Board of Directors of the Company at its
                meeting held on 8th May 2014 constituted a CSR Committee. The
                following are its members:
              </p>
              <ul className="mt-3 space-y-1.5 pl-1">
                <li className="flex items-baseline gap-3">
                  <span className="h-1.5 w-1.5 shrink-0 translate-y-[6px] rounded-full bg-alf-red" />
                  <span>
                    <span className="font-semibold text-alf-ink">
                      Pierre D&rsquo;souza
                    </span>{" "}
                    &mdash; Director
                  </span>
                </li>
                <li className="flex items-baseline gap-3">
                  <span className="h-1.5 w-1.5 shrink-0 translate-y-[6px] rounded-full bg-alf-red" />
                  <span>
                    <span className="font-semibold text-alf-ink">
                      Joseph D&rsquo;souza
                    </span>{" "}
                    &mdash; Director
                  </span>
                </li>
              </ul>
            </Section>

            <Section title="Powers of the Committee">
              <p>The following are the powers of the CSR Committee:</p>
              <ol className="mt-3 space-y-2 pl-1">
                {committeePowers.map((power, i) => (
                  <li key={i} className="flex items-baseline gap-3">
                    <span className="font-heading text-[12px] font-bold text-alf-red">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span>{power}</span>
                  </li>
                ))}
              </ol>
            </Section>

            <Section title="Areas to be Covered">
              <p>
                While we intend to undertake all or any suitable activity as
                specified in Schedule VII to the Act, currently we focus to
                support and implement the following sectors as our thrust areas:
              </p>
              <ul className="mt-3 grid gap-x-6 gap-y-2 sm:grid-cols-2">
                {thrustAreas.map((area, i) => (
                  <li key={i} className="flex items-baseline gap-3">
                    <span className="h-1.5 w-1.5 shrink-0 translate-y-[6px] rounded-full bg-alf-red" />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4">
                The Company will review the sectors from time to time and make
                additions / deletions / clarifications to the above sectors.
              </p>
            </Section>

            <Section title="Allocation of Funds">
              <p>
                The Company shall spend not less than 2% of its average net
                profits for the immediately preceding three financial years or
                such other minimum amount as specified under the CSR Provisions.
              </p>
              <p>
                Provided further that the allocation of the funds for CSR
                activities shall not be at the cost of or in place / stead of
                the statutory / contractual obligations of the Company towards
                the government, banks and financial institutions.
              </p>
              <p>
                Provided further that the surplus arising out of the CSR
                Projects or Programs or Activities shall not form part of the
                business profits of the Company.
              </p>
            </Section>

            <Section title="Implementation">
              <p>
                This CSR Policy will be implemented from the succeeding year of
                a Financial Year in which the Company shows the net profits as
                per its audited annual financial statements. Based on the net
                profits, if any, every year, the CSR Committee will identify the
                CSR activities including the thrust areas, annual budget,
                planned expenditure and implementation schedule.
              </p>
              <p>
                Preference for CSR activities shall be given to the local areas
                where the registered office of the Company is situated. However,
                this shall not bar the Company from pursuing its CSR activities
                in any other areas.
              </p>
            </Section>

            <Section title="CSR in Collaboration or Through a Medium" last>
              <p>
                The Company will undertake its CSR activities, as approved by
                the CSR Committee, through itself or through a registered trust
                or registered society or a company established by the Company
                under Section 8 of the Companies Act, 2013.
              </p>
              <p>
                The CSR Committee will decide the mode of execution of such
                activities / projects &mdash; i.e. whether such activities will
                be carried out by a registered and approved trust or society or
                a company with an established track record of not less than
                three years in undertaking similar programs or projects, or
                whether they will be carried out by a team of persons
                specifically formed for such purpose(s), or such other mode as
                is within the scope of the CSR Provisions and most suitable for
                execution of that particular activity / project.
              </p>
              <p>
                The CSR Committee may also decide to contribute the entire or
                part of the amount to any fund as is within the scope of CSR
                Provisions.
              </p>
            </Section>
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}

function Section({
  title,
  children,
  last,
}: {
  title: string;
  children: React.ReactNode;
  last?: boolean;
}) {
  return (
    <section className={last ? "" : "mb-7 border-b border-alf-border pb-6"}>
      <h3 className="font-heading text-[15px] font-extrabold uppercase tracking-[0.12em] text-alf-ink">
        {title}
      </h3>
      <div className="mt-3 space-y-3">{children}</div>
    </section>
  );
}
