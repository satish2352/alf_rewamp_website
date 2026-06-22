import Image from "next/image";
import { SectionHead } from "@/components/common/section-head";
import { Reveal } from "@/components/common/reveal";
import { oems } from "@/lib/data/oems";

export function OemLogos() {
  return (
    <section className="py-16 md:py-20">
      <div className="container">
        <SectionHead
          eyebrow="Customers & OEM Partners"
          title="Expanding Customer Base, Growing Recognition"
          description="Trusted by India's leading vehicle manufacturers — Mahindra & Mahindra, Ashok Leyland, Tata Motors, Isuzu Motors, Stellantis and Daimler India."
        />
        <Reveal>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-4 lg:grid-cols-5">
            {oems.map((oem) => (
              <div
                key={oem.id}
                className="flex h-[92px] items-center justify-center rounded-xl border border-alf-border bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-alf-red hover:shadow-soft"
              >
                <div className="relative h-full w-full">
                  <Image
                    src={oem.logo}
                    alt={oem.name}
                    fill
                    quality={95}
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                    className="object-contain"
                  />
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
