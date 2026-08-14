"use client";

import dynamic from "next/dynamic";
import {
  Sparkles,
  BarChart3,
  TrendingUp,
  Lightbulb,
  Bot,
  FileText,
  type LucideIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { KpiGrid } from "@/components/dashboard/kpi-grid";
import {
  AiSummarySkeleton,
  CardSkeleton,
  ChartSkeleton,
  TableSkeleton,
} from "@/components/ui/skeleton";

// ── Lazy-loaded section components (code splitting) ─────────────────
const AiExecutiveSummary = dynamic(
  () =>
    import("@/components/dashboard/ai-executive-summary").then(
      (m) => m.AiExecutiveSummary
    ),
  { loading: () => <AiSummarySkeleton /> }
);

const RevenueChart = dynamic(
  () => import("@/components/dashboard/revenue-chart").then((m) => m.RevenueChart),
  { loading: () => <ChartSkeleton height={260} /> }
);

const SalesChart = dynamic(
  () => import("@/components/dashboard/sales-chart").then((m) => m.SalesChart),
  { loading: () => <ChartSkeleton height={240} /> }
);

const CustomerGrowthChart = dynamic(
  () =>
    import("@/components/dashboard/customer-growth-chart").then(
      (m) => m.CustomerGrowthChart
    ),
  { loading: () => <ChartSkeleton height={220} /> }
);

const ProfitBreakdownChart = dynamic(
  () =>
    import("@/components/dashboard/profit-breakdown-chart").then(
      (m) => m.ProfitBreakdownChart
    ),
  { loading: () => <ChartSkeleton height={220} /> }
);

const RevenueForecastCard = dynamic(
  () =>
    import("@/components/dashboard/revenue-forecast-card").then(
      (m) => m.RevenueForecastCard
    ),
  { loading: () => <CardSkeleton /> }
);

const BusinessHealthCard = dynamic(
  () =>
    import("@/components/dashboard/business-health-card").then(
      (m) => m.BusinessHealthCard
    ),
  { loading: () => <CardSkeleton /> }
);

const AiActionPlanCard = dynamic(
  () =>
    import("@/components/dashboard/ai-action-plan-card").then(
      (m) => m.AiActionPlanCard
    ),
  { loading: () => <CardSkeleton /> }
);

const AiChatPanel = dynamic(
  () => import("@/components/dashboard/ai-chat-panel").then((m) => m.AiChatPanel),
  { loading: () => <CardSkeleton /> }
);

const TopProductsTable = dynamic(
  () =>
    import("@/components/dashboard/top-products-table").then(
      (m) => m.TopProductsTable
    ),
  { loading: () => <TableSkeleton rows={5} /> }
);

const RecentActivity = dynamic(
  () =>
    import("@/components/dashboard/recent-activity").then(
      (m) => m.RecentActivity
    ),
  { loading: () => <CardSkeleton /> }
);

const ReportsTable = dynamic(
  () =>
    import("@/components/dashboard/reports-table").then(
      (m) => m.ReportsTable
    ),
  { loading: () => <TableSkeleton rows={5} /> }
);

function SectionLabel({
  icon: Icon,
  label,
  count,
  id,
}: {
  icon: LucideIcon;
  label: string;
  count?: string;
  id?: string;
}) {
  return (
    <h2 id={id} className="dashboard-section-label">
      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
      <span>{label}</span>
      {count && (
        <Badge variant="subtle" className="text-[9px] h-4 px-1.5 ml-1">
          {count}
        </Badge>
      )}
    </h2>
  );
}

export default function DashboardPage() {
  return (
    <div className="space-y-8 pb-16">
      {/* ── Page Header ──────────────────────────────────── */}
      <header
        className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 animate-fade-in-up"
        style={{ animationDelay: "0ms" }}
      >
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl md:text-[28px] font-bold tracking-tight text-foreground leading-tight">
              Overview
            </h1>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed max-w-xl">
            Welcome back — here&apos;s your autonomous business intelligence snapshot,
            powered by continuous AI analysis.
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <Badge variant="success" dot dotPulse className="text-xs h-7 px-2.5">
            Live · 24ms latency
          </Badge>
          <Button variant="gradient" size="sm" className="gap-2 shadow-md shadow-primary/25 h-8">
            <Sparkles className="h-3.5 w-3.5" />
            Run Full Analysis
          </Button>
        </div>
      </header>

      {/* ── SECTION 1 — AI Executive Summary ──────────────── */}
      <section
        aria-labelledby="section-summary-heading"
        className="animate-fade-in-up"
        style={{ animationDelay: "60ms" }}
      >
        <SectionLabel icon={Bot} label="AI Executive Summary" id="section-summary-heading" />
        <div className="mt-3">
          <AiExecutiveSummary />
        </div>
      </section>

      {/* ── SECTION 2 — KPI Cards ─────────────────────────── */}
      <section
        aria-labelledby="section-kpi-heading"
        className="animate-fade-in-up space-y-3"
        style={{ animationDelay: "120ms" }}
      >
        <SectionLabel icon={BarChart3} label="KPI Snapshot" count="6 metrics" id="section-kpi-heading" />
        <KpiGrid />
      </section>

      {/* ── SECTION 3 — Analytics Charts ──────────────────── */}
      <section
        aria-labelledby="section-analytics-heading"
        className="animate-fade-in-up space-y-4"
        style={{ animationDelay: "180ms" }}
      >
        <SectionLabel icon={BarChart3} label="Analytics Charts" id="section-analytics-heading" />

        {/* Row 1: Revenue + Sales */}
        <div className="grid gap-5 sm:gap-6 lg:grid-cols-5">
          <div className="lg:col-span-3 min-h-0">
            <RevenueChart />
          </div>
          <div className="lg:col-span-2 min-h-0">
            <SalesChart />
          </div>
        </div>

        {/* Row 2: Customer Growth + Profit Breakdown */}
        <div className="grid gap-5 sm:gap-6 lg:grid-cols-5">
          <div className="lg:col-span-3 min-h-0">
            <CustomerGrowthChart />
          </div>
          <div className="lg:col-span-2 min-h-0">
            <ProfitBreakdownChart />
          </div>
        </div>
      </section>

      {/* ── SECTION 4 — Revenue Forecast + Business Health ── */}
      <section
        aria-labelledby="section-forecast-heading"
        className="animate-fade-in-up space-y-3"
        style={{ animationDelay: "240ms" }}
      >
        <SectionLabel icon={TrendingUp} label="Revenue Forecast & Business Health" id="section-forecast-heading" />
        <div className="grid gap-5 sm:gap-6 lg:grid-cols-3">
          <div className="lg:col-span-1 min-h-0">
            <BusinessHealthCard />
          </div>
          <div className="lg:col-span-2 min-h-0">
            <RevenueForecastCard />
          </div>
        </div>
      </section>

      {/* ── SECTION 5 — AI Action Plan ────────────────────── */}
      <section
        aria-labelledby="section-action-heading"
        className="animate-fade-in-up space-y-3"
        style={{ animationDelay: "300ms" }}
      >
        <SectionLabel icon={Lightbulb} label="AI Action Plan" id="section-action-heading" />
        <AiActionPlanCard />
      </section>

      {/* ── SECTION 6 — AI Assistant / Chat Panel ─────────── */}
      <section
        aria-labelledby="section-assistant-heading"
        className="animate-fade-in-up space-y-3"
        style={{ animationDelay: "360ms" }}
      >
        <SectionLabel icon={Bot} label="AI Assistant" id="section-assistant-heading" />
        <AiChatPanel />
      </section>

      {/* ── SECTION 7 — Reports ───────────────────────────── */}
      <section
        aria-labelledby="section-reports-heading"
        className="animate-fade-in-up space-y-4"
        style={{ animationDelay: "420ms" }}
      >
        <SectionLabel icon={FileText} label="Reports & Activity" id="section-reports-heading" />

        {/* Top Products */}
        <TopProductsTable />

        {/* Recent Activity + Reports Table */}
        <div className="grid gap-5 sm:gap-6 lg:grid-cols-5">
          <div className="lg:col-span-2 min-h-0">
            <RecentActivity />
          </div>
          <div className="lg:col-span-3 min-h-0">
            <ReportsTable />
          </div>
        </div>
      </section>
    </div>
  );
}
