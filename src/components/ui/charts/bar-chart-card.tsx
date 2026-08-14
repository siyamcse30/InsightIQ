"use client";

import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { CustomChartTooltip } from "./chart-tooltip";
import { cn } from "@/lib/utils";

export interface BarChartCardProps {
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
  className?: string;
}

export function BarChartCard({
  title,
  description,
  data,
  xAxisKey = "name",
  series,
  height = 280,
  valueFormatter = (v) => String(v),
  className,
}: BarChartCardProps) {
  const defaultColors = ["#7C3AED", "#4F46E5", "#06B6D4"];

  return (
    <Card className={cn("overflow-hidden", className)}>
      <CardHeader className="pb-2">
        <CardTitle>{title}</CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
      </CardHeader>
      <CardContent className="pt-4">
        <div style={{ height, width: "100%" }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={data}
              margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
            >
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
                cursor={{ fill: "hsl(var(--muted) / 0.4)" }}
              />
              {series.map((item, idx) => {
                const color = item.color || defaultColors[idx % defaultColors.length] || "#7C3AED";
                return (
                  <Bar
                    key={item.dataKey}
                    dataKey={item.dataKey}
                    name={item.label}
                    fill={color}
                    radius={[4, 4, 0, 0]}
                    maxBarSize={40}
                  />
                );
              })}
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
