import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/common/reveal";

type Props = {
  cta?: { label: string; href: string };
};

export function FortyYearsBanner({
  cta = { label: "Our Story", href: "/about" },
}: Props) {
  return (
    <section className="py-12 md:py-16">
      <div className="container">
        <Reveal>
          <div className="relative isolate flex flex-col items-start justify-between gap-5 overflow-hidden rounded-2xl bg-alf-red p-7 text-white md:flex-row md:items-center md:p-10">
            {/* Real ALF "40 Years of Expertise" banner art */}
            <Image
              src="/images/alf/wp4c0b73e0.png"
              alt=""
              fill
              quality={90}
              sizes="100vw"
              className="absolute inset-0 -z-10 object-cover object-right opacity-60 mix-blend-screen"
              aria-hidden
            />
            <div
              aria-hidden
              className="absolute inset-0 -z-10 bg-gradient-to-r from-alf-red via-alf-red/90 to-alf-red/40"
            />
            <div className="relative max-w-[42ch]">
              <span className="inline-block rounded-full bg-white/20 px-3 py-1.5 font-heading text-[11px] font-bold uppercase tracking-[0.14em] text-white">
                Four Decades of Engineering
              </span>
              <h3 className="mt-3 text-white">
                40 Years of Expertise in an Expanding Range of Component
                Manufacturing
              </h3>
              <p className="mt-2 text-white/90">
                From chassis frames to hydroformed components, hot-stamped
                safety parts and full vehicle subassemblies.
              </p>
            </div>
            <Button
              asChild
              variant="ghost"
              className="relative border-white/40 bg-white/15"
            >
              <Link href={cta.href}>
                {cta.label}
                <ArrowRight className="btn-arrow h-4 w-4" />
              </Link>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
