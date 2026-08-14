"use client";

import React, { useState } from "react";
import {
  Sparkles,
  Bot,
  MessageSquare,
  Mic,
  Cpu,
  Mail,
  CheckCircle2,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { showToast } from "@/lib/toast";
import { SlideUp, StaggerContainer, StaggerItem } from "@/components/shared/motion-wrapper";

export function ComingSoonSection() {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const upcomingFeatures = [
    {
      icon: Bot,
      title: "Multi-Agent Autonomous Swarms",
      description:
        "Specialized AI agents that negotiate cross-functional business decisions (pricing vs marketing vs retention) autonomously.",
      quarter: "Q4 2026",
      status: "In Development",
    },
    {
      icon: MessageSquare,
      title: "Slack & Teams Decision Bot",
      description:
        "Receive proactive variance alerts and trigger simulations directly inside your team's Slack channels with slash commands.",
      quarter: "Q4 2026",
      status: "Private Alpha",
    },
    {
      icon: Mic,
      title: "Voice Executive Briefings",
      description:
        "On-demand spoken intelligence podcasts summarizing daily KPIs, anomalies, and tactical action items on your morning commute.",
      quarter: "Q1 2027",
      status: "Research Phase",
    },
    {
      icon: Cpu,
      title: "Proprietary Data Fine-Tuning",
      description:
        "Fine-tune open-weight intelligence models on your company's historic ERP, Salesforce, and financial records.",
      quarter: "Q1 2027",
      status: "Architecture Ready",
    },
  ];

  const handleWaitlistSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      showToast.error("Invalid Email", "Please provide a valid work or university email address.");
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      showToast.success("You're on the priority list!", "We've reserved early access for your team.");
    }, 700);
  };

  return (
    <section id="coming-soon" className="relative w-full section-padding bg-card/30 border-y border-border/50">
      <div className="section-container mx-auto space-y-12 md:space-y-16">
        <div className="section-header stagger-children">
          <Badge variant="secondary" className="text-xs">
            Hackathon MVP Roadmap
          </Badge>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight font-sans text-foreground">
            What We&apos;re Building Next
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            InsightIQ is evolving rapidly. Explore our upcoming innovation milestones and request priority beta access.
          </p>
        </div>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
          {upcomingFeatures.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <StaggerItem key={idx}>
                <div className="h-full p-6 sm:p-8 rounded-2xl border border-border/70 bg-card/70 backdrop-blur-xl hover:bg-card/90 hover:border-primary/40 hover:-translate-y-0.5 transition-all duration-300 space-y-4 card-linear-glow text-left">
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Badge variant="outline" className="text-[10px]">
                        {feat.quarter}
                      </Badge>
                      <Badge variant="accent" className="text-[10px]">
                        {feat.status}
                      </Badge>
                    </div>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold tracking-tight text-foreground">
                    {feat.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {feat.description}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        <SlideUp delay={0.2}>
          <div className="max-w-xl mx-auto rounded-3xl border border-primary/30 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/5 p-6 sm:p-8 text-center space-y-4 sm:space-y-5 shadow-xl backdrop-blur-xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/20 text-primary text-[11px] sm:text-xs font-semibold">
              <Sparkles className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
              <span>Join 450+ Teams on the Early Access Waitlist</span>
            </div>

            <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
              Be the First to Deploy Autonomous Decision Models
            </h3>

            <p className="text-xs sm:text-sm text-muted-foreground max-w-md mx-auto leading-relaxed">
              Get invited to private beta releases and exclusive university AI hackathon innovation briefs.
            </p>

            {isSubmitted ? (
              <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold flex items-center justify-center gap-2">
                <CheckCircle2 className="h-4 w-4" />
                <span>Thank you! We&apos;ve reserved your priority access spot.</span>
              </div>
            ) : (
              <form onSubmit={handleWaitlistSubmit} className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto">
                <div className="relative flex-1">
                  <Mail className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full h-9 rounded-lg border border-input bg-background/50 pl-9 pr-3 text-xs text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-primary/40 focus:outline-none"
                  />
                </div>
                <Button type="submit" variant="gradient" size="sm" isLoading={isSubmitting} className="shrink-0 h-9 text-xs">
                  Request Access
                </Button>
              </form>
            )}
          </div>
        </SlideUp>
      </div>
    </section>
  );
}
