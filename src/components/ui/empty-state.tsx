import React from "react";
import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export interface EmptyStateProps {
  icon?: React.ReactNode;
  badgeText?: string;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  secondaryActionLabel?: string;
  onSecondaryAction?: () => void;
  className?: string;
  children?: React.ReactNode;
  compact?: boolean;
}

export function EmptyState({
  icon = <Sparkles className="h-6 w-6" />,
  badgeText,
  title,
  description,
  actionLabel,
  onAction,
  secondaryActionLabel,
  onSecondaryAction,
  className,
  children,
  compact = false,
}: EmptyStateProps) {
  return (
    <div
      role="status"
      aria-label={title}
      className={cn(
        "flex flex-col items-center justify-center text-center rounded-xl",
        "border border-dashed border-border/60 bg-muted/20",
        "transition-colors duration-200",
        compact ? "p-6 min-h-[180px]" : "p-8 sm:p-14 min-h-[280px]",
        className
      )}
    >
      {/* Icon ring */}
      <div
        className={cn(
          "relative flex items-center justify-center rounded-2xl mb-5",
          "bg-gradient-to-br from-primary/12 to-secondary/8",
          "ring-8 ring-primary/[0.06] text-primary",
          "shadow-lg shadow-primary/10",
          "animate-fade-in-scale",
          compact ? "h-11 w-11" : "h-14 w-14"
        )}
      >
        {icon}
        {/* Decorative glow ring */}
        <span
          className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-primary/15"
          aria-hidden="true"
        />
      </div>

      {badgeText && (
        <Badge variant="subtle" className="mb-3 text-[10px] animate-fade-in">
          {badgeText}
        </Badge>
      )}

      <h3
        className={cn(
          "font-semibold tracking-tight text-foreground max-w-xs text-pretty",
          compact ? "text-sm" : "text-base sm:text-lg"
        )}
      >
        {title}
      </h3>

      <p
        className={cn(
          "mt-2 text-muted-foreground max-w-sm leading-relaxed text-pretty",
          compact ? "text-[11px]" : "text-xs sm:text-sm"
        )}
      >
        {description}
      </p>

      {(actionLabel || secondaryActionLabel) && (
        <div className="flex flex-wrap items-center justify-center gap-2.5 mt-6">
          {actionLabel && (
            <Button
              onClick={onAction}
              variant="default"
              size="sm"
              className="shadow-sm"
            >
              {actionLabel}
            </Button>
          )}
          {secondaryActionLabel && (
            <Button
              onClick={onSecondaryAction}
              variant="outline"
              size="sm"
            >
              {secondaryActionLabel}
            </Button>
          )}
        </div>
      )}

      {children}
    </div>
  );
}
