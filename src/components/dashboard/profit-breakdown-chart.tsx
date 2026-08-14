"use client";

import React from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

const PROFIT_DATA = [
  { name: "Gross Profit", value: 138420, color: "#7C3AED" },
  { name: "R&D Costs", value: 32400, color: "#4F46E5" },
  { name: "Sales & Mktg", value: 24800, color: "#06B6D4" },
  { name: "G&A", value: 12900, color: "#8B5CF6" },
];

const TOTAL = PROFIT_DATA.reduce((s, d) => s + d.value, 0);

function CustomLegend() {
  return (
    <div className="space-y-2 pt-2" role="list" aria-label="Profit breakdown legend">
      {PROFIT_DATA.map((entry) => (
        <div key={entry.name} role="listitem" className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div
              className="h-2.5 w-2.5 rounded-full shrink-0"
              style={{ backgroundColor: entry.color }}
              aria-hidden="true"
            />
            <span className="text-xs sm:text-sm font-medium text-muted-foreground">{entry.name}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs sm:text-sm font-semibold text-foreground font-tabular">
              ${entry.value.toLocaleString()}
            </span>
            <span className="text-[11px] sm:text-xs font-medium text-muted-foreground w-10 text-right font-tabular">
              {((entry.value / TOTAL) * 100).toFixed(1)}%
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

export function ProfitBreakdownChart() {
  return (
    <Card
      role="region"
      aria-labelledby="profit-breakdown-title"
      className="border-border/60 overflow-hidden h-full card-linear-glow hover:border-border/90 transition-colors duration-200 min-h-0"
    >
      <CardHeader className="pb-2">
        <CardTitle id="profit-breakdown-title">Profit Breakdown</CardTitle>
        <CardDescription className="text-xs sm:text-sm">
          Cost structure and net profit composition this month
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div
          role="img"
          aria-label="Pie chart showing profit breakdown: Gross Profit, R&D Costs, Sales and Marketing, and General and Administrative expenses"
          className="h-[180px] sm:h-[200px] md:h-[220px]"
        >
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={PROFIT_DATA}
                cx="50%"
                cy="50%"
                innerRadius={52}
                outerRadius={80}
                paddingAngle={3}
                dataKey="value"
                strokeWidth={0}
              >
                {PROFIT_DATA.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                formatter={(value: number) => [`$${value.toLocaleString()}`, ""]}
                contentStyle={{
                  background: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                  fontSize: "13px",
                  fontWeight: 500,
                  color: "hsl(var(--foreground))",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="flex items-center justify-between rounded-xl bg-primary/8 border border-primary/20 px-3 py-2 sm:px-4 sm:py-3" role="status" aria-label="Net Profit summary">
          <span className="text-xs sm:text-sm font-semibold text-foreground">Net Profit</span>
          <div className="flex items-center gap-2">
            <span className="text-base sm:text-lg font-bold text-primary font-tabular">$68,320</span>
            <span className="text-[11px] sm:text-xs text-emerald-500 font-semibold font-tabular">31.8%</span>
          </div>
        </div>
        <CustomLegend />
      </CardContent>
    </Card>
  );
}
