"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, BrainCircuit, Sparkles, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FadeIn, SlideUp } from "@/components/shared/motion-wrapper";

export function CtaBanner() {
  return (
    <section className="relative w-full section-padding overflow-hidden border-t border-border/40">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[340px] bg-gradient-to-r from-[#7C3AED]/20 via-[#4F46E5]/20 to-[#06B6D4]/20 blur-[120px] pointer-events-none rounded-full" />

      <div className="section-container relative z-10 text-center space-y-6 sm:space-y-7 stagger-children">
        <FadeIn delay={0.1}>
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1 text-[11px] sm:text-xs font-semibold text-primary">
            <Sparkles className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
            <span>Ready for Investors & Scale</span>
          </div>
        </FadeIn>

        <SlideUp delay={0.2}>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight font-sans text-foreground max-w-3xl mx-auto leading-[1.1] text-balance">
            Ready to Turn Complex Data into{" "}
            <span className="gradient-brand-text">Clear Decisions?</span>
          </h2>
        </SlideUp>

        <SlideUp delay={0.3}>
          <p className="text-sm sm:text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Deploy continuous AI intelligence across your SaaS metrics in minutes. Experience autonomous predictions and decision playbooks built for speed.
          </p>
        </SlideUp>

        <SlideUp delay={0.4}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
            <Button size="lg" variant="gradient" asChild className="w-full sm:w-auto gap-2 shadow-xl shadow-primary/30">
              <Link href="/dashboard">
                <BrainCircuit className="h-5 w-5" />
                <span>Launch Live Platform</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="w-full sm:w-auto gap-2 border-border/80 bg-card/60 backdrop-blur-md hover:bg-muted/70">
              <Link href="/register">Create Free Account</Link>
            </Button>
          </div>
        </SlideUp>

        <FadeIn delay={0.5}>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-[11px] sm:text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
              No credit card required
            </span>
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
              Instant SQL & CSV ingestion
            </span>
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
              SOC2 Ready encryption
            </span>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
