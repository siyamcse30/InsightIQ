import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border font-semibold uppercase tracking-[0.04em] transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-primary text-primary-foreground shadow hover:bg-primary/80",
        primary:
          "border-transparent bg-primary/10 text-primary border-primary/25 hover:bg-primary/20",
        secondary:
          "border-transparent bg-secondary/10 text-secondary border-secondary/25 hover:bg-secondary/20",
        accent:
          "border-transparent bg-accent/10 text-accent border-accent/25 hover:bg-accent/20",
        destructive:
          "border-transparent bg-destructive/10 text-destructive border-destructive/25 hover:bg-destructive/20",
        success:
          "border-transparent bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/25",
        warning:
          "border-transparent bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/25",
        outline:
          "border-border text-foreground bg-background/50",
        subtle:
          "border-transparent bg-muted text-muted-foreground hover:bg-muted/80",
        gradient:
          "border-transparent bg-gradient-to-r from-[#7C3AED] via-[#4F46E5] to-[#06B6D4] text-white shadow-sm",
      },
      size: {
        default: "text-[11px] px-2.5 py-0.5",
        sm: "text-[10px] px-1.5 h-4 leading-none",
        lg: "text-[12px] px-3 py-1",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {
  dot?: boolean;
  dotColor?: "primary" | "secondary" | "accent" | "emerald" | "amber" | "rose";
  dotPulse?: boolean;
}

function Badge({
  className,
  variant,
  size,
  dot = false,
  dotColor = "emerald",
  dotPulse = false,
  children,
  ...props
}: BadgeProps) {
  const dotColorClasses = {
    primary: "bg-primary",
    secondary: "bg-secondary",
    accent: "bg-accent",
    emerald: "bg-emerald-500",
    amber: "bg-amber-500",
    rose: "bg-rose-500",
  };

  return (
    <div className={cn(badgeVariants({ variant, size }), className)} {...props}>
      {dot && (
        <span className="relative flex h-1.5 w-1.5 mr-1.5">
          {dotPulse && (
            <span
              className={cn(
                "animate-ping absolute inline-flex h-full w-full rounded-full opacity-75",
                dotColorClasses[dotColor]
              )}
            />
          )}
          <span
            className={cn(
              "relative inline-flex rounded-full h-1.5 w-1.5",
              dotColorClasses[dotColor]
            )}
          />
        </span>
      )}
      {children}
    </div>
  );
}

export { Badge, badgeVariants };
