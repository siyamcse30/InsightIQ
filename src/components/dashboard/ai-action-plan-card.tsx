"use client";

import React, { useState, useEffect } from "react";
import {
  Sparkles,
  Zap,
  Target,
  AlertTriangle,
  TrendingUp,
  CheckCircle2,
  ChevronRight,
  Clock,
  Loader2,
  RefreshCw,
  ClipboardList,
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
import { cn } from "@/lib/utils";
import { generateActionPlan } from "@/actions/ai";
import { showToast } from "@/lib/toast";
import { sanitizeHtml } from "@/lib/sanitize";

interface ActionPlanItem {
  id: number;
  priority: "critical" | "high" | "medium";
  title: string;
  rationale: string;
  impact: string;
  effort: string;
  deadline: string;
}

const PRIORITY_CONFIG = {
  critical: {
    label: "Critical",
    badgeVariant: "primary" as const,
    dot: "bg-rose-500",
    border: "border-rose-500/20",
    bg: "bg-rose-500/5",
    iconColor: "text-rose-500",
    icon: AlertTriangle,
  },
  high: {
    label: "High",
    badgeVariant: "accent" as const,
    dot: "bg-amber-500",
    border: "border-amber-500/20",
    bg: "bg-amber-500/5",
    iconColor: "text-amber-500",
    icon: Target,
  },
  medium: {
    label: "Medium",
    badgeVariant: "secondary" as const,
    dot: "bg-secondary",
    border: "border-secondary/20",
    bg: "bg-secondary/5",
    iconColor: "text-secondary",
    icon: Zap,
  },
};

export function AiActionPlanCard() {
  const [actions, setActions] = useState<ActionPlanItem[]>([]);
  const [doneIds, setDoneIds] = useState<number[]>([]);
  const [loading, setLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const fetchActionPlan = async (quiet = false) => {
    if (!quiet) setLoading(true);
    try {
      const data = await generateActionPlan();
      setActions(data);
    } catch (err) {
      console.error(err);
      showToast.error("Inference Failure", "Could not compile action recommendations.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchActionPlan();
  }, []);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await fetchActionPlan(true);
    setIsRefreshing(false);
    showToast.success("Action Plan Updated", "Consultant priority roadmap recalculated.");
  };

  const toggleDone = (id: number) => {
    const isNowDone = !doneIds.includes(id);
    setDoneIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );

    if (isNowDone) {
      const title = actions.find((a) => a.id === id)?.title;
      showToast.success("Task Complete", `Marked as done: "${title}"`);
    }
  };

  const remaining = actions.filter((a) => !doneIds.includes(a.id)).length;

  return (
    <Card
      role="region"
      aria-labelledby="action-plan-title"
      className="border-border/60 overflow-hidden card-linear-glow hover:border-border/90 transition-colors duration-200 min-h-0"
    >
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between gap-3">
          <div>
            <CardTitle id="action-plan-title" className="text-lg sm:text-xl font-semibold flex items-center gap-2 leading-tight">
              <Sparkles className="h-4 w-4 text-primary" aria-hidden="true" />
              AI Action Plan
            </CardTitle>
            <CardDescription className="text-xs sm:text-[13px] text-muted-foreground mt-0.5">
              AI-prioritized decisions ranked by projected business impact
            </CardDescription>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-muted-foreground hover:text-foreground touch-target"
              onClick={handleRefresh}
              disabled={isRefreshing || loading}
              aria-label={isRefreshing ? "Refreshing action plan" : "Refresh action plan"}
            >
              <RefreshCw
                className={cn("h-3.5 w-3.5", isRefreshing && "animate-spin")}
                aria-hidden="true"
              />
            </Button>
            <Badge variant={remaining > 0 ? "primary" : "success"} className="text-xs" aria-label={`${remaining} open actions`}>
              {loading ? "..." : remaining > 0 ? `${remaining} Open` : "All Done"}
            </Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-0 min-h-[200px] flex flex-col justify-center">
        {loading ? (
          <div
            className="flex flex-col items-center justify-center py-16 gap-2.5 text-center"
            role="status"
            aria-live="polite"
            aria-busy="true"
          >
            <Loader2 className="h-6 w-6 animate-spin text-primary" aria-hidden="true" />
            <p className="text-xs sm:text-sm text-muted-foreground italic">Prioritizing action list by highest ROI...</p>
          </div>
        ) : actions.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 px-4 gap-3 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-muted/50 text-muted-foreground" aria-hidden="true">
              <ClipboardList className="h-6 w-6" />
            </div>
            <h3 className="text-sm sm:text-base font-semibold text-foreground">No action items</h3>
            <p className="text-xs sm:text-sm text-muted-foreground max-w-xs">
              Action recommendations will appear once your telemetry data is analyzed.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-border/40" role="list" aria-label="Action plan items">
            {actions.map((action) => {
              const isDone = doneIds.includes(action.id);
              const config = PRIORITY_CONFIG[action.priority] || PRIORITY_CONFIG.medium;
              const Icon = config.icon;

              return (
                <div
                  key={action.id}
                  role="listitem"
                  className={cn(
                    "flex gap-3 sm:gap-3.5 px-4 sm:px-5 py-3.5 sm:py-4 transition-all duration-200",
                    isDone ? "opacity-50" : "hover:bg-muted/30"
                  )}
                >
                  <div className="flex flex-col items-center gap-1.5 pt-0.5">
                    <div
                      className={cn(
                        "flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border",
                        config.bg,
                        config.border
                      )}
                      aria-hidden="true"
                    >
                      <Icon className={cn("h-4 w-4", config.iconColor)} aria-hidden="true" />
                    </div>
                    <div className={cn("h-3 w-0.5 rounded-full flex-1", config.dot, "opacity-30 hidden sm:block")} aria-hidden="true" />
                  </div>

                  <div className="flex-1 min-w-0 space-y-1.5">
                    <div className="flex items-start justify-between gap-2">
                      <p
                        className={cn(
                          "text-sm sm:text-[15px] font-semibold leading-snug",
                          isDone
                            ? "line-through text-muted-foreground"
                            : "text-foreground"
                        )}
                      >
                        {action.title}
                      </p>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <Badge variant={config.badgeVariant} className="text-[9px] sm:text-[10px] h-4 px-1.5" aria-label={`${config.label} priority`}>
                          {config.label}
                        </Badge>
                      </div>
                    </div>

                    <p 
                      className="text-xs sm:text-[13px] text-muted-foreground leading-relaxed"
                      dangerouslySetInnerHTML={{ __html: sanitizeHtml(action.rationale) }}
                    />

                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-1 text-[11px] sm:text-[12px] text-muted-foreground">
                      <span className="flex items-center gap-1" aria-label={`Impact: ${action.impact}`}>
                        <TrendingUp className="h-3 w-3 text-emerald-500" aria-hidden="true" />
                        <span className="text-emerald-600 dark:text-emerald-400 font-semibold font-tabular">{action.impact}</span>
                      </span>
                      <span>Effort: {action.effort}</span>
                      <span className="flex items-center gap-1" aria-label={`Deadline: ${action.deadline}`}>
                        <Clock className="h-3 w-3" aria-hidden="true" />
                        {action.deadline}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-2 shrink-0 pt-0.5">
                    <button
                      onClick={() => toggleDone(action.id)}
                      className={cn(
                        "flex h-5 w-5 sm:h-6 sm:w-6 items-center justify-center rounded-full border-2 transition-all touch-target",
                        isDone
                          ? "border-emerald-500 bg-emerald-500"
                          : "border-border hover:border-primary"
                      )}
                      aria-label={isDone ? `Mark "${action.title}" as not done` : `Mark "${action.title}" as done`}
                      aria-pressed={isDone}
                    >
                      {isDone && <CheckCircle2 className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-white" aria-hidden="true" />}
                    </button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-6 w-6 sm:h-7 sm:w-7 text-muted-foreground hover:text-primary touch-target"
                      disabled={isDone}
                      aria-label={`View details for "${action.title}"`}
                    >
                      <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
