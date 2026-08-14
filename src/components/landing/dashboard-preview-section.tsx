"use client";

import React from "react";
import Link from "next/link";
import {
  BrainCircuit,
  TrendingUp,
  Sparkles,
  Shield,
  ArrowRight,
  Zap,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AreaChartCard } from "@/components/ui/charts/area-chart-card";
import { KpiCard } from "@/components/ui/kpi-card";
import { SlideUp, StaggerContainer, StaggerItem } from "@/components/shared/motion-wrapper";

export function DashboardPreviewSection() {
  const chartData = [
    { date: "Jan", revenue: 45000, projected: 44000, inferences: 1200 },
    { date: "Feb", revenue: 52000, projected: 51000, inferences: 1800 },
    { date: "Mar", revenue: 61000, projected: 59000, inferences: 2400 },
    { date: "Apr", revenue: 74000, projected: 70000, inferences: 3600 },
    { date: "May", revenue: 89000, projected: 85000, inferences: 5100 },
    { date: "Jun", revenue: 112000, projected: 104000, inferences: 7800 },
    { date: "Jul", revenue: 138000, projected: 128000, inferences: 11200 },
  ];

  return (
    <section id="dashboard-preview" className="relative w-full section-padding overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[750px] h-[480px] bg-primary/15 blur-[140px] pointer-events-none rounded-full" />

      <div className="section-container mx-auto space-y-12 md:space-y-16 relative z-10">
        <div className="section-header stagger-children">
          <Badge variant="primary" className="text-xs">
            Live Platform Preview
          </Badge>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight font-sans text-foreground">
            Experience the Autonomous Intelligence Cockpit
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            Real-time telemetry, predictive model curves, and prescriptive playbooks unified in a single high-performance workspace.
          </p>
        </div>

        <SlideUp delay={0.2}>
          <div className="rounded-3xl border border-border/80 bg-card/80 p-3 sm:p-5 md:p-6 shadow-2xl backdrop-blur-2xl space-y-4 sm:space-y-5 md:space-y-6 card-linear-glow">
            <div className="flex items-center justify-between border-b border-border/50 pb-3 sm:pb-4">
              <div className="flex items-center gap-2">
                <div className="flex gap-1.5">
                  <div className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                  <div className="h-2.5 w-2.5 rounded-full bg-amber-500/80" />
                  <div className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
                </div>
                <span className="text-[11px] sm:text-xs font-mono text-muted-foreground ml-2 sm:ml-3 hidden sm:inline">
                  app.insightiq.ai/dashboard
                </span>
              </div>

              <div className="flex items-center gap-2 sm:gap-3">
                <Badge variant="success" dot dotPulse className="text-[10px] sm:text-xs">
                  Live (24ms)
                </Badge>
                <Button size="sm" variant="gradient" asChild className="hidden sm:inline-flex h-8 text-[11px] sm:text-xs">
                  <Link href="/dashboard">Open Full App</Link>
                </Button>
              </div>
            </div>

            <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              <StaggerItem>
                <KpiCard
                  title="AI Inferences Run"
                  value="14,820"
                  change={24.2}
                  changeLabel="vs last month"
                  icon={<BrainCircuit className="h-4 w-4" />}
                  iconVariant="primary"
                  progress={78}
                />
              </StaggerItem>
              <StaggerItem>
                <KpiCard
                  title="Monthly Recurring Revenue"
                  value="$138,000"
                  change={19.4}
                  changeLabel="projected vs target"
                  icon={<TrendingUp className="h-4 w-4" />}
                  iconVariant="secondary"
                  progress={88}
                />
              </StaggerItem>
              <StaggerItem>
                <KpiCard
                  title="Anomaly Precision"
                  value="99.4%"
                  change={0.6}
                  changeLabel="high confidence"
                  icon={<Shield className="h-4 w-4" />}
                  iconVariant="accent"
                  progress={99}
                />
              </StaggerItem>
              <StaggerItem>
                <KpiCard
                  title="Decisions Prescribed"
                  value="42"
                  change={14.0}
                  changeLabel="actionable plays"
                  icon={<Zap className="h-4 w-4" />}
                  iconVariant="primary"
                  progress={64}
                />
              </StaggerItem>
            </StaggerContainer>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6">
              <div className="lg:col-span-2">
                <AreaChartCard
                  title="Revenue Inferences & Predictive Trajectory"
                  description="Actual ARR vs AI Projected Target with 95% Confidence Interval"
                  data={chartData}
                  xAxisKey="date"
                  series={[
                    { dataKey: "revenue", label: "Actual ARR ($)", color: "#7C3AED" },
                    { dataKey: "projected", label: "AI Forecast ($)", color: "#06B6D4" },
                  ]}
                  valueFormatter={(val) => `$${Number(val).toLocaleString()}`}
                  height={240}
                />
              </div>

              <div className="h-full rounded-2xl border border-border/70 bg-card/70 p-5 sm:p-6 backdrop-blur-xl flex flex-col justify-between space-y-4 text-left card-linear-glow">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold text-primary uppercase tracking-wider flex items-center gap-1.5">
                      <Sparkles className="h-3.5 w-3.5" />
                      Top Prescribed Decision
                    </span>
                    <Badge variant="success" className="text-[10px]">96% Conf.</Badge>
                  </div>

                  <h4 className="text-sm sm:text-base font-bold tracking-tight text-foreground">
                    Expand EMEA Enterprise Inbound Channel
                  </h4>

                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    Based on a 42% spike in conversion from European tech cohorts, reallocating $15k to regional search will drive estimated +$48k ARR in Q3.
                  </p>
                </div>

                <div className="space-y-2.5 pt-3 border-t border-border/40">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Projected Impact</span>
                    <span className="font-bold text-emerald-400">+$48,200 ARR</span>
                  </div>
                  <Button variant="gradient" size="sm" asChild className="w-full text-xs h-9">
                    <Link href="/dashboard">Execute Playbook</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </SlideUp>

        <div className="text-center pt-2">
          <Button size="lg" variant="gradient" asChild className="gap-2 shadow-xl shadow-primary/25">
            <Link href="/dashboard">
              <span>Launch Full Interactive Workspace</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
