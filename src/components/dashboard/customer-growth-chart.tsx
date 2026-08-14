"use client";

import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CustomChartTooltip } from "@/components/ui/charts/chart-tooltip";

const CUSTOMER_DATA = [
  { month: "Jan", total: 2714, new: 168, churned: 42 },
  { month: "Feb", total: 2840, new: 184, churned: 58 },
  { month: "Mar", total: 2972, new: 196, churned: 64 },
  { month: "Apr", total: 3076, new: 162, churned: 58 },
  { month: "May", total: 3148, new: 138, churned: 66 },
  { month: "Jun", total: 3204, new: 124, churned: 68 },
  { month: "Jul", total: 3298, new: 148, churned: 54 },
  { month: "Aug", total: 3241, new: 156, churned: 62 },
];

export function CustomerGrowthChart() {
  return (
    <Card
      role="region"
      aria-labelledby="customer-growth-title"
      className="border-border/60 overflow-hidden h-full card-linear-glow hover:border-border/90 transition-colors duration-200 min-h-0"
    >
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <div>
          <CardTitle id="customer-growth-title">Customer Growth</CardTitle>
          <CardDescription className="text-xs sm:text-sm">
            Total active customers, new adds, and churn over 8 months
          </CardDescription>
        </div>
        <div className="flex flex-wrap items-center gap-2 sm:gap-3" aria-label="Chart legend">
          <div className="flex items-center gap-1 text-[10px] sm:text-xs text-muted-foreground">
            <div className="h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
            Total
          </div>
          <div className="flex items-center gap-1 text-[10px] sm:text-xs text-muted-foreground">
            <div className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
            New
          </div>
          <div className="hidden sm:flex items-center gap-1 text-[10px] sm:text-xs text-muted-foreground">
            <div className="h-2 w-2 rounded-full bg-rose-500" aria-hidden="true" />
            Churned
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-2 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-center gap-3">
            <div>
              <p className="text-2xl sm:text-3xl font-bold text-foreground font-tabular">3,241</p>
              <p className="text-[11px] sm:text-xs text-muted-foreground">Active customers</p>
            </div>
          </div>
          <Badge variant="success" className="text-xs self-start sm:self-auto">+19.4% YoY</Badge>
        </div>
        <div
          role="img"
          aria-label="Line chart showing customer growth trend with total customers, new customers, and churned customers from January to August"
          className="h-[180px] sm:h-[200px] md:h-[220px]"
        >
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={CUSTOMER_DATA} margin={{ top: 5, right: 10, left: -25, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border) / 0.5)" />
              <XAxis
                dataKey="month"
                axisLine={false}
                tickLine={false}
                tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12, fontWeight: 400 }}
                dy={6}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12, fontWeight: 400 }}
                tickFormatter={(v) => v >= 1000 ? `${(v / 1000).toFixed(1)}k` : String(v)}
              />
              <Tooltip content={<CustomChartTooltip valueFormatter={(v) => String(v)} />} />
              <Line
                type="monotone"
                dataKey="total"
                name="Total Customers"
                stroke="#7C3AED"
                strokeWidth={2.5}
                dot={false}
                activeDot={{ r: 4, stroke: "#7C3AED", strokeWidth: 2, fill: "#fff" }}
              />
              <Line
                type="monotone"
                dataKey="new"
                name="New Customers"
                stroke="#22c55e"
                strokeWidth={1.5}
                strokeDasharray="4 2"
                dot={false}
                activeDot={{ r: 3 }}
              />
              <Line
                type="monotone"
                dataKey="churned"
                name="Churned"
                stroke="#ef4444"
                strokeWidth={1.5}
                strokeDasharray="4 2"
                dot={false}
                activeDot={{ r: 3 }}
              />
              <ReferenceLine
                x="Jul"
                stroke="hsl(var(--border))"
                strokeDasharray="3 3"
                label={{ value: "Peak", fill: "hsl(var(--muted-foreground))", fontSize: 9, position: "top" }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
