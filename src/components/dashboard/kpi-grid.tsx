"use client";

import React from "react";
import {
  DollarSign,
  ShoppingCart,
  TrendingUp,
  Receipt,
  Users,
  BarChart3,
} from "lucide-react";
import { KpiCard } from "@/components/ui/kpi-card";
import { StaggerContainer, StaggerItem } from "@/components/shared/motion-wrapper";

export const KPI_DATA = [
  {
    title: "Monthly Revenue",
    value: "$214,800",
    change: 19.4,
    changeLabel: "vs last month",
    icon: <DollarSign className="h-4 w-4" aria-hidden="true" />,
    iconVariant: "primary" as const,
    progress: 88,
    tooltip: "Total recognized revenue for the current billing period",
    badgeText: "MRR",
  },
  {
    title: "Total Sales",
    value: "1,847",
    change: 11.2,
    changeLabel: "new transactions",
    icon: <ShoppingCart className="h-4 w-4" aria-hidden="true" />,
    iconVariant: "secondary" as const,
    progress: 74,
    tooltip: "All closed deals and transactions this month",
    badgeText: "Deals",
  },
  {
    title: "Net Profit",
    value: "$68,320",
    change: 8.7,
    changeLabel: "vs last month",
    icon: <TrendingUp className="h-4 w-4" aria-hidden="true" />,
    iconVariant: "accent" as const,
    progress: 62,
    tooltip: "Revenue minus operating expenses and COGS",
    badgeText: "31.8%",
  },
  {
    title: "Total Expenses",
    value: "$146,480",
    change: -3.2,
    changeLabel: "cost optimized",
    icon: <Receipt className="h-4 w-4" aria-hidden="true" />,
    iconVariant: "muted" as const,
    progress: 56,
    tooltip: "All operational costs including payroll, infra, and marketing",
    badgeText: "OpEx",
  },
  {
    title: "Active Customers",
    value: "3,241",
    change: 14.8,
    changeLabel: "net new adds",
    icon: <Users className="h-4 w-4" aria-hidden="true" />,
    iconVariant: "primary" as const,
    progress: 81,
    tooltip: "Unique paying accounts with at least one active subscription",
    badgeText: "+142",
  },
  {
    title: "Growth Rate",
    value: "24.2%",
    change: 4.1,
    changeLabel: "QoQ acceleration",
    icon: <BarChart3 className="h-4 w-4" aria-hidden="true" />,
    iconVariant: "secondary" as const,
    progress: 92,
    tooltip: "Revenue growth rate compared to the same quarter last year",
    badgeText: "YoY",
  },
];

export function KpiGrid() {
  return (
    <section
      role="region"
      aria-labelledby="kpi-grid-title"
      className="w-full"
    >
      <h2 id="kpi-grid-title" className="sr-only">
        Key Performance Indicators
      </h2>
      <StaggerContainer className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 min-h-0">
        {KPI_DATA.map((kpi, idx) => (
          <StaggerItem key={idx} className="xl:col-span-1 lg:col-span-1 sm:col-span-1 min-h-0">
            <KpiCard
              title={kpi.title}
              value={kpi.value}
              change={kpi.change}
              changeLabel={kpi.changeLabel}
              icon={kpi.icon}
              iconVariant={kpi.iconVariant}
              progress={kpi.progress}
              tooltip={kpi.tooltip}
              badgeText={kpi.badgeText}
              className="h-full min-h-0 card-linear-glow"
            />
          </StaggerItem>
        ))}
      </StaggerContainer>
    </section>
  );
}
