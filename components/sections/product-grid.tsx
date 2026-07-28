import Image from "next/image";
import type { ProductCategory } from "@/types";
import { Reveal } from "@/components/common/reveal";
import { SectionHead } from "@/components/common/section-head";
import { cn } from "@/lib/utils";

type Props = {
  items: ProductCategory[];
  eyebrow?: string;
  title?: React.ReactNode;
  description?: string;
  variant?: "feature" | "portfolio";
  bg?: "default" | "gray";
};

export function ProductGrid({
  items,
  eyebrow,
  title,
  description,
  variant = "feature",
  bg = "default",
}: Props) {
  return (
    <section
      className={cn(
        bg === "gray" ? "bg-alf-surface py-16 md:py-20" : "py-16 md:py-20",
      )}
    >
      <div className="container">
        {(eyebrow || title) && (
          <SectionHead
            eyebrow={eyebrow}
            title={title ?? ""}
            description={description}
          />
        )}
        <Reveal>
          {variant === "feature" ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((p) => (
                <FeatureCard key={p.id} item={p} />
              ))}
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {items.map((p) => (
                <PortfolioCard key={p.id} item={p} />
              ))}
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}

/**
 * Vehicle-segment card. ALF's source marketing artwork already contains the
 * segment title, frame photo and vehicle silhouettes, so we present it as-is
 * on a clean white card with a thin red accent strip — no overlay text.
 */
function FeatureCard({ item }: { item: ProductCategory }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-alf-border bg-white transition-all duration-200 hover:-translate-y-1 hover:border-alf-red hover:shadow-lift">
      <div className="relative aspect-[5/3] overflow-hidden bg-alf-surface">
        <Image
          src={item.image}
          alt={`${item.tag} — ${item.title}`}
          fill
          quality={90}
          sizes="(max-width: 1024px) 100vw, 33vw"
          className="object-contain p-4 transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="border-t border-alf-border px-6 pb-5 pt-4">
        <span className="font-heading text-[11px] font-bold uppercase tracking-[0.18em] text-alf-red">
          {item.tag}
        </span>
        <p className="mt-1.5 text-[13px] text-muted-foreground">
          {item.description}
        </p>
      </div>
    </article>
  );
}

function PortfolioCard({ item }: { item: ProductCategory }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-alf-border bg-white transition-all duration-200 hover:-translate-y-1 hover:border-alf-red hover:shadow-lift">
      <div className="relative aspect-[16/10] overflow-hidden bg-alf-surface">
        <Image
          src={item.image}
          alt={item.title}
          fill
          quality={90}
          sizes="(max-width: 1024px) 100vw, 25vw"
          className="object-contain p-5 transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="px-6 pb-7 pt-5">
        <span className="font-heading text-[11px] font-bold uppercase tracking-[0.18em] text-alf-red">
          {item.tag}
        </span>
        <h4 className="mt-2 font-heading text-[16px] font-bold leading-snug text-alf-ink">
          {item.title}
        </h4>
        <p className="mt-1.5 text-sm text-muted-foreground">
          {item.description}
        </p>
      </div>
    </article>
  );
}
