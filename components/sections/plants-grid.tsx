import { Reveal } from "@/components/common/reveal";
import { SectionHead } from "@/components/common/section-head";
import { cn } from "@/lib/utils";
import { PlantCard } from "@/components/common/plant-card";
import type { Plant } from "@/types";

type Props = {
  plants: Plant[];
  eyebrow?: string;
  title: React.ReactNode;
  description?: string;
  variant?: "default" | "gray";
};

export function PlantsGrid({
  plants,
  eyebrow,
  title,
  description,
  variant = "default",
}: Props) {
  return (
    <section
      // Target for the map pins on /contact-us
      id="plant-cards"
      className={cn(
        "scroll-mt-28",
        variant === "gray" ? "bg-alf-surface py-16 md:py-20" : "py-16 md:py-20",
      )}
    >
      <div className="container">
        <SectionHead
          eyebrow={eyebrow}
          title={title}
          description={description}
        />
        <Reveal>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {plants.map((p) => (
              <PlantCard key={p.id} plant={p} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
