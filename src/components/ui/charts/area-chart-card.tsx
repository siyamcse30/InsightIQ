"use client";

import React, { useState } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { CustomChartTooltip } from "./chart-tooltip";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface AreaChartCardProps {
  title: string;
  description?: string;
  data: Array<Record<string, string | number>>;
  xAxisKey?: string;
  series: Array<{
    dataKey: string;
    label: string;
    color?: string; // e.g. "#7C3AED", "#4F46E5", "#06B6D4"
  }>;
  height?: number;
  valueFormatter?: (value: number | string) => string;
  timeRanges?: string[];
  className?: string;
}

export function AreaChartCard({
  title,
  description,
  data,
  xAxisKey = "date",
  series,
  height = 280,
  valueFormatter = (v) => String(v),
  timeRanges = ["7D", "30D", "90D", "1Y"],
  className,
}: AreaChartCardProps) {
  const [activeRange, setActiveRange] = useState(timeRanges[1] || "30D");

  const defaultColors = ["#7C3AED", "#4F46E5", "#06B6D4"];

  return (
    <Card className={cn("overflow-hidden", className)}>
      <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between pb-2 gap-4">
        <div>
          <CardTitle>{title}</CardTitle>
          {description && <CardDescription>{description}</CardDescription>}
        </div>

        {timeRanges && timeRanges.length > 0 && (
          <div className="flex items-center gap-1 bg-muted/60 p-1 rounded-lg self-start sm:self-auto">
            {timeRanges.map((range) => (
              <Button
                key={range}
                variant="ghost"
                size="sm"
                onClick={() => setActiveRange(range)}
                className={cn(
                  "h-7 px-2.5 text-xs font-medium rounded-md transition-all",
                  activeRange === range
                    ? "bg-background text-foreground shadow-sm font-semibold"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {range}
              </Button>
            ))}
          </div>
        )}
      </CardHeader>

      <CardContent className="pt-4">
        <div style={{ height, width: "100%" }}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={data}
              margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
            >
              <defs>
                {series.map((item, idx) => {
                  const color = item.color || defaultColors[idx % defaultColors.length] || "#7C3AED";
                  const id = `gradient-${item.dataKey}`;
                  return (
                    <linearGradient key={id} id={id} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={color} stopOpacity={0.4} />
                      <stop offset="95%" stopColor={color} stopOpacity={0.0} />
                    </linearGradient>
                  );
                })}
              </defs>
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="hsl(var(--border) / 0.5)"
              />
              <XAxis
                dataKey={xAxisKey}
                axisLine={false}
                tickLine={false}
                tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12, fontWeight: 400 }}
                dy={6}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12, fontWeight: 400 }}
                tickFormatter={(val) => (typeof val === "number" && val >= 1000 ? `${(val / 1000).toFixed(0)}k` : String(val))}
              />
              <Tooltip
                content={<CustomChartTooltip valueFormatter={valueFormatter} />}
              />
              {series.map((item, idx) => {
                const color = item.color || defaultColors[idx % defaultColors.length] || "#7C3AED";
                return (
                  <Area
                    key={item.dataKey}
                    type="monotone"
                    dataKey={item.dataKey}
                    name={item.label}
                    stroke={color}
                    strokeWidth={2}
                    fillOpacity={1}
                    fill={`url(#gradient-${item.dataKey})`}
                    activeDot={{ r: 4, stroke: color, strokeWidth: 2, fill: "#fff" }}
                  />
                );
              })}
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
