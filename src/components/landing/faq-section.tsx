"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { SlideUp } from "@/components/shared/motion-wrapper";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "How does InsightIQ predict future business trends?",
      answer:
        "InsightIQ uses ensemble time-series machine learning models combined with domain-adapted LLMs. It ingests your historic telemetry (revenue, churn, ad spend, cohort conversions) and detects seasonal patterns, decay curves, and multi-variate correlations to generate forecasts accompanied by dynamic confidence intervals.",
    },
    {
      question: "What data sources and databases are currently supported?",
      answer:
        "InsightIQ supports direct zero-config connectors for PostgreSQL, Supabase, Snowflake, Stripe, BigQuery, CSV/Excel uploads, and generic REST webhooks. Ingestion is real-time and requires no manual schema remapping.",
    },
    {
      question: "Is our proprietary enterprise data kept secure and private?",
      answer:
        "Yes, absolutely. InsightIQ adheres to strict enterprise privacy standards. Your data is encrypted in transit and at rest with isolated multi-tenant architecture. We have a zero-retention policy with third-party foundation models—your proprietary telemetry is never used to train public LLMs.",
    },
    {
      question: "How is InsightIQ different from traditional BI tools like Tableau or PowerBI?",
      answer:
        "Traditional BI tools are descriptive—they merely show static charts of past events, requiring human analysts to slice data and guess the causes. InsightIQ is prescriptive and predictive: it automatically explains the 'why' behind metric variance in plain English and recommends prioritized tactical decisions with simulated ROI outcomes.",
    },
    {
      question: "How quickly can our team get started with InsightIQ?",
      answer:
        "You can connect your first database or upload sample CSVs in less than 2 minutes. Our autonomous intelligence engine immediately runs initial baseline inferences and delivers your first AI executive summary within seconds.",
    },
  ];

  return (
    <section id="faq" className="relative w-full py-20 md:py-28">
      <div className="container max-w-4xl px-4 sm:px-8 mx-auto space-y-12 text-center">
        {/* Section Header */}
        <div className="space-y-4 max-w-2xl mx-auto">
          <Badge variant="outline" className="text-xs">
            Frequently Asked Questions
          </Badge>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight font-sans text-foreground">
            Clear Answers for Ambitious Teams
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            Everything you need to know about InsightIQ&apos;s predictive intelligence, security, and integration architecture.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <SlideUp delay={0.2}>
          <div className="space-y-3.5 text-left">
            {faqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-border/70 bg-card/60 overflow-hidden transition-all duration-200 hover:border-primary/40 card-linear-glow"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between p-5 text-left text-sm sm:text-base font-semibold text-foreground hover:text-primary transition-colors gap-4"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={cn(
                        "h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200",
                        isOpen && "rotate-180 text-primary"
                      )}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 pt-3 text-xs sm:text-sm text-muted-foreground leading-relaxed border-t border-border/30 animate-fade-in">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </SlideUp>
      </div>
    </section>
  );
}
