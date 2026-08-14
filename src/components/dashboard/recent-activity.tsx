"use client";

import React from "react";
import {
  BrainCircuit,
  TrendingUp,
  UserCheck,
  AlertTriangle,
  Zap,
  FileText,
  DollarSign,
  Package,
  Activity,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const ACTIVITIES = [
  {
    id: 1,
    type: "ai_inference",
    icon: BrainCircuit,
    iconBg: "bg-primary/15 text-primary",
    title: "AI Inference Completed",
    description: "Q3 churn root-cause analysis: SMB tier high-risk cohort identified (34 accounts).",
    time: "2 min ago",
    badge: { label: "AI", variant: "primary" as const },
    confidence: "99.4%",
  },
  {
    id: 2,
    type: "revenue",
    icon: DollarSign,
    iconBg: "bg-emerald-500/15 text-emerald-500",
    title: "Enterprise Deal Closed",
    description: "Acme Corp signed 3-year enterprise contract — $84,000 ARR committed.",
    time: "38 min ago",
    badge: { label: "+$84K ARR", variant: "success" as const },
    confidence: null,
  },
  {
    id: 3,
    type: "alert",
    icon: AlertTriangle,
    iconBg: "bg-amber-500/15 text-amber-500",
    title: "Churn Risk Alert",
    description: "NovaTech (Enterprise) shows declining usage — 3 of 5 seats idle for 14 days.",
    time: "1 hr ago",
    badge: { label: "High Risk", variant: "outline" as const },
    confidence: null,
  },
  {
    id: 4,
    type: "forecast",
    icon: TrendingUp,
    iconBg: "bg-secondary/15 text-secondary",
    title: "Forecast Model Refreshed",
    description: "Q4 ARR projection updated to $268K (+12% vs prior run) with 91% confidence.",
    time: "2 hr ago",
    badge: { label: "Forecast", variant: "secondary" as const },
    confidence: "91%",
  },
  {
    id: 5,
    type: "customer",
    icon: UserCheck,
    iconBg: "bg-accent/15 text-accent",
    title: "New Customer Onboarded",
    description: "FinEdge Payments completed onboarding — first AI analysis dispatched automatically.",
    time: "3 hr ago",
    badge: { label: "New", variant: "accent" as const },
    confidence: null,
  },
  {
    id: 6,
    type: "report",
    icon: FileText,
    iconBg: "bg-muted text-muted-foreground",
    title: "Weekly Executive Brief Generated",
    description: "AI-authored executive summary dispatched to 4 leadership team members.",
    time: "Yesterday",
    badge: { label: "Report", variant: "subtle" as const },
    confidence: null,
  },
  {
    id: 7,
    type: "product",
    icon: Package,
    iconBg: "bg-primary/15 text-primary",
    title: "Feature Adoption Spike",
    description: "Forecast Engine usage +148% this week — AI identified as onboarding driver.",
    time: "Yesterday",
    badge: { label: "Insight", variant: "primary" as const },
    confidence: "88%",
  },
  {
    id: 8,
    type: "revenue",
    icon: Zap,
    iconBg: "bg-emerald-500/15 text-emerald-500",
    title: "AI Playbook Executed",
    description: "SMB reactivation campaign triggered — 12 accounts re-engaged via automated outreach.",
    time: "2 days ago",
    badge: { label: "Action Taken", variant: "success" as const },
    confidence: null,
  },
];

export function RecentActivity() {
  return (
    <Card
      role="region"
      aria-labelledby="recent-activity-title"
      className="border-border/60 overflow-hidden card-linear-glow hover:border-border/90 transition-colors duration-200 min-h-0"
    >
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between gap-3">
          <div>
            <CardTitle id="recent-activity-title">Recent Activity</CardTitle>
            <CardDescription className="text-xs sm:text-sm">
              Live feed of AI inferences, deals, alerts, and system events
            </CardDescription>
          </div>
          <Badge variant="accent" dot dotPulse className="text-[10px] shrink-0" aria-label="Live activity feed updating in real time">
            Live
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div
          className="divide-y divide-border/40 max-h-[380px] sm:max-h-[420px] overflow-y-auto"
          role="feed"
          aria-label="Recent system and business activity feed"
        >
          {ACTIVITIES.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 px-4 gap-3 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-muted/50 text-muted-foreground" aria-hidden="true">
                <Activity className="h-6 w-6" />
              </div>
              <h3 className="text-sm sm:text-base font-semibold text-foreground">No recent activity</h3>
              <p className="text-xs sm:text-sm text-muted-foreground max-w-xs">
                Activity events will appear here as your team takes action and AI models run analyses.
              </p>
            </div>
          ) : (
            ACTIVITIES.map((activity) => {
              const Icon = activity.icon;
              return (
                <article
                  key={activity.id}
                  role="article"
                  className="flex gap-3 px-4 sm:px-5 py-3 sm:py-3.5 hover:bg-muted/30 transition-colors group"
                  aria-label={`${activity.title} — ${activity.time}`}
                >
                  <div
                    className={cn(
                      "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg mt-0.5",
                      activity.iconBg
                    )}
                    aria-hidden="true"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>

                  <div className="flex-1 min-w-0 space-y-0.5">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-xs sm:text-[14px] font-semibold text-foreground leading-snug group-hover:text-primary transition-colors">
                        {activity.title}
                      </h3>
                      <div className="flex items-center gap-1.5 shrink-0">
                        {activity.confidence && (
                          <span className="text-[10px] font-mono text-primary/80 font-tabular hidden sm:inline" aria-label={`Confidence: ${activity.confidence}`}>
                            {activity.confidence}
                          </span>
                        )}
                        <Badge
                          variant={activity.badge.variant}
                          className="text-[9px] sm:text-[10px] h-4 px-1.5 shrink-0"
                        >
                          {activity.badge.label}
                        </Badge>
                      </div>
                    </div>
                    <p className="text-[11px] sm:text-[13px] text-muted-foreground leading-relaxed line-clamp-2">
                      {activity.description}
                    </p>
                    <p className="text-[10px] sm:text-[11px] text-muted-foreground/60 font-tabular">{activity.time}</p>
                  </div>
                </article>
              );
            })
          )}
        </div>
      </CardContent>
    </Card>
  );
}
