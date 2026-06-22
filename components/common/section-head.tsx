import { cn } from "@/lib/utils";
import { Reveal } from "./reveal";

type Props = {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "center" | "left";
  invert?: boolean;
  className?: string;
};

export function SectionHead({
  eyebrow,
  title,
  description,
  align = "center",
  invert = false,
  className,
}: Props) {
  return (
    <Reveal
      className={cn(
        "max-w-[760px] mb-10 md:mb-12",
        align === "center" ? "mx-auto text-center" : "text-left",
        className
      )}
    >
      {eyebrow && <div className={cn("eyebrow", align === "center" && "justify-center")}>{eyebrow}</div>}
      <h2
        className={cn(
          "mt-3",
          invert ? "text-white" : "text-alf-ink"
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-3 text-[17px] leading-relaxed",
            invert ? "text-white/70" : "text-muted-foreground"
          )}
        >
          {description}
        </p>
      )}
    </Reveal>
  );
}
