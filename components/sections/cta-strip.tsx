import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/common/reveal";

type Props = {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  cta?: { label: string; href: string };
};

export function CtaStrip({ eyebrow, title, description, cta }: Props) {
  return (
    <section className="py-12 md:py-16">
      <div className="container">
        <Reveal>
          <div className="relative flex flex-col items-start justify-between gap-6 overflow-hidden rounded-2xl bg-alf-ink p-8 text-white md:flex-row md:items-center md:p-10">
            <div
              aria-hidden
              className="absolute -right-48 -top-24 h-[500px] w-[500px] rounded-full"
              style={{
                background:
                  "radial-gradient(circle, rgba(215,25,32,0.3), transparent 70%)",
              }}
            />
            <div className="relative">
              {eyebrow && (
                <span className="pill bg-white/15 text-white mb-4">
                  {eyebrow}
                </span>
              )}
              <h2 className="max-w-[20ch] text-white">{title}</h2>
              {description && (
                <p className="mt-3 max-w-[50ch] text-white/75">{description}</p>
              )}
            </div>
            {cta && (
              <Button asChild size="lg" className="relative">
                <Link href={cta.href}>
                  {cta.label}
                  <ArrowRight className="btn-arrow h-4 w-4" />
                </Link>
              </Button>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
