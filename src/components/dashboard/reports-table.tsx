"use client";

import React, { useState } from "react";
import { FileText, Download, Eye, Sparkles, Search } from "lucide-react";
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

const REPORTS = [
  {
    id: "R-2408-001",
    name: "August Executive Intelligence Brief",
    type: "Executive Summary",
    generatedBy: "AI",
    status: "Ready",
    date: "Aug 14, 2026",
    size: "2.4 MB",
    pages: 12,
  },
  {
    id: "R-2408-002",
    name: "Q3 Revenue Attribution Analysis",
    type: "Revenue",
    generatedBy: "AI",
    status: "Ready",
    date: "Aug 12, 2026",
    size: "4.1 MB",
    pages: 28,
  },
  {
    id: "R-2408-003",
    name: "SMB Churn Risk Assessment",
    type: "Churn Analysis",
    generatedBy: "AI",
    status: "Ready",
    date: "Aug 10, 2026",
    size: "1.8 MB",
    pages: 9,
  },
  {
    id: "R-2408-004",
    name: "Product Performance Scorecard",
    type: "Product",
    generatedBy: "Manual",
    status: "Ready",
    date: "Aug 8, 2026",
    size: "3.2 MB",
    pages: 18,
  },
  {
    id: "R-2407-005",
    name: "July Forecast Accuracy Review",
    type: "Forecast",
    generatedBy: "AI",
    status: "Archived",
    date: "Jul 31, 2026",
    size: "2.0 MB",
    pages: 14,
  },
  {
    id: "R-2408-006",
    name: "Enterprise Cohort Deep Dive",
    type: "Cohort",
    generatedBy: "AI",
    status: "Processing",
    date: "Aug 14, 2026",
    size: "—",
    pages: null,
  },
];

const TYPE_COLORS: Record<string, string> = {
  "Executive Summary": "primary",
  Revenue: "success",
  "Churn Analysis": "outline",
  Product: "secondary",
  Forecast: "accent",
  Cohort: "subtle",
};

