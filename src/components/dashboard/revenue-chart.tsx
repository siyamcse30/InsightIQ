"use client";

import React from "react";
import { AreaChartCard } from "@/components/ui/charts/area-chart-card";

const REVENUE_DATA = [
  { month: "Jan", revenue: 148200, target: 140000, lastYear: 112400 },
  { month: "Feb", revenue: 156800, target: 152000, lastYear: 119800 },
  { month: "Mar", revenue: 162400, target: 158000, lastYear: 125200 },
  { month: "Apr", revenue: 171600, target: 165000, lastYear: 131400 },
  { month: "May", revenue: 183200, target: 176000, lastYear: 138600 },
  { month: "Jun", revenue: 196400, target: 188000, lastYear: 144800 },
  { month: "Jul", revenue: 204800, target: 198000, lastYear: 151200 },
  { month: "Aug", revenue: 214800, target: 208000, lastYear: 158400 },
];

export function RevenueChart() {
  return (
    <div
      role="region"
      aria-labelledby="revenue-chart-title"
      className="min-h-0"
    >
      <h2 id="revenue-chart-title" className="sr-only">
        Revenue Trend Chart
      </h2>
      <AreaChartCard
        title="Revenue Trend"
        description="Monthly revenue vs target and prior year baseline"
        data={REVENUE_DATA}
        xAxisKey="month"
        series={[
          { dataKey: "revenue", label: "Actual Revenue", color: "#7C3AED" },
          { dataKey: "target", label: "Target", color: "#06B6D4" },
          { dataKey: "lastYear", label: "Prior Year", color: "#4F46E5" },
        ]}
        valueFormatter={(v) => `$${Number(v).toLocaleString()}`}
        height={260}
        timeRanges={["30D", "90D", "6M", "1Y"]}
        className="card-linear-glow hover:border-border/90 transition-colors duration-200 min-h-0"
      />
    </div>
  );
}
