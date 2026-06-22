import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-heading font-bold tracking-[0.02em] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:transition-transform [&_svg]:duration-200 hover:[&_svg.btn-arrow]:translate-x-1",
  {
    variants: {
      variant: {
        primary:
          "alf-cta-shine bg-alf-red text-white hover:bg-alf-red-dark hover:-translate-y-0.5 hover:shadow-red",
        dark:
          "bg-alf-ink text-white hover:bg-[#1a1a1a] hover:-translate-y-0.5",
        ghost:
          "bg-transparent text-white border border-white/30 hover:bg-white/10 hover:border-white/50",
        outline:
          "border border-alf-border bg-transparent text-alf-text hover:bg-alf-ink hover:text-white hover:border-alf-ink",
        link: "text-alf-red underline-offset-4 hover:underline rounded-none",
      },
      size: {
        sm: "h-9 px-4 text-[13px]",
        md: "h-11 px-6 text-[14px]",
        lg: "h-12 px-7 text-[15px]",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
