"use client";

import React from "react";
import { TrendingUp, TrendingDown, Sparkles, Package } from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const PRODUCTS = [
  {
    rank: 1,
    name: "InsightIQ Pro",
    category: "Enterprise",
    revenue: 98400,
    units: 82,
    growth: 28.4,
    margin: "68%",
    aiTag: "Top Performer",
  },
  {
    rank: 2,
    name: "Analytics Suite",
    category: "Mid-Market",
    revenue: 64200,
    units: 214,
    growth: 14.2,
    margin: "54%",
    aiTag: null,
  },
  {
    rank: 3,
    name: "Forecast Engine",
    category: "Add-On",
    revenue: 28600,
    units: 143,
    growth: 22.8,
    margin: "71%",
    aiTag: "Rising Fast",
  },
  {
    rank: 4,
    name: "Data Connector Pack",
    category: "Add-On",
    revenue: 14800,
    units: 296,
    growth: -3.2,
    margin: "62%",
    aiTag: null,
  },
  {
    rank: 5,
    name: "Starter Plan",
    category: "SMB",
    revenue: 8800,
    units: 440,
    growth: -8.6,
    margin: "41%",
    aiTag: "At Risk",
  },
];

export function TopProductsTable() {
  return (
    <Card
      role="region"
      aria-labelledby="top-products-title"
      className="border-border/60 overflow-hidden card-linear-glow hover:border-border/90 transition-colors duration-200 min-h-0"
    >
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between gap-3">
          <div>
            <CardTitle id="top-products-title" className="text-lg sm:text-xl font-semibold text-foreground tracking-tight leading-tight">Top Products</CardTitle>
            <CardDescription className="text-xs sm:text-[13px] text-muted-foreground mt-0.5">
              Ranked by monthly revenue with AI performance tags
            </CardDescription>
          </div>
          <Badge variant="primary" className="text-xs gap-1 shrink-0" aria-label="AI ranked products">
            <Sparkles className="h-3 w-3" aria-hidden="true" />
            AI Ranked
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div className="-mx-4 px-4 sm:mx-0 sm:px-0">
          <div className="overflow-x-auto">
            <table className="w-full text-xs sm:text-sm min-w-[520px]">
              <caption className="sr-only">Top products ranked by monthly revenue, showing rank, product name, category, revenue, units sold, profit margin, and growth percentage</caption>
              <thead>
                <tr className="border-b border-border/50 bg-muted/30">
                  <th scope="col" className="py-3 pl-4 text-left font-semibold text-[11px] sm:text-[13px] uppercase tracking-[0.04em] text-muted-foreground w-8">#</th>
                  <th scope="col" className="py-3 px-3 text-left font-semibold text-[11px] sm:text-[13px] uppercase tracking-[0.04em] text-muted-foreground">Product</th>
                  <th scope="col" className="py-3 px-3 text-right font-semibold text-[11px] sm:text-[13px] uppercase tracking-[0.04em] text-muted-foreground">Revenue</th>
                  <th scope="col" className="py-3 px-3 text-right font-semibold text-[11px] sm:text-[13px] uppercase tracking-[0.04em] text-muted-foreground hidden sm:table-cell">Units</th>
                  <th scope="col" className="py-3 px-3 text-right font-semibold text-[11px] sm:text-[13px] uppercase tracking-[0.04em] text-muted-foreground hidden md:table-cell">Margin</th>
                  <th scope="col" className="py-3 pr-4 text-right font-semibold text-[11px] sm:text-[13px] uppercase tracking-[0.04em] text-muted-foreground">Growth</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/40">
                {PRODUCTS.length === 0 ? (
                  <tr>
                    <td colSpan={6}>
                      <div className="flex flex-col items-center justify-center py-10 px-4 gap-3 text-center">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-muted/50 text-muted-foreground" aria-hidden="true">
                          <Package className="h-6 w-6" />
                        </div>
                        <h3 className="text-sm sm:text-base font-semibold text-foreground">No products found</h3>
                        <p className="text-xs sm:text-sm text-muted-foreground max-w-xs">
                          Product performance data will appear once your first transaction is processed.
                        </p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  PRODUCTS.map((product) => (
                    <tr
                      key={product.rank}
                      className="hover:bg-muted/30 transition-colors group"
                    >
                      <td scope="row" className="py-3.5 pl-4">
                        <span
                          className={cn(
                            "flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold",
                            product.rank === 1
                              ? "bg-primary/20 text-primary"
                              : product.rank === 2
                              ? "bg-secondary/20 text-secondary"
                              : product.rank === 3
                              ? "bg-accent/20 text-accent"
                              : "bg-muted text-muted-foreground"
                          )}
                          aria-label={`Rank ${product.rank}`}
                        >
                          {product.rank}
                        </span>
                      </td>
                      <td className="py-3.5 px-3">
                        <div className="flex flex-col gap-0.5">
                          <span className="font-semibold text-foreground group-hover:text-primary transition-colors text-xs sm:text-sm">
                            {product.name}
                          </span>
                          <div className="flex items-center gap-1.5">
                            <span className="text-[10px] sm:text-[11px] text-muted-foreground">
                              {product.category}
                            </span>
                            {product.aiTag && (
                              <Badge
                                variant={
                                  product.aiTag === "At Risk"
                                    ? "destructive"
                                    : product.aiTag === "Rising Fast"
                                    ? "accent"
                                    : "primary"
                                }
                                className="text-[9px] sm:text-[10px] h-3.5 px-1"
                                aria-label={`AI tag: ${product.aiTag}`}
                              >
                                {product.aiTag}
                              </Badge>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="py-3.5 px-3 text-right font-semibold text-foreground font-tabular text-xs sm:text-sm">
                        ${product.revenue.toLocaleString()}
                      </td>
                      <td className="py-3.5 px-3 text-right text-muted-foreground hidden sm:table-cell font-tabular text-xs sm:text-sm">
                        {product.units}
                      </td>
                      <td className="py-3.5 px-3 text-right text-muted-foreground hidden md:table-cell font-tabular text-xs sm:text-sm">
                        {product.margin}
                      </td>
                      <td className="py-3.5 pr-4 text-right text-xs sm:text-sm">
                        <span
                          className={cn(
                            "inline-flex items-center gap-0.5 font-semibold font-tabular px-1.5 py-0.5 rounded-md",
                            product.growth >= 0
                              ? "bg-emerald-500/10 text-emerald-500"
                              : "bg-rose-500/10 text-rose-500"
                          )}
                          aria-label={`Growth: ${product.growth} percent`}
                        >
                          {product.growth >= 0 ? (
                            <TrendingUp className="h-3 w-3" aria-hidden="true" />
                          ) : (
                            <TrendingDown className="h-3 w-3" aria-hidden="true" />
                          )}
                          {product.growth > 0 ? "+" : ""}
                          {product.growth}%
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
