"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Sparkles } from "lucide-react";
import { marketingNav } from "@/config/nav";
import { BrandLogo } from "@/components/shared/brand-logo";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function MarketingNav() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/40 bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60">
      <div className="section-container flex h-16 items-center justify-between">
        <div className="flex items-center gap-6 sm:gap-8">
          <BrandLogo showTagline />
          <nav className="hidden md:flex items-center gap-5 sm:gap-6 text-xs sm:text-sm font-medium">
            {marketingNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noreferrer" : undefined}
                aria-label={item.title}
                className={cn(
                  "flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-foreground hover:bg-muted/40 px-2 py-1.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-1 focus-visible:ring-offset-background",
                  pathname === item.href && "text-foreground font-semibold bg-muted/50"
                )}
              >
                {item.title}
                {item.badge && (
                  <Badge variant="primary" className="text-[10px] px-1.5 py-0 h-4">
                    {item.badge}
                  </Badge>
                )}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <ThemeToggle />
          <div className="hidden sm:flex items-center gap-2">
            <Button variant="ghost" size="sm" asChild className="h-9 text-xs">
              <Link href="/login" aria-label="Sign in to your InsightIQ account">Sign in</Link>
            </Button>
            <Button size="sm" variant="gradient" asChild className="gap-1.5 h-9 text-xs">
              <Link href="/register" aria-label="Get started with InsightIQ by creating an account">
                <span>Get Started</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
          </div>
          <div className="sm:hidden">
            <Button size="sm" variant="default" asChild className="h-9" aria-label="Open InsightIQ dashboard preview">
              <Link href="/dashboard">
                <Sparkles className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
