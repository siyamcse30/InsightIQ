"use client";

import React from "react";

export interface ChartTooltipProps {
  active?: boolean;
  payload?: Array<{
    name: string;
    value: number | string;
    color?: string;
    dataKey?: string;
  }>;
  label?: string;
  valueFormatter?: (value: number | string) => string;
}

export function CustomChartTooltip({
  active,
  payload,
  label,
  valueFormatter = (val) => String(val),
}: ChartTooltipProps) {
  if (!active || !payload || !payload.length) {
    return null;
  }

  return (
    <div className="rounded-xl border border-border/80 bg-popover/95 p-3 shadow-xl backdrop-blur-md text-[13px] font-medium space-y-1.5 min-w-[140px]">
      {label && (
        <div className="font-semibold text-foreground border-b border-border/40 pb-1 mb-1">
          {label}
        </div>
      )}
      <div className="space-y-1">
        {payload.map((item, index) => (
          <div key={index} className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-1.5">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: item.color || "#7C3AED" }}
              />
              <span className="text-muted-foreground capitalize">
                {item.name}
              </span>
            </div>
            <span className="font-semibold text-foreground font-tabular">
              {valueFormatter(item.value)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
