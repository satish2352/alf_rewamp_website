"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

type Props = {
  eyebrow: string;
  title: React.ReactNode;
  lead: string;
  image?: string;
  images?: string[];
  video?: string;
  poster?: string;
  intervalMs?: number;
  ctaPrimary?: { label: string; href: string };
  ctaSecondary?: { label: string; href: string };
};

export function Hero({
  eyebrow,
  title,
  lead,
  image,
  images,
  video,
  poster,
  intervalMs = 1500,
  ctaPrimary,
  ctaSecondary,
}: Props) {
  const slides = images && images.length > 0 ? images : image ? [image] : [];
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (video || slides.length <= 1) return;
    const id = setInterval(() => {
      setActive((i) => (i + 1) % slides.length);
    }, intervalMs);
    return () => clearInterval(id);
  }, [video, slides.length, intervalMs]);

  return (
    <section className="relative isolate flex items-end overflow-hidden bg-alf-ink pb-16 pt-20 text-white md:pb-20 md:pt-24 md:min-h-[640px]">
      <div className="absolute inset-0 -z-20">
        {video ? (
          <video
            src={video}
            poster={poster}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden
            className="h-full w-full object-cover animate-hero-zoom"
          />
        ) : (
          slides.map((src, i) => (
            <Image
              key={src}
              src={src}
              alt=""
              fill
              priority={i === 0}
              quality={90}
              sizes="100vw"
              className={`object-cover animate-hero-zoom transition-opacity duration-700 ease-in-out ${
                i === active ? "opacity-100" : "opacity-0"
              }`}
            />
          ))
        )}
      </div>
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(180deg, rgba(10,10,10,0.55) 0%, rgba(10,10,10,0.35) 30%, rgba(10,10,10,0.85) 100%), linear-gradient(90deg, rgba(10,10,10,0.7) 0%, rgba(10,10,10,0.1) 60%)",
        }}
      />
      <div className="container">
        <span className="inline-flex items-center gap-3 rounded-full border border-white/25 px-4 py-2 font-heading text-[12px] font-bold uppercase tracking-[0.18em] text-white backdrop-blur">
          <span className="h-2 w-2 rounded-full bg-alf-red shadow-[0_0_0_4px_rgba(215,25,32,0.25)]" />
          {eyebrow}
        </span>
        <h1 className="mt-5 max-w-[18ch] text-white">{title}</h1>
        <p className="mt-5 max-w-[56ch] text-[clamp(17px,1.5vw,21px)] text-white/85">
          {lead}
        </p>
        {(ctaPrimary || ctaSecondary) && (
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            {ctaPrimary && (
              <Button asChild size="lg" className="w-full sm:w-auto">
                <Link href={ctaPrimary.href}>
                  {ctaPrimary.label}
                  <ArrowRight className="btn-arrow h-4 w-4" />
                </Link>
              </Button>
            )}
            {ctaSecondary && (
              <Button
                asChild
                size="lg"
                variant="ghost"
                className="w-full sm:w-auto"
              >
                <Link href={ctaSecondary.href}>{ctaSecondary.label}</Link>
              </Button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
