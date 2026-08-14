import Link from "next/link";
import { BrandLogo } from "@/components/shared/brand-logo";
import { siteConfig } from "@/config/site";
import { Badge } from "@/components/ui/badge";
import { Github, ExternalLink } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="border-t border-border/40 bg-card/40 backdrop-blur-xl">
      <div className="section-container py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 md:gap-10">
          <div className="md:col-span-2 space-y-3.5">
            <BrandLogo showTagline />
            <p className="text-xs sm:text-sm text-muted-foreground max-w-sm leading-relaxed">
              {siteConfig.description}
            </p>
            <div className="flex items-center gap-2 pt-1">
              <Badge variant="success" dot dotPulse className="text-[10px] h-5">
                AI Engines Operational
              </Badge>
              <Badge variant="subtle" className="text-[10px] h-5">
                Latency: 24ms
              </Badge>
            </div>
          </div>

          <div className="space-y-3 text-xs sm:text-sm">
            <p className="font-semibold text-foreground tracking-wider uppercase text-[11px] sm:text-xs">
              Product
            </p>
            <ul className="space-y-2 text-muted-foreground">
              <li>
                <Link href="#features" className="hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-1 focus-visible:ring-offset-background rounded-sm">
                  Autonomous Engine
                </Link>
              </li>
              <li>
                <Link href="#dashboard-preview" className="hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-1 focus-visible:ring-offset-background rounded-sm">
                  Telemetry & Forecasts
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-foreground transition-colors flex items-center gap-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-1 focus-visible:ring-offset-background rounded-sm" aria-label="Open Interactive Cockpit dashboard">
                  <span>Interactive Cockpit</span>
                  <ExternalLink className="h-3 w-3" />
                </Link>
              </li>
              <li>
                <Link href="#coming-soon" className="hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-1 focus-visible:ring-offset-background rounded-sm">
                  Next-Gen Roadmap
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3 text-xs sm:text-sm">
            <p className="font-semibold text-foreground tracking-wider uppercase text-[11px] sm:text-xs">
              Architecture
            </p>
            <ul className="space-y-2 text-muted-foreground">
              <li>
                <span className="text-muted-foreground">Next.js 15 App Router</span>
              </li>
              <li>
                <span className="text-muted-foreground">React 19 Server Components</span>
              </li>
              <li>
                <span className="text-muted-foreground">Supabase SSR Prepared</span>
              </li>
              <li>
                <span className="text-muted-foreground">TypeScript Strict Mode</span>
              </li>
              <li>
                <Link href="/api/health" className="hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-1 focus-visible:ring-offset-background rounded-sm" aria-label="Check System Health API status">
                  System Health API
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3 text-xs sm:text-sm">
            <p className="font-semibold text-foreground tracking-wider uppercase text-[11px] sm:text-xs">
              Hackathon MVP
            </p>
            <ul className="space-y-2 text-muted-foreground">
              <li>
                <Link href="/login" className="hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-1 focus-visible:ring-offset-background rounded-sm" aria-label="Sign in to your account">
                  Sign In
                </Link>
              </li>
              <li>
                <Link href="/register" className="hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-1 focus-visible:ring-offset-background rounded-sm" aria-label="Register a new account">
                  Register Account
                </Link>
              </li>
              <li>
                <a
                  href={siteConfig.links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-foreground transition-colors flex items-center gap-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-1 focus-visible:ring-offset-background rounded-sm"
                  aria-label="View InsightIQ source code on GitHub"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>GitHub Repository</span>
                </a>
              </li>
              <li>
                <span className="text-muted-foreground">University AI Lab MVP</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 md:mt-12 pt-5 md:pt-6 border-t border-border/30 flex flex-col sm:flex-row items-center justify-between text-[11px] sm:text-xs text-muted-foreground gap-3 sm:gap-4">
          <p suppressHydrationWarning>© {new Date().getFullYear()} InsightIQ AI Platform. All rights reserved.</p>
          <div className="flex items-center gap-3 sm:gap-4">
            <span className="text-primary font-medium">Built for Speed & High Accuracy</span>
            <span className="text-muted-foreground/60">•</span>
            <span>Vercel Deployed</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
