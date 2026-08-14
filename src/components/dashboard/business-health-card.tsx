"use client";

import React, { useState } from "react";
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  Radar,
  ResponsiveContainer,
} from "recharts";
import {
  Sparkles,
  TrendingUp,
  TrendingDown,
  Minus,
  BrainCircuit,
  Loader2,
  RefreshCw,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { generateBusinessHealthAnalysis } from "@/actions/ai";
import { showToast } from "@/lib/toast";

const HEALTH_DIMENSIONS = [
  { subject: "Revenue", score: 88, fullMark: 100 },
  { subject: "Retention", score: 74, fullMark: 100 },
  { subject: "Growth", score: 91, fullMark: 100 },
  { subject: "Margins", score: 67, fullMark: 100 },
  { subject: "Pipeline", score: 82, fullMark: 100 },
  { subject: "NPS", score: 78, fullMark: 100 },
];

const OVERALL_SCORE = 80;

const DIMENSION_SUMMARY = [
  { label: "Revenue", value: "88/100", trend: "up" as const, change: "+4" },
  { label: "Retention", value: "74/100", trend: "down" as const, change: "-2" },
  { label: "Growth", value: "91/100", trend: "up" as const, change: "+7" },
  { label: "Margins", value: "67/100", trend: "down" as const, change: "-3" },
];

function scoreToLabel(score: number) {
  if (score >= 85) return { label: "Excellent", color: "text-emerald-500" };
  if (score >= 70) return { label: "Good", color: "text-primary" };
  if (score >= 55) return { label: "Fair", color: "text-amber-500" };
  return { label: "At Risk", color: "text-rose-500" };
}

export function BusinessHealthCard() {
  const { label, color } = scoreToLabel(OVERALL_SCORE);
  const [modalOpen, setModalOpen] = useState(false);
  const [analysisText, setAnalysisText] = useState("");
  const [loading, setLoading] = useState(false);

  const handleOpenAnalysis = async () => {
    setModalOpen(true);
    if (analysisText) return;
    
    setLoading(true);
    try {
      const data = await generateBusinessHealthAnalysis();
      setAnalysisText(data);
    } catch (err) {
      console.error(err);
      showToast.error("Inference Failure", "Could not analyze dimension variance.");
    } finally {
      setLoading(false);
    }
  };

  const handleRecalculate = async () => {
    setLoading(true);
    try {
      const data = await generateBusinessHealthAnalysis();
      setAnalysisText(data);
      showToast.success("Analysis Refreshed", "Business health modeling metrics updated.");
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Card
        role="region"
        aria-labelledby="business-health-title"
        variant="default"
        interactive
        onClick={handleOpenAnalysis}
        className="border-border/60 overflow-hidden h-full cursor-pointer card-linear-glow card-hover-lift min-h-0"
      >
        <CardHeader className="pb-2">
          <div className="flex items-start justify-between gap-3">
            <div>
              <CardTitle id="business-health-title" className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-primary" aria-hidden="true" />
                Business Health Score
              </CardTitle>
              <CardDescription className="text-xs sm:text-sm">
                AI-computed composite across 6 dimensions
              </CardDescription>
            </div>
            <Badge variant="primary" className="text-[10px] shrink-0">
              Click to Analyze
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div
            className="relative flex items-center justify-center h-[180px] sm:h-[200px]"
            role="img"
            aria-label={`Radar chart showing business health dimensions: Revenue 88, Retention 74, Growth 91, Margins 67, Pipeline 82, NPS 78. Overall score ${OVERALL_SCORE} ${label}`}
          >
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={HEALTH_DIMENSIONS} margin={{ top: 10, right: 20, bottom: 10, left: 20 }}>
                <PolarGrid
                  stroke="hsl(var(--border) / 0.5)"
                  gridType="polygon"
                />
                <PolarAngleAxis
                  dataKey="subject"
                  tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12, fontWeight: 500 }}
                />
                <Radar
                  name="Health"
                  dataKey="score"
                  stroke="#7C3AED"
                  fill="#7C3AED"
                  fillOpacity={0.25}
                  strokeWidth={2}
                />
              </RadarChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none" aria-hidden="true">
              <span className={cn("text-3xl sm:text-4xl font-black font-tabular", color)}>
                {OVERALL_SCORE}
              </span>
              <span className={cn("text-[11px] font-bold", color)}>{label}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2" role="list" aria-label="Dimension breakdown">
            {DIMENSION_SUMMARY.map(({ label: dim, value, trend, change }) => (
              <div
                key={dim}
                role="listitem"
                className="flex items-center justify-between rounded-lg bg-muted/40 px-3 py-2 hover:bg-muted/60 transition-colors"
              >
                <div>
                  <p className="text-[10px] sm:text-xs text-muted-foreground font-medium">{dim}</p>
                  <p className="text-xs sm:text-sm font-bold text-foreground font-tabular">{value}</p>
                </div>
                <span
                  className={cn(
                    "inline-flex items-center gap-0.5 text-[10px] sm:text-xs font-semibold px-1.5 py-0.5 rounded-md",
                    trend === "up"
                      ? "bg-emerald-500/10 text-emerald-500"
                      : trend === "down"
                      ? "bg-rose-500/10 text-rose-500"
                      : "bg-muted text-muted-foreground"
                  )}
                  aria-label={`${dim} trend: ${trend} ${change}`}
                >
                  {trend === "up" ? (
                    <TrendingUp className="h-3 w-3" aria-hidden="true" />
                  ) : trend === "down" ? (
                    <TrendingDown className="h-3 w-3" aria-hidden="true" />
                  ) : (
                    <Minus className="h-3 w-3" aria-hidden="true" />
                  )}
                  {change}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent className="max-w-2xl p-5 sm:p-8" aria-describedby="health-analysis-desc">
          <DialogHeader>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/15 text-primary mb-2" aria-hidden="true">
              <BrainCircuit className="h-5 w-5" aria-hidden="true" />
            </div>
            <DialogTitle className="text-xl">Business Health Score Analysis</DialogTitle>
            <DialogDescription id="health-analysis-desc">
              A multi-dimensional diagnostic attribution compiled by InsightIQ Consultant Model.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 pt-2" aria-live="polite" aria-busy={loading}>
            {loading ? (
              <div className="flex flex-col items-center justify-center py-12 gap-3 text-center" role="status">
                <Loader2 className="h-8 w-8 animate-spin text-primary" aria-hidden="true" />
                <p className="text-xs sm:text-sm text-muted-foreground italic">Running financial diagnostic engine...</p>
              </div>
            ) : (
              <>
                <div className="text-xs sm:text-sm text-foreground leading-relaxed whitespace-pre-wrap font-sans border rounded-xl p-4 bg-muted/30 space-y-4">
                  {analysisText}
                </div>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between pt-2 gap-3">
                  <Button variant="ghost" size="sm" onClick={handleRecalculate} className="gap-1.5 text-xs sm:text-xs self-start sm:self-auto">
                    <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Recalculate Diagnostics</span>
                  </Button>
                  <Button size="sm" onClick={() => setModalOpen(false)} className="self-end sm:self-auto">
                    Close Analysis
                  </Button>
                </div>
              </>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
