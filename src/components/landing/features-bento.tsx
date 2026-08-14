"use client";

import React from "react";
import {
  BrainCircuit,
  LineChart,
  Lightbulb,
  Database,
  ShieldCheck,
  Sparkles,
  Check,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { StaggerContainer, StaggerItem } from "@/components/shared/motion-wrapper";

export function FeaturesBento() {
  return (
    <section id="features" className="relative w-full section-padding overflow-hidden">
      <div className="section-container mx-auto space-y-12 md:space-y-16">
        <div className="section-header stagger-children">
          <Badge variant="primary" className="text-xs">
            Core AI Architecture
          </Badge>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight font-sans text-foreground">
            Everything You Need to Understand & Scale Your Business
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            InsightIQ replaces static dashboards with continuous, autonomous intelligence models that explain what happened and prescribe what to do next.
          </p>
        </div>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
          <StaggerItem className="md:col-span-2">
            <div className="h-full rounded-2xl border border-border/70 bg-card/70 p-6 sm:p-8 backdrop-blur-xl relative overflow-hidden group hover:border-primary/40 hover:-translate-y-0.5 transition-all duration-300 card-linear-glow">
              <div className="absolute top-0 right-0 w-80 h-80 bg-primary/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
              <div className="relative z-10 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-xl bg-primary/15 text-primary">
                    <BrainCircuit className="h-6 w-6" />
                  </div>
                  <Badge variant="primary" dot dotPulse className="text-[10px]">
                    Autonomous NLP
                  </Badge>
                </div>

                <div className="space-y-1.5">
                  <h3 className="text-lg sm:text-xl font-bold tracking-tight text-foreground">
                    Autonomous Explainability Engine
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground max-w-lg leading-relaxed">
                    InsightIQ detects anomalous variance and writes human-grade root-cause explanations without manual slicing or pivoting.
                  </p>
                </div>

                <div className="mt-5 sm:mt-6 rounded-xl border border-border/60 bg-background/80 p-3.5 sm:p-4 space-y-3 font-mono text-xs">
                  <div className="flex items-center justify-between text-muted-foreground">
                    <span>Variance Detected: Enterprise Net ARR (+24.2%)</span>
                    <span className="text-emerald-400 font-semibold">99.8% Conf.</span>
                  </div>
                  <div className="p-3 rounded-lg bg-primary/10 border border-primary/20 text-foreground space-y-1">
                    <p className="font-sans font-semibold text-primary flex items-center gap-1.5">
                      <Sparkles className="h-3.5 w-3.5" />
                      InsightIQ Synthesis:
                    </p>
                    <p className="font-sans text-xs text-muted-foreground leading-relaxed">
                      &quot;Growth was accelerated by 18 enterprise tier-upgrades in the EMEA fintech cohort following the SOC2 security milestone.&quot;
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </StaggerItem>

          <StaggerItem>
            <div className="h-full rounded-2xl border border-border/70 bg-card/70 p-6 sm:p-8 backdrop-blur-xl relative overflow-hidden group hover:border-secondary/40 hover:-translate-y-0.5 transition-all duration-300 card-linear-glow">
              <div className="relative z-10 space-y-4 h-full flex flex-col">
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-xl bg-secondary/15 text-secondary">
                    <LineChart className="h-6 w-6" />
                  </div>
                  <Badge variant="secondary" className="text-[10px]">Multi-Variate ML</Badge>
                </div>

                <div className="space-y-1.5 flex-1">
                  <h3 className="text-lg sm:text-xl font-bold tracking-tight text-foreground">
                    Predictive Forecasting
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    Time-series algorithms project future quarters with dynamic confidence intervals and seasonality modeling.
                  </p>
                </div>

                <div className="mt-4 pt-4 border-t border-border/40 space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Q3 Forecast</span>
                    <span className="font-bold text-foreground">$142,500</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Projected Growth</span>
                    <span className="font-bold text-emerald-400">+19.8%</span>
                  </div>
                </div>
              </div>
            </div>
          </StaggerItem>

          <StaggerItem>
            <div className="h-full rounded-2xl border border-border/70 bg-card/70 p-6 sm:p-8 backdrop-blur-xl relative overflow-hidden group hover:border-accent/40 hover:-translate-y-0.5 transition-all duration-300 card-linear-glow">
              <div className="relative z-10 space-y-4 h-full flex flex-col">
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-xl bg-accent/15 text-accent">
                    <Lightbulb className="h-6 w-6" />
                  </div>
                  <Badge variant="accent" className="text-[10px]">Actionable</Badge>
                </div>

                <div className="space-y-1.5 flex-1">
                  <h3 className="text-lg sm:text-xl font-bold tracking-tight text-foreground">
                    Decision Recommendations
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    Prescriptive playbooks simulated to maximize ROI, customer retention, and capital efficiency.
                  </p>
                </div>

                <div className="mt-4 p-3 rounded-lg bg-accent/10 border border-accent/20 text-xs space-y-1">
                  <span className="font-semibold text-accent">Simulated Play:</span>
                  <p className="text-muted-foreground leading-relaxed">Shift 15% ad budget to search → Projected +$34k ARR</p>
                </div>
              </div>
            </div>
          </StaggerItem>

          <StaggerItem>
            <div className="h-full rounded-2xl border border-border/70 bg-card/70 p-6 sm:p-8 backdrop-blur-xl relative overflow-hidden group hover:border-primary/40 hover:-translate-y-0.5 transition-all duration-300 card-linear-glow">
              <div className="relative z-10 space-y-4 h-full flex flex-col">
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-xl bg-primary/15 text-primary">
                    <Database className="h-6 w-6" />
                  </div>
                  <Badge variant="outline" className="text-[10px]">Instant Connect</Badge>
                </div>

                <div className="space-y-1.5 flex-1">
                  <h3 className="text-lg sm:text-xl font-bold tracking-tight text-foreground">
                    Unified Data Connectors
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    Seamless ingestion from PostgreSQL, Supabase, Snowflake, Stripe, and REST webhooks in seconds.
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-2">
                  <span className="px-2 py-0.5 rounded bg-muted/60 text-[10px] font-mono">Postgres</span>
                  <span className="px-2 py-0.5 rounded bg-muted/60 text-[10px] font-mono">Supabase</span>
                  <span className="px-2 py-0.5 rounded bg-muted/60 text-[10px] font-mono">Stripe</span>
                  <span className="px-2 py-0.5 rounded bg-muted/60 text-[10px] font-mono">Snowflake</span>
                </div>
              </div>
            </div>
          </StaggerItem>

          <StaggerItem className="md:col-span-2">
            <div className="h-full rounded-2xl border border-border/70 bg-card/70 p-6 sm:p-8 backdrop-blur-xl relative overflow-hidden group hover:border-emerald-500/40 hover:-translate-y-0.5 transition-all duration-300 card-linear-glow">
              <div className="relative z-10 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
                    <ShieldCheck className="h-6 w-6" />
                  </div>
                  <Badge variant="success" className="text-[10px]">SOC2 Ready</Badge>
                </div>

                <div className="space-y-1.5">
                  <h3 className="text-lg sm:text-xl font-bold tracking-tight text-foreground">
                    Enterprise Isolation
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    Zero model retention, encrypted multi-tenant workspaces, and strict role-based access control.
                  </p>
                </div>

                <div className="pt-2 text-xs text-emerald-400/90 font-medium flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Client-side Encryption & Audit Trail</span>
                </div>
              </div>
            </div>
          </StaggerItem>
        </StaggerContainer>
      </div>
    </section>
  );
}
