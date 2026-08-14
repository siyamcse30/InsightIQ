"use client";

import React from "react";
import { TrendingUp, Clock, DollarSign, Users } from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/shared/motion-wrapper";
import { Badge } from "@/components/ui/badge";

export function TrustedMetrics() {
  const metrics = [
    {
      value: "99.4%",
      label: "Forecast Accuracy",
      description: "Across multi-variate time-series enterprise metrics",
      icon: TrendingUp,
      accentColor: "text-primary",
    },
    {
      value: "10x",
      label: "Faster Decision Cycles",
      description: "From raw data ingestion to automated executive action",
      icon: Clock,
      accentColor: "text-secondary",
    },
    {
      value: "$4.2M+",
      label: "Decisions Modeled",
      description: "In optimized capital allocation and ARR expansion",
      icon: DollarSign,
      accentColor: "text-accent",
    },
    {
      value: "450+",
      label: "Teams & Labs",
      description: "Innovators, researchers, and venture-backed founders",
      icon: Users,
      accentColor: "text-emerald-400",
    },
  ];

  const partners = [
    "STANFORD AI LAB",
    "MIT INNOVATION",
    "YC FOUNDERS",
    "VERCEL PARTNER",
    "SUPABASE SSR",
    "AWS ACTIVATION",
  ];

  return (
    <section className="relative w-full py-16 border-y border-border/50 bg-card/20 backdrop-blur-sm">
      <div className="container max-w-6xl px-4 sm:px-8 mx-auto space-y-12">
        {/* Section Tag */}
        <div className="flex flex-col items-center text-center space-y-2">
          <Badge variant="subtle" className="text-xs">
            Proven Performance & Trust
          </Badge>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
            Trusted by Builders, Backed by Precise Intelligence
          </h2>
        </div>

        {/* Metrics Grid */}
        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {metrics.map((item, idx) => {
            const Icon = item.icon;
            return (
              <StaggerItem key={idx}>
                <div className="relative p-6 rounded-2xl border border-border/60 bg-card/60 hover:bg-card/90 transition-all duration-300 hover:border-primary/40 group text-left space-y-2 card-linear-glow">
                  <div className="flex items-center justify-between">
                    <div className={`text-3xl sm:text-4xl font-extrabold tracking-tight font-sans ${item.accentColor} tabular-nums`}>
                      {item.value}
                    </div>
                    <div className="p-2 rounded-lg bg-muted/60 text-muted-foreground group-hover:text-foreground transition-colors">
                      <Icon className="h-4 w-4" />
                    </div>
                  </div>
                  <h3 className="text-sm font-semibold text-foreground pt-1">
                    {item.label}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        {/* Partner Logos Strip */}
        <FadeIn delay={0.3}>
          <div className="pt-4 space-y-4 text-center">
            <p className="text-[11px] uppercase tracking-widest text-muted-foreground/80 font-semibold">
              Powering Modern AI Teams & University Hackathon Innovators
            </p>
            <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
              {partners.map((partner, i) => (
                <span
                  key={i}
                  className="text-xs sm:text-sm font-mono font-bold tracking-wider text-muted-foreground hover:text-foreground transition-colors"
                >
                  {partner}
                </span>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
