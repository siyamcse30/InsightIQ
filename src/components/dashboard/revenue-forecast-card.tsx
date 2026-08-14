"use client";

import React, { useState, useEffect } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";
import { TrendingUp, Sparkles, Loader2 } from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CustomChartTooltip } from "@/components/ui/charts/chart-tooltip";
import { generateForecastExplanation } from "@/actions/ai";

const FORECAST_DATA = [
  { month: "May", actual: 183200, forecast: null, upper: null, lower: null },
  { month: "Jun", actual: 196400, forecast: null, upper: null, lower: null },
  { month: "Jul", actual: 204800, forecast: null, upper: null, lower: null },
  { month: "Aug", actual: 214800, forecast: 214800, upper: 214800, lower: 214800 },
  { month: "Sep", actual: null, forecast: 228400, upper: 242000, lower: 215000 },
  { month: "Oct", actual: null, forecast: 244200, upper: 261000, lower: 228000 },
  { month: "Nov", actual: null, forecast: 258600, upper: 278000, lower: 240000 },
  { month: "Dec", actual: null, forecast: 271800, upper: 295000, lower: 249000 },
];

const SCENARIOS = [
  { label: "Bear Case", value: "$249K", color: "text-rose-500" },
  { label: "Base Case", value: "$272K", color: "text-primary" },
  { label: "Bull Case", value: "$295K", color: "text-emerald-500" },
];

export function RevenueForecastCard() {
  const [explanation, setExplanation] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadExplanation() {
      try {
        const text = await generateForecastExplanation();
        setExplanation(text);
      } catch (err) {
        console.error(err);
        setExplanation("EMEA enterprise pipeline momentum supports bull case. Monitor SMB churn for downside risk.");
      } finally {
        setLoading(false);
      }
    }
    loadExplanation();
  }, []);

  return (
    <Card
      role="region"
      aria-labelledby="revenue-forecast-title"
      className="border-border/60 overflow-hidden h-full card-linear-glow hover:border-border/90 transition-colors duration-200 min-h-0"
    >
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between gap-3">
          <div>
            <CardTitle id="revenue-forecast-title" className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-primary" aria-hidden="true" />
              Revenue Forecast
            </CardTitle>
            <CardDescription className="text-xs sm:text-sm">
              AI-predicted Q4 trajectory with 95% confidence bands
            </CardDescription>
          </div>
          <Badge variant="secondary" className="text-[10px] shrink-0">
            91% Confidence
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div
          role="img"
          aria-label="Area chart showing actual revenue from May to August and AI forecast from September to December with upper and lower confidence bands"
          className="h-[180px] sm:h-[200px] md:h-[220px]"
        >
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={FORECAST_DATA} margin={{ top: 8, right: 8, left: -28, bottom: 0 }}>
              <defs>
                <linearGradient id="gradActual" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#7C3AED" stopOpacity={0.35} />
                  <stop offset="95%" stopColor="#7C3AED" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gradForecast" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#06B6D4" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#06B6D4" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gradBand" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#06B6D4" stopOpacity={0.08} />
                  <stop offset="95%" stopColor="#06B6D4" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border) / 0.5)" />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12, fontWeight: 400 }} dy={6} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12, fontWeight: 400 }} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
              <Tooltip
                content={<CustomChartTooltip valueFormatter={(v) => `$${Number(v).toLocaleString()}`} />}
              />
              <Area type="monotone" dataKey="upper" name="Upper Bound" stroke="none" fill="url(#gradBand)" fillOpacity={1} strokeWidth={0} connectNulls />
              <Area type="monotone" dataKey="actual" name="Actual" stroke="#7C3AED" strokeWidth={2.5} fill="url(#gradActual)" connectNulls activeDot={{ r: 4, fill: "#fff", stroke: "#7C3AED", strokeWidth: 2 }} />
              <Area type="monotone" dataKey="forecast" name="AI Forecast" stroke="#06B6D4" strokeWidth={2} strokeDasharray="5 3" fill="url(#gradForecast)" connectNulls activeDot={{ r: 4, fill: "#fff", stroke: "#06B6D4", strokeWidth: 2 }} />
              <ReferenceLine x="Aug" stroke="hsl(var(--border))" strokeDasharray="4 3" label={{ value: "Now", fill: "hsl(var(--muted-foreground))", fontSize: 9, position: "top" }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-[10px] sm:text-xs text-muted-foreground" aria-label="Forecast chart legend">
          <span className="flex items-center gap-1.5"><span className="h-2 w-4 rounded-full bg-primary inline-block" aria-hidden="true" />Actual</span>
          <span className="flex items-center gap-1.5"><span className="h-2 w-4 rounded-full bg-accent inline-block opacity-70" aria-hidden="true" />AI Forecast</span>
          <span className="flex items-center gap-1.5"><span className="h-2 w-4 rounded-full bg-accent inline-block opacity-20" aria-hidden="true" />Confidence Band</span>
        </div>

        <div className="rounded-xl border border-border/50 bg-muted/30 divide-y divide-border/40 overflow-hidden" role="table" aria-label="Forecast scenarios">
          {SCENARIOS.map(({ label, value, color }) => (
            <div key={label} role="row" className="flex items-center justify-between px-3 py-2 sm:px-4 sm:py-2.5 hover:bg-muted/40 transition-colors">
              <span role="cell" className="text-[11px] sm:text-xs text-muted-foreground">{label}</span>
              <span role="cell" className={`text-xs sm:text-sm font-bold font-tabular ${color}`}>{value}</span>
            </div>
          ))}
        </div>

        <div
          className="flex items-start gap-2 rounded-xl bg-accent/8 border border-accent/20 px-3 py-2.5 sm:px-4 sm:py-3 min-h-[56px] justify-center flex-col"
          aria-live="polite"
          aria-busy={loading}
        >
          {loading ? (
            <div className="flex items-center gap-2 py-1 text-xs sm:text-sm text-muted-foreground" role="status">
              <Loader2 className="h-3.5 w-3.5 animate-spin text-accent" aria-hidden="true" />
              <span>Analyzing forecast attributions...</span>
            </div>
          ) : (
            <div className="flex items-start gap-2">
              <TrendingUp className="h-3.5 w-3.5 text-accent shrink-0 mt-0.5" aria-hidden="true" />
              <p className="text-[11px] sm:text-xs text-muted-foreground leading-relaxed">
                <span className="text-foreground font-semibold">AI Diagnostic:</span> {explanation}
              </p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
