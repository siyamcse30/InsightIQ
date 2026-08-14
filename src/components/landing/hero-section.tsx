"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BrainCircuit,
  Sparkles,
  Bot,
  Play,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { showToast } from "@/lib/toast";
import { FadeIn, SlideUp } from "@/components/shared/motion-wrapper";

export function HeroSection() {
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);
  const [selectedPrompt, setSelectedPrompt] = useState(
    "Explain why Q2 enterprise churn dropped by 18.4%"
  );
  const [isSimulating, setIsSimulating] = useState(false);
  const [simulationResult, setSimulationResult] = useState<string | null>(null);

  const samplePrompts = [
    "Explain why Q2 enterprise churn dropped by 18.4%",
    "Forecast MRR and runway for next 3 quarters",
    "Simulate impact of 12% pricing expansion on tier-2 accounts",
  ];

  const handleRunAnalysis = (prompt: string) => {
    setSelectedPrompt(prompt);
    setIsSimulating(true);
    setSimulationResult(null);

    setTimeout(() => {
      setIsSimulating(false);
      setSimulationResult(
        "InsightIQ Analysis: Churn decrease was driven by a 42% increase in new onboarding feature adoption and proactive CS alerts. Predicted Q3 retention: 96.2% (+2.1% YoY)."
      );
      showToast.ai("AI Analysis Completed", "Inference executed in 240ms with 99.4% confidence score.");
    }, 900);
  };

  return (
    <section className="relative w-full overflow-hidden pt-14 md:pt-20 lg:pt-24 section-padding">
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[380px] bg-gradient-to-tr from-[#7C3AED]/25 via-[#4F46E5]/20 to-[#06B6D4]/20 blur-[120px] pointer-events-none rounded-full" />
      <div className="absolute top-1/3 left-1/4 w-[320px] h-[320px] bg-[#7C3AED]/15 blur-[90px] pointer-events-none rounded-full" />
      <div className="absolute top-1/3 right-1/4 w-[320px] h-[320px] bg-[#06B6D4]/15 blur-[90px] pointer-events-none rounded-full" />

      <div className="section-container relative z-10 mx-auto text-center space-y-7">
        <FadeIn delay={0.1}>
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1.5 text-[11px] font-semibold text-primary backdrop-blur-md shadow-sm hover:border-primary/50 transition-colors">
            <Sparkles className="h-3 w-3 text-accent animate-pulse" />
            <span>University AI Hackathon MVP</span>
            <span className="text-muted-foreground/60">•</span>
            <span className="text-accent font-medium">v1.0 Live Demo</span>
          </div>
        </FadeIn>

        <SlideUp delay={0.2}>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight font-sans text-foreground max-w-5xl mx-auto leading-[1.05] text-balance">
            Transform Business Data into{" "}
            <span className="gradient-brand-text">Smart Decisions</span>
          </h1>
        </SlideUp>

        <SlideUp delay={0.3}>
          <p className="mx-auto max-w-2xl text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed font-normal">
            AI-powered BI that explains performance in seconds, predicts revenue
            with confidence, and prescribes exact next moves — no dashboards,
            no data team needed.
          </p>
        </SlideUp>

        <SlideUp delay={0.4}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
            <Button
              size="xl"
              variant="gradient"
              onClick={() => setIsDemoModalOpen(true)}
              className="w-full sm:w-auto gap-2.5 shadow-lg shadow-primary/25 cursor-pointer"
            >
              <BrainCircuit className="h-5 w-5" />
              <span>Try AI Analysis Free</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button
              size="xl"
              variant="outline"
              asChild
              className="w-full sm:w-auto gap-2 border-border/80 bg-card/60 backdrop-blur-md hover:bg-muted/70 text-foreground"
            >
              <Link href="/dashboard">
                <Play className="h-4 w-4 text-accent fill-accent/20" />
                <span>Watch 60s Demo</span>
              </Link>
            </Button>
          </div>
        </SlideUp>

        <SlideUp delay={0.5}>
          <div className="mt-10 max-w-3xl mx-auto rounded-2xl border border-border/80 bg-card/70 p-3.5 sm:p-5 shadow-2xl backdrop-blur-xl space-y-3 text-left card-linear-glow">
            <div className="flex items-center justify-between border-b border-border/40 pb-2.5">
              <div className="flex items-center gap-2">
                <div className="flex h-6 w-6 items-center justify-center rounded-md bg-primary/20 text-primary">
                  <Bot className="h-3.5 w-3.5" />
                </div>
                <span className="text-xs font-semibold text-foreground">
                  InsightIQ Decision Copilot
                </span>
              </div>
              <Badge variant="success" dot dotPulse className="text-[10px] h-5">
                AI Engine Active
              </Badge>
            </div>

            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                value={selectedPrompt}
                onChange={(e) => setSelectedPrompt(e.target.value)}
                placeholder="Ask any question about your revenue, churn, or growth..."
                className="flex-1 h-9 bg-background/60 border border-input rounded-lg px-3.5 text-xs sm:text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
              />
              <Button
                size="sm"
                variant="gradient"
                onClick={() => handleRunAnalysis(selectedPrompt)}
                isLoading={isSimulating}
                className="shrink-0 h-9 text-xs"
              >
                Analyze
              </Button>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
              <span className="text-[10px] text-muted-foreground mr-1">Try:</span>
              {samplePrompts.map((p, idx) => (
                <button
                  key={idx}
                  onClick={() => handleRunAnalysis(p)}
                  className="text-[10px] px-2.5 py-1 rounded-lg bg-muted/60 hover:bg-primary/15 hover:text-primary transition-colors text-muted-foreground truncate max-w-[260px] sm:max-w-none text-left cursor-pointer"
                >
                  {p}
                </button>
              ))}
            </div>

            {simulationResult && (
              <div className="mt-2.5 p-3 rounded-xl bg-primary/10 border border-primary/20 text-xs text-foreground space-y-1 animate-fade-in">
                <div className="flex items-center gap-1.5 text-primary font-semibold text-xs">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Instant Intelligence Synthesis</span>
                </div>
                <p className="text-muted-foreground leading-relaxed">{simulationResult}</p>
              </div>
            )}
          </div>
        </SlideUp>

        <FadeIn delay={0.6}>
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-5 pt-4 text-[11px] sm:text-xs text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
              <span>Real-time Predictive ML</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-accent" />
              <span>Autonomous Decision Prescriptions</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-primary" />
              <span>Zero-Config SQL Ingestion</span>
            </div>
          </div>
        </FadeIn>
      </div>

      <Dialog open={isDemoModalOpen} onOpenChange={setIsDemoModalOpen}>
        <DialogContent className="max-w-xl p-6 sm:p-8">
          <DialogHeader>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/15 text-primary mb-2">
              <BrainCircuit className="h-5 w-5" />
            </div>
            <DialogTitle className="text-xl">Interactive AI Analysis</DialogTitle>
            <DialogDescription>
              Experience InsightIQ&apos;s real-time decision synthesis and predictive model simulation.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 pt-2">
            <div className="space-y-2">
              <label className="text-xs font-semibold text-foreground">
                Query Enterprise Scenario
              </label>
              <textarea
                value={selectedPrompt}
                onChange={(e) => setSelectedPrompt(e.target.value)}
                rows={3}
                className="w-full rounded-xl border border-input bg-background p-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 resize-none text-foreground"
              />
            </div>

            <div className="flex items-center justify-between">
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleRunAnalysis(selectedPrompt)}
                isLoading={isSimulating}
              >
                Run AI Inference
              </Button>
              <Button
                variant="gradient"
                size="sm"
                asChild
                onClick={() => setIsDemoModalOpen(false)}
              >
                <Link href="/dashboard">Open Full Platform</Link>
              </Button>
            </div>

            {simulationResult && (
              <div className="p-4 rounded-xl bg-primary/10 border border-primary/25 text-xs text-foreground space-y-1">
                <span className="font-semibold text-primary">Model Output:</span>
                <p className="text-muted-foreground leading-relaxed">{simulationResult}</p>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
