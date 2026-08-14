"use client";

import * as React from "react";
import { ArrowDownRight, ArrowUpRight, Minus, Info } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

export interface KpiCardProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  value: string | number;
  change?: number; // e.g. +14.2 or -3.5
  changeLabel?: string; // e.g. "vs last 30 days"
  icon?: React.ReactNode;
  iconVariant?: "primary" | "secondary" | "accent" | "muted";
  tooltip?: string;
  trend?: "up" | "down" | "neutral";
  progress?: number; // 0 to 100 for mini progress bar
  badgeText?: string;
}

export function KpiCard({
  title,
  value,
  change,
  changeLabel = "vs last month",
  icon,
  iconVariant = "primary",
  tooltip,
  trend,
  progress,
  badgeText,
  className,
  ...props
}: KpiCardProps) {
  // Determine trend if not explicitly passed
  const calculatedTrend =
    trend || (change !== undefined ? (change > 0 ? "up" : change < 0 ? "down" : "neutral") : undefined);

  const iconStyles = {
    primary: "bg-primary/10 text-primary ring-1 ring-primary/20",
    secondary: "bg-secondary/10 text-secondary ring-1 ring-secondary/20",
    accent: "bg-accent/10 text-accent ring-1 ring-accent/20",
    muted: "bg-muted text-muted-foreground ring-1 ring-border/50",
  };

  return (
    <Card
      variant="default"
      interactive
      className={cn("group overflow-hidden relative card-hover-lift", className)}
      {...props}
    >
      {/* Background glow animation on hover */}
      <div className="absolute inset-0 bg-gradient-to-tr from-primary/[0.02] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

      <CardContent className="p-5 sm:p-6 space-y-3 relative">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <span className="text-xs sm:text-sm font-medium text-muted-foreground">
              {title}
            </span>
            {tooltip && (
              <Tooltip>
                <TooltipTrigger asChild>
                  <span className="cursor-help text-muted-foreground/60 hover:text-muted-foreground transition-colors inline-flex">
                    <Info className="h-3.5 w-3.5" />
                  </span>
                </TooltipTrigger>
                <TooltipContent side="top">{tooltip}</TooltipContent>
              </Tooltip>
            )}
          </div>

          <div className="flex items-center gap-1.5">
            {badgeText && (
              <Badge variant="subtle" className="text-[10px] h-5 px-1.5">
                {badgeText}
              </Badge>
            )}
            {icon && (
              <div
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-lg transition-all duration-200 group-hover:scale-110",
                  iconStyles[iconVariant]
                )}
              >
                {icon}
              </div>
            )}
          </div>
        </div>

        <div>
          <div className="text-3xl sm:text-[40px] font-bold tracking-tight leading-none font-tabular text-foreground">
            {value}
          </div>

          {(change !== undefined || changeLabel) && (
            <div className="flex items-center gap-2 mt-2 text-xs">
              {change !== undefined && (
                <span
                  className={cn(
                    "inline-flex items-center gap-0.5 font-semibold px-1.5 py-0.5 rounded-md text-xs transition-colors font-tabular",
                    calculatedTrend === "up"
                      ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                      : calculatedTrend === "down"
                      ? "bg-rose-500/10 text-rose-600 dark:text-rose-400"
                      : "bg-muted text-muted-foreground"
                  )}
                >
                  {calculatedTrend === "up" && <ArrowUpRight className="h-4 w-4" />}
                  {calculatedTrend === "down" && <ArrowDownRight className="h-4 w-4" />}
                  {calculatedTrend === "neutral" && <Minus className="h-4 w-4" />}
                  {change > 0 ? `+${change}%` : `${change}%`}
                </span>
              )}
              {changeLabel && (
                <span className="text-[12px] text-muted-foreground truncate">
                  {changeLabel}
                </span>
              )}
            </div>
          )}
        </div>

        {progress !== undefined && (
          <div className="pt-1.5">
            <div className="h-1.5 w-full rounded-full bg-muted/60 overflow-hidden">
              <div
                className={cn(
                  "h-full rounded-full transition-all duration-500",
                  iconVariant === "primary" && "bg-primary",
                  iconVariant === "secondary" && "bg-secondary",
                  iconVariant === "accent" && "bg-accent"
                )}
                style={{ width: `${Math.min(Math.max(progress, 0), 100)}%` }}
              />
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
