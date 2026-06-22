import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/common/reveal";

const presses = [
  { ton: "1000T", count: "" },
  { ton: "1500T", count: "" },
  { ton: "3000T", count: "×2" },
  { ton: "5000T", count: "" },
];

export function HydroformingSpotlight() {
  return (
    <section className="py-16 md:py-20">
      <div className="container">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
          <Reveal>
            <div className="relative aspect-[5/4] overflow-hidden rounded-2xl">
              <Image
                src="/images/alf/wpcbf34fe7_05.jpg"
                alt="Hydroforming press line"
                fill
                quality={90}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <Reveal>
            <div className="eyebrow">Hydroforming Spotlight</div>
            <h2 className="mt-4">7 Hydroforming Presses · 1000T to 5000T</h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              ALF offers a complete solution in hydroforming, from concept to
              production. Our dedicated design centre at Nasik leverages Altair
              HyperForm, Unigraphics NX and CATIA to deliver components —
              Trailing Arms, Suspension Links, Cradles, Cross Members, Side
              Members and Roof Rails — with proven First Time Right strength.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {presses.map((p) => (
                <PressTile key={p.ton} ton={p.ton} count={p.count} />
              ))}
            </div>
            <Button asChild variant="dark" size="lg" className="mt-8">
              <Link href="/hydroforming">
                Explore Hydroforming
                <ArrowRight className="btn-arrow h-4 w-4" />
              </Link>
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function PressTile({ ton, count }: { ton: string; count: string }) {
  return (
    <div className="group relative overflow-hidden rounded-xl border border-alf-border bg-white p-6 text-center transition-all duration-200 hover:-translate-y-0.5 hover:shadow-soft">
      <div className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-alf-red transition-transform duration-200 group-hover:scale-x-100" />
      <div className="font-heading text-3xl font-extrabold tracking-tight text-alf-red md:text-4xl">
        {ton}
      </div>
      <div className="mt-2 font-heading text-[13px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
        Press
      </div>
      {count && (
        <div className="mt-1 text-xs text-alf-text/60">{count}</div>
      )}
    </div>
  );
}
