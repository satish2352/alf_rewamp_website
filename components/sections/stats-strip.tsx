import { Counter } from "@/components/common/counter";
import { cn } from "@/lib/utils";

type Stat = { value: number; prefix?: string; suffix?: string; label: string };

type Props = {
  items: Stat[];
  variant?: "dark" | "light";
  className?: string;
};

export function StatsStrip({ items, variant = "dark", className }: Props) {
  return (
    <section
      className={cn(
        variant === "dark" ? "bg-alf-ink text-white" : "bg-white",
        "py-2",
        className,
      )}
    >
      <div className="container">
        <div
          className={cn(
            "grid border-y",
            variant === "dark" ? "border-white/10" : "border-alf-border",
            items.length === 4
              ? "grid-cols-2 md:grid-cols-4"
              : "grid-cols-2 md:grid-cols-3",
          )}
        >
          {items.map((s, i) => (
            <div
              key={s.label}
              className={cn(
                "px-5 py-8 sm:px-7 sm:py-10",
                // Mobile (2 cols): right border on left items, bottom border on top items
                variant === "dark"
                  ? "border-white/10 [&:nth-child(odd)]:border-r md:[&:nth-child(odd)]:border-r-0 [&:not(:nth-last-child(-n+2))]:border-b md:[&:not(:nth-last-child(-n+2))]:border-b-0"
                  : "border-alf-border [&:nth-child(odd)]:border-r md:[&:nth-child(odd)]:border-r-0 [&:not(:nth-last-child(-n+2))]:border-b md:[&:not(:nth-last-child(-n+2))]:border-b-0",
                // Desktop: right border between consecutive items (unchanged from before)
                i < items.length - 1 &&
                  (variant === "dark"
                    ? "md:border-r md:border-white/10"
                    : "md:border-r md:border-alf-border"),
              )}
            >
              <div className="alf-accent-gradient font-heading text-[clamp(2.25rem,4vw,3.5rem)] font-extrabold leading-none tracking-tight">
                <Counter to={s.value} prefix={s.prefix} suffix={s.suffix} />
              </div>
              <div
                className={cn(
                  "mt-2 font-heading text-[13px] font-semibold uppercase tracking-[0.14em]",
                  variant === "dark"
                    ? "text-white/70"
                    : "text-muted-foreground",
                )}
              >
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