export function ReportsTable() {
  const [search, setSearch] = useState("");

  const filtered = REPORTS.filter(
    (r) =>
      r.name.toLowerCase().includes(search.toLowerCase()) ||
      r.type.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Card
      role="region"
      aria-labelledby="reports-table-title"
      className="border-border/60 overflow-hidden card-linear-glow hover:border-border/90 transition-colors duration-200 min-h-0"
    >
      <CardHeader className="pb-2">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <CardTitle
              id="reports-table-title"
              className="text-lg sm:text-xl font-semibold flex items-center gap-2"
            >
              <FileText className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
              Reports Library
            </CardTitle>
            <CardDescription className="text-xs sm:text-sm text-muted-foreground mt-0.5">
              AI-generated and manual reports with download access
            </CardDescription>
          </div>
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
            <label htmlFor="reports-search" className="sr-only">Search reports</label>
            <input
              id="reports-search"
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search reports…"
              className="h-9 w-full sm:w-52 rounded-lg border border-input bg-muted/40 pl-8 pr-3 text-xs sm:text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div className="-mx-4 px-4 sm:mx-0 sm:px-0">
          <div className="overflow-x-auto">
            <table className="w-full text-xs sm:text-sm min-w-[640px]" role="table">
              <caption className="sr-only">
                Reports library table showing report name, type, source, status, date, and available actions
              </caption>
              <thead>
                <tr className="border-b border-border/50 bg-muted/30" role="row">
                  <th scope="col" className="py-3 pl-4 text-left font-semibold text-[11px] sm:text-[13px] uppercase tracking-[0.04em] text-muted-foreground">Report</th>
                  <th scope="col" className="py-3 px-3 text-left font-semibold text-[11px] sm:text-[13px] uppercase tracking-[0.04em] text-muted-foreground hidden md:table-cell">Type</th>
                  <th scope="col" className="py-3 px-3 text-left font-semibold text-[11px] sm:text-[13px] uppercase tracking-[0.04em] text-muted-foreground hidden sm:table-cell">Source</th>
                  <th scope="col" className="py-3 px-3 text-left font-semibold text-[11px] sm:text-[13px] uppercase tracking-[0.04em] text-muted-foreground">Status</th>
                  <th scope="col" className="py-3 px-3 text-right font-semibold text-[11px] sm:text-[13px] uppercase tracking-[0.04em] text-muted-foreground hidden lg:table-cell">Date</th>
                  <th scope="col" className="py-3 pr-4 text-right font-semibold text-[11px] sm:text-[13px] uppercase tracking-[0.04em] text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/40">
                {filtered.map((report) => (
                  <tr key={report.id} role="row" className="hover:bg-muted/30 transition-colors group">
                    <td scope="row" className="py-3.5 pl-4">
                      <div className="flex flex-col gap-0.5 min-w-0">
                        <span className="font-medium text-foreground truncate max-w-[200px] group-hover:text-primary transition-colors text-xs sm:text-sm">
                          {report.name}
                        </span>
                        <span className="text-[10px] sm:text-[11px] text-muted-foreground font-mono font-tabular">
                          {report.id} · {report.pages ? `${report.pages} pages` : "Processing…"}
                        </span>
                      </div>
                    </td>
                    <td role="cell" className="py-3.5 px-3 hidden md:table-cell">
                      <Badge
                        variant={(TYPE_COLORS[report.type] as "primary" | "secondary" | "accent" | "success" | "subtle" | "outline") ?? "subtle"}
                        aria-label={`Report type: ${report.type}`}
                        className="text-[10px] h-4"
                      >
                        {report.type}
                      </Badge>
                    </td>
                    <td role="cell" className="py-3.5 px-3 hidden sm:table-cell">
                      <span
                        className={cn(
                          "inline-flex items-center gap-1 text-[10px] sm:text-[11px] font-semibold",
                          report.generatedBy === "AI" ? "text-primary" : "text-muted-foreground"
                        )}
                      >
                        {report.generatedBy === "AI" && <Sparkles className="h-3 w-3" aria-hidden="true" />}
                        {report.generatedBy}
                      </span>
                    </td>
                    <td role="cell" className="py-3.5 px-3">
                      <Badge
                        variant={
                          report.status === "Ready"
                            ? "success"
                            : report.status === "Processing"
                            ? "accent"
                            : "subtle"
                        }
                        dot={report.status === "Processing"}
                        dotPulse={report.status === "Processing"}
                        aria-label={`Report status: ${report.status}${report.status === "Processing" ? ", currently processing" : ""}`}
                        className="text-[10px] h-4"
                      >
                        {report.status}
                      </Badge>
                    </td>
                    <td role="cell" className="py-3.5 px-3 text-right text-muted-foreground hidden lg:table-cell font-tabular text-xs sm:text-sm">
                      {report.date}
                    </td>
                    <td role="cell" className="py-3 pr-4 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          disabled={report.status === "Processing"}
                          aria-label={`View ${report.name}`}
                          className="h-7 w-7 text-muted-foreground hover:text-foreground touch-target"
                        >
                          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          disabled={report.status === "Processing"}
                          aria-label={`Download ${report.name}`}
                          className="h-7 w-7 text-muted-foreground hover:text-foreground touch-target"
                        >
                          <Download className="h-3.5 w-3.5" aria-hidden="true" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filtered.length === 0 && (
              <div role="status" aria-live="polite" className="py-10 sm:py-12 flex flex-col items-center justify-center text-center gap-3 px-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-muted/50">
                  <Search className="h-7 w-7 text-muted-foreground" aria-hidden="true" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-sm sm:text-base font-semibold text-foreground">No matching reports</h3>
                  <p className="text-xs sm:text-sm text-muted-foreground max-w-xs">
                    No reports match &ldquo;<span className="font-medium">{search}</span>&rdquo;. Try adjusting your search terms.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
