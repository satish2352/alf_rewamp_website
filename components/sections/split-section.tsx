import Image from "next/image";
import { Reveal } from "@/components/common/reveal";
import { cn } from "@/lib/utils";

type Props = {
  eyebrow?: string;
  title: React.ReactNode;
  body: React.ReactNode;
  image: string;
  imageAlt: string;
  reverse?: boolean;
  bg?: "default" | "gray" | "dark";
};

export function SplitSection({
  eyebrow,
  title,
  body,
  image,
  imageAlt,
  reverse = false,
  bg = "default",
}: Props) {
  const bgClass =
    bg === "gray"
      ? "bg-alf-surface"
      : bg === "dark"
        ? "bg-alf-ink text-white"
        : "";
  return (
    <section className={cn("py-16 md:py-20", bgClass)}>
      <div className="container">
        <div
          className={cn(
            "grid items-center gap-10 lg:grid-cols-2 lg:gap-12",
            reverse && "lg:grid-flow-dense",
          )}
        >
          <Reveal className={reverse ? "lg:col-start-2" : ""}>
            {eyebrow && <div className="eyebrow">{eyebrow}</div>}
            <h2 className={cn("mt-4", bg === "dark" && "text-white")}>
              {title}
            </h2>
            <div
              className={cn(
                "mt-6 space-y-4 text-lg leading-relaxed",
                bg === "dark" ? "text-white/75" : "text-muted-foreground",
              )}
            >
              {body}
            </div>
          </Reveal>
          <Reveal>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-alf-surface">
              <Image
                src={image}
                alt={imageAlt}
                fill
                quality={90}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
