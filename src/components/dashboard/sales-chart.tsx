"use client";

import React from "react";
import { BarChartCard } from "@/components/ui/charts/bar-chart-card";

const SALES_DATA = [
  { channel: "Enterprise", inbound: 48200, outbound: 32400, partner: 18600 },
  { channel: "Mid-Market", inbound: 36800, outbound: 24200, partner: 12400 },
  { channel: "SMB", inbound: 22400, outbound: 16800, partner: 8200 },
  { channel: "Self-Serve", inbound: 18600, outbound: 0, partner: 4200 },
  { channel: "PLG", inbound: 14200, outbound: 0, partner: 2800 },
];

export function SalesChart() {
  return (
    <div
      role="region"
      aria-labelledby="sales-chart-title"
      className="min-h-0"
    >
      <h2 id="sales-chart-title" className="sr-only">
        Sales by Channel Chart
      </h2>
      <BarChartCard
        title="Sales by Channel"
        description="Revenue breakdown across acquisition channels this month"
        data={SALES_DATA}
        xAxisKey="channel"
        series={[
          { dataKey: "inbound", label: "Inbound", color: "#7C3AED" },
          { dataKey: "outbound", label: "Outbound", color: "#4F46E5" },
          { dataKey: "partner", label: "Partner", color: "#06B6D4" },
        ]}
        valueFormatter={(v) => `$${Number(v).toLocaleString()}`}
        height={240}
        className="card-linear-glow hover:border-border/90 transition-colors duration-200 min-h-0"
      />
    </div>
  );
}
