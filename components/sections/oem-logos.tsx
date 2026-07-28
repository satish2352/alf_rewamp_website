import Image from "next/image";
import { SectionHead } from "@/components/common/section-head";
import { Reveal } from "@/components/common/reveal";
import { oems } from "@/lib/data/oems";
import type { OEM } from "@/types";
import { cn } from "@/lib/utils";

// Two rails running against each other
const topRow = oems.slice(0, 5);
const bottomRow = oems.slice(5);

export function OemLogos() {
  return (
    <section className="py-16 md:py-20">
      <div className="container">
        <SectionHead
          eyebrow="Customers & OEM Partners"
          title="Expanding Customer Base, Growing Recognition"
          description="Trusted by India's leading vehicle manufacturers — Mahindra & Mahindra, Ashok Leyland, Tata Motors, Isuzu Motors, Stellantis and Daimler India."
        />
      </div>

      {/* Full-bleed rails so logos drift in and out of the viewport edges */}
      <Reveal>
        <LogoRail row={topRow} />
      </Reveal>
      <Reveal delay={0.12}>
        <LogoRail row={bottomRow} reverse className="mt-4" />
      </Reveal>
    </section>
  );
}

function LogoRail({
  row,
  reverse = false,
  className,
}: {
  row: OEM[];
  reverse?: boolean;
  className?: string;
}) {
  // Four copies: the track travels exactly half its width, so the loop is seamless
  const track = [...row, ...row, ...row, ...row];

  return (
    <div
      className={cn(
        "group relative overflow-hidden",
        "[mask-image:linear-gradient(90deg,transparent_0%,black_7%,black_93%,transparent_100%)]",
        "[-webkit-mask-image:linear-gradient(90deg,transparent_0%,black_7%,black_93%,transparent_100%)]",
        className,
      )}
    >
      <div
        className={cn(
          "flex w-max gap-4 will-change-transform",
          "group-hover:[animation-play-state:paused] motion-reduce:animate-none",
          reverse ? "animate-alf-marquee-reverse" : "animate-alf-marquee",
        )}
      >
        {track.map((oem, i) => {
          // Only the first pass is exposed to assistive tech — the rest are visual copies
          const duplicate = i >= row.length;

          return (
            <div
              key={`${oem.id}-${i}`}
              aria-hidden={duplicate}
              className="group/logo flex h-[92px] w-[190px] shrink-0 items-center justify-center rounded-xl border border-alf-border bg-white p-5 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-alf-red hover:shadow-[0_18px_36px_-20px_rgba(215,25,32,0.55)] md:w-[224px]"
            >
              <div className="relative h-full w-full">
                <Image
                  src={oem.logo}
                  alt={duplicate ? "" : oem.name}
                  fill
                  quality={95}
                  sizes="224px"
                  className="object-contain transition-transform duration-500 ease-out group-hover/logo:scale-[1.07]"
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
