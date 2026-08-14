"use client";

import React from "react";
import {
  Database,
  Cpu,
  LineChart,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { StaggerContainer, StaggerItem } from "@/components/shared/motion-wrapper";

export function HowItWorks() {
  const steps = [
    {
      step: "01",
      title: "Connect & Unify Data",
      description:
        "Link your PostgreSQL, Supabase, Stripe, or warehouse data in under 2 minutes with zero schema mapping required.",
      icon: Database,
      badge: "Fast Ingestion",
      color: "from-[#7C3AED] to-[#4F46E5]",
    },
    {
      step: "02",
      title: "Continuous Autonomous Analysis",
      description:
        "InsightIQ models continuously scan your business metrics, pinpointing anomalies and attributing exact drivers.",
      icon: Cpu,
      badge: "Real-time AI",
      color: "from-[#4F46E5] to-[#06B6D4]",
    },
    {
      step: "03",
      title: "Predictive Scenario Simulation",
      description:
        "Simulate potential growth decisions—pricing adjustments, ad spend shifts, and churn risks—before committing capital.",
      icon: LineChart,
      badge: "Multi-Variate ML",
      color: "from-[#06B6D4] to-[#7C3AED]",
    },
    {
      step: "04",
      title: "Execute & Measure ROI",
      description:
        "Receive prioritized, actionable decision playbooks that your executive and product teams can execute with measurable tracking.",
      icon: CheckCircle2,
      badge: "Outcome Driven",
      color: "from-[#7C3AED] to-[#06B6D4]",
    },
  ];

  return (
    <section id="how-it-works" className="relative w-full section-padding bg-card/20 border-y border-border/50">
      <div className="section-container mx-auto space-y-12 md:space-y-16">
        <div className="section-header stagger-children">
          <Badge variant="accent" className="text-xs">
            Simple 4-Step Process
          </Badge>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight font-sans text-foreground">
            From Raw Telemetry to High-Confidence Decisions
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            No complex ETL pipelines or manual dashboard building. Connect your data once and let autonomous intelligence deliver decision-ready insights.
          </p>
        </div>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6 relative">
          {steps.map((item, index) => {
            const Icon = item.icon;
            return (
              <StaggerItem key={index} className="relative">
                <div className="h-full rounded-2xl border border-border/70 bg-card/70 p-6 sm:p-8 flex flex-col justify-between space-y-5 hover:border-primary/40 hover:-translate-y-0.5 transition-all duration-300 group card-linear-glow backdrop-blur-xl">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xl sm:text-2xl font-black font-mono tracking-tighter text-muted-foreground/50 group-hover:text-primary transition-colors">
                        {item.step}
                      </span>
                      <Badge variant="subtle" className="text-[10px]">
                        {item.badge}
                      </Badge>
                    </div>

                    <div className="flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20 text-primary group-hover:scale-105 transition-transform">
                      <Icon className="h-6 w-6" />
                    </div>

                    <h3 className="text-base sm:text-lg font-bold tracking-tight text-foreground">
                      {item.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-border/30 flex items-center text-[11px] font-medium text-primary gap-1">
                    <span>Automated step</span>
                    <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
