import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full px-3 py-1 font-heading text-[11px] font-bold uppercase tracking-[0.14em] transition-colors",
  {
    variants: {
      variant: {
        default: "bg-alf-red text-white",
        soft: "bg-alf-red/10 text-alf-red",
        outline: "border border-alf-border text-alf-text",
        dark: "bg-alf-ink text-white",
        light: "bg-white/15 text-white border border-white/20 backdrop-blur",
      },
    },
    defaultVariants: { variant: "soft" },
  },
);

export interface BadgeProps
  extends
    React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
