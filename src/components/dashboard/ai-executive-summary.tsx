"use client";

import React, { useState, useEffect } from "react";
import {
  Sparkles,
  BrainCircuit,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Zap,
  RefreshCw,
  AlertCircle,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { generateExecutiveSummary } from "@/actions/ai";
import { showToast } from "@/lib/toast";
import { sanitizeHtml } from "@/lib/sanitize";

interface ExecutiveSummaryData {
  headline: string;
  confidence: number;
  insights: Array<{
    type: "positive" | "warning" | "neutral";
    text: string;
  }>;
  topAction: {
    label: string;
    impact: string;
    urgency: string;
  };
}

const insightStyles = {
  positive: {
    icon: CheckCircle2,
    color: "text-emerald-500",
    bg: "bg-emerald-500/8 border-emerald-500/20",
  },
  warning: {
    icon: AlertTriangle,
    color: "text-amber-500",
    bg: "bg-amber-500/8 border-amber-500/20",
  },
  neutral: {
    icon: TrendingUp,
    color: "text-accent",
    bg: "bg-accent/8 border-accent/20",
  },
};

export function AiExecutiveSummary() {
  const [expanded, setExpanded] = useState(true);
  const [summary, setSummary] = useState<ExecutiveSummaryData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const fetchSummary = async (quiet = false) => {
    if (!quiet) setLoading(true);
    setError(false);
    try {
      const data = await generateExecutiveSummary();
      setSummary(data);
    } catch (err) {
      console.error(err);
      setError(true);
      showToast.error("Inference Error", "Failed to retrieve executive summary.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSummary();
  }, []);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await fetchSummary(true);
    setIsRefreshing(false);
    showToast.success("Summary Updated", "AI summary models refreshed successfully.");
  };

  if (loading) {
    return (
      <div
        role="status"
        aria-label="Loading executive summary"
        aria-busy="true"
        className="rounded-2xl border border-border/70 bg-card p-5 sm:p-6 space-y-4 relative card-linear-glow"
      >
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl skeleton-shimmer" aria-hidden="true" />
          <div className="space-y-2 flex-1">
            <div className="h-4 w-32 skeleton-shimmer rounded" aria-hidden="true" />
            <div className="h-3 w-48 skeleton-shimmer rounded" aria-hidden="true" />
          </div>
          <div className="h-7 w-16 skeleton-shimmer rounded-full" aria-hidden="true" />
        </div>
        <div className="h-5 w-3/4 skeleton-shimmer rounded mt-2" aria-hidden="true" />
        <div className="space-y-2 pt-2">
          <div className="h-10 w-full skeleton-shimmer rounded" aria-hidden="true" />
          <div className="h-10 w-full skeleton-shimmer rounded" aria-hidden="true" />
        </div>
      </div>
    );
  }

  if (error || !summary) {
    return (
      <div
        role="alert"
        aria-labelledby="exec-summary-error-title"
        className="rounded-2xl border border-rose-500/20 bg-rose-500/5 p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 card-linear-glow"
      >
        <div className="flex items-center gap-3">
          <AlertCircle className="h-6 w-6 text-rose-500 shrink-0" aria-hidden="true" />
          <div>
            <h3 id="exec-summary-error-title" className="text-sm sm:text-base font-semibold text-foreground">Failed to analyze telemetry</h3>
            <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">Please check your network and try again.</p>
          </div>
        </div>
        <Button variant="outline" size="sm" onClick={() => fetchSummary()} className="shrink-0 gap-1.5 border-rose-500/20 text-rose-500 hover:bg-rose-500/10">
          <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Retry Inference</span>
        </Button>
      </div>
    );
  }

  return (
    <section
      role="region"
      aria-labelledby="exec-summary-title"
      className="rounded-2xl border border-primary/25 bg-gradient-to-br from-primary/[0.06] via-card to-card overflow-hidden relative card-linear-glow hover:border-border/90 transition-colors duration-200"
    >
      <div className="h-0.5 w-full bg-gradient-to-r from-primary via-secondary to-accent" aria-hidden="true" />

      <div className="p-5 sm:p-6 space-y-4">
        <header className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary shadow-md shadow-primary/25" aria-hidden="true">
              <BrainCircuit className="h-5 w-5 text-white" aria-hidden="true" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 id="exec-summary-title" className="text-lg sm:text-xl font-semibold text-foreground tracking-tight leading-tight">AI Executive Summary</h2>
                <Badge variant="primary" dot dotPulse className="text-[10px] h-4" aria-label="Live analysis in progress">
                  Live
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground mt-0.5">
                InsightIQ v2.1 · Grounded Consultant Model
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div className="hidden sm:flex flex-col items-end" aria-label={`Confidence score ${summary.confidence} percent`}>
              <span className="text-xs font-bold text-foreground font-tabular">
                {summary.confidence}%
              </span>
              <span className="text-[10px] text-muted-foreground">Confidence</span>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-muted-foreground hover:text-foreground touch-target"
              onClick={handleRefresh}
              disabled={isRefreshing}
              aria-label={isRefreshing ? "Refreshing summary" : "Refresh summary"}
            >
              <RefreshCw
                className={cn("h-3.5 w-3.5", isRefreshing && "animate-spin")}
                aria-hidden="true"
              />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-muted-foreground hover:text-foreground touch-target"
              onClick={() => setExpanded(!expanded)}
              aria-label={expanded ? "Collapse summary" : "Expand summary"}
              aria-expanded={expanded}
            >
              {expanded ? (
                <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </Button>
          </div>
        </header>

        <div className="flex items-start gap-2.5">
          <Sparkles className="h-5 w-5 text-primary shrink-0 mt-1" aria-hidden="true" />
          <p className="text-sm sm:text-base font-medium text-foreground leading-[1.7]">
            &ldquo;{summary.headline}&rdquo;
          </p>
        </div>

        {expanded && (
          <div className="space-y-2 pt-1 animate-fade-in" aria-label="Key insights">
            {summary.insights.map((insight, i) => {
              const style = insightStyles[insight.type];
              const Icon = style.icon;
              return (
                <div
                  key={i}
                  className={cn(
                    "flex items-start gap-2.5 rounded-xl border px-3.5 py-3 text-xs sm:text-sm",
                    style.bg
                  )}
                  role="article"
                  aria-label={`Insight ${i + 1}: ${insight.type}`}
                >
                  <Icon className={cn("h-4 w-4 shrink-0 mt-0.5", style.color)} aria-hidden="true" />
                  <span
                    className="text-foreground/90 leading-[1.6]"
                    dangerouslySetInnerHTML={{ __html: sanitizeHtml(insight.text) }}
                  />
                </div>
              );
            })}
          </div>
        )}

        <footer className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pt-3 border-t border-border/40">
          <div className="flex items-center gap-2.5">
            <Zap className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
            <div>
              <p className="text-sm sm:text-[15px] font-semibold text-foreground">
                {summary.topAction.label}
              </p>
              <p className="text-xs sm:text-[13px] text-muted-foreground mt-0.5">
                Projected impact:{" "}
                <span className="text-emerald-500 font-semibold font-tabular">
                  {summary.topAction.impact}
                </span>
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 sm:flex-col sm:items-end sm:flex-row-reverse sm:gap-2">
            <Button size="sm" variant="gradient" className="h-7 text-xs gap-1.5 sm:h-8 sm:text-[13px]">
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              Execute Playbook
            </Button>
            <Badge
              variant={summary.topAction.urgency === "High" ? "primary" : "subtle"}
              className="text-[10px]"
              aria-label={`${summary.topAction.urgency} priority`}
            >
              {summary.topAction.urgency} Priority
            </Badge>
          </div>
        </footer>
      </div>
    </section>
  );
}
