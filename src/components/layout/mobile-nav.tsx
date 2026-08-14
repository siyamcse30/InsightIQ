"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { dashboardNav } from "@/config/nav";
import { cn } from "@/lib/utils";

const workspaces = [
  { name: "University AI Lab", plan: "Research Team" },
  { name: "InsightIQ Sandbox", plan: "Development" },
];

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const drawerRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  const close = useCallback(() => setOpen(false), []);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) {
        close();
      }
    },
    [open, close]
  );

  // Trap focus within the drawer while it is open.
  const handleDrawerKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key !== "Tab") return;
    const node = drawerRef.current;
    if (!node) return;
    const focusables = node.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
    );
    if (focusables.length === 0) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }, []);

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  // Focus the drawer on open; restore focus to the trigger on close.
  useEffect(() => {
    if (open) {
      lastFocusedRef.current =
        (document.activeElement as HTMLElement | null) ?? null;
      drawerRef.current?.focus();
    } else if (lastFocusedRef.current?.isConnected) {
      lastFocusedRef.current.focus();
    }
  }, [open]);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <>
      <Button
        ref={triggerRef}
        variant="ghost"
        size="icon"
        className="lg:hidden h-10 w-10 rounded-xl text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-all touch-target"
        onClick={() => setOpen(true)}
        aria-label="Open navigation menu"
        aria-expanded={open}
        aria-controls="mobile-nav-drawer"
      >
        <Menu className="h-5 w-5" aria-hidden="true" />
      </Button>

      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden animate-fade-in"
          onClick={() => setOpen(false)}
          aria-hidden="true"
        />
      )}

      <aside
        ref={drawerRef}
        id="mobile-nav-drawer"
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-[288px] max-w-[85vw] bg-card border-r border-border/70 flex flex-col shadow-2xl shadow-black/25 transition-transform duration-300 ease-out lg:hidden",
          open ? "translate-x-0" : "-translate-x-full"
        )}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        aria-hidden={!open}
        tabIndex={-1}
        inert={!open}
        onKeyDown={handleDrawerKeyDown}
      >
        <div className="flex h-[60px] items-center justify-between border-b border-border/60 px-4 shrink-0">
          <div className="flex items-center gap-2.5">
            <div
              className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-secondary text-primary-foreground font-logo font-bold tracking-[-0.03em] text-xs shadow-sm"
              aria-hidden="true"
            >
              IQ
            </div>
            <div>
              <p className="font-logo font-bold tracking-[-0.03em] text-sm text-foreground leading-none">
                InsightIQ
              </p>
              <p className="text-[10px] text-muted-foreground mt-0.5">
                AI Intelligence Platform
              </p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="h-9 w-9 rounded-xl text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-all touch-target"
            onClick={() => setOpen(false)}
            aria-label="Close navigation menu"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </Button>
        </div>

        <div className="px-4 py-3 border-b border-border/40">
          <p className="text-[10px] uppercase tracking-wider font-semibold text-muted-foreground mb-2">
            Workspace
          </p>
          <div className="space-y-1" role="radiogroup" aria-label="Select workspace">
            {workspaces.map((ws) => (
              <button
                key={ws.name}
                className="flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2.5 text-left hover:bg-muted/70 transition-colors min-h-[44px] touch-target focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1"
                role="radio"
                aria-checked={ws.name === workspaces[0].name}
                type="button"
              >
                <div
                  className="flex h-7 w-7 items-center justify-center rounded-md bg-primary/10 text-primary text-[11px] font-bold shrink-0"
                  aria-hidden="true"
                >
                  {ws.name.slice(0, 2).toUpperCase()}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-foreground truncate">
                    {ws.name}
                  </p>
                  <p className="text-[11px] text-muted-foreground">
                    {ws.plan}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>

        <nav
          className="flex-1 overflow-y-auto px-3 py-3 space-y-4 no-scrollbar"
          aria-label="Mobile dashboard navigation"
          role="navigation"
        >
          {dashboardNav.map((section, sectionIdx) => (
            <div
              key={sectionIdx}
              className="space-y-1"
              role="group"
              aria-label={section.title}
            >
              <p className="px-2.5 mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground/70">
                {section.title}
              </p>
              {section.items.map((item) => {
                const Icon = item.icon;
                const isActive =
                  item.href === "/dashboard"
                    ? pathname === "/dashboard"
                    : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noreferrer" : undefined}
                    onClick={() => setOpen(false)}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "flex items-center justify-between rounded-xl px-3 py-3 text-sm font-medium transition-colors min-h-[46px] touch-target",
                      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1",
                      isActive
                        ? "bg-primary text-primary-foreground shadow-md shadow-primary/25"
                        : "text-muted-foreground hover:bg-muted/70 hover:text-foreground"
                    )}
                  >
                    <div className="flex items-center gap-3">
                      {Icon && (
                        <Icon
                          className={cn(
                            "h-5 w-5 shrink-0",
                            isActive
                              ? "text-primary-foreground"
                              : "text-muted-foreground group-hover:text-foreground"
                          )}
                          aria-hidden="true"
                        />
                      )}
                      <span>{item.title}</span>
                    </div>
                    {item.badge && (
                      <Badge
                        variant={isActive ? "subtle" : (item.badgeVariant ?? "accent")}
                        className={cn(
                          "text-[10px] px-2 py-0 h-5 font-bold",
                          isActive && "bg-white/25 text-white border-transparent"
                        )}
                        aria-label={`${item.badge} badge`}
                      >
                        {item.badge}
                      </Badge>
                    )}
                  </Link>
                );
              })}
            </div>
          ))}
        </nav>

        <div
          className="p-3 border-t border-border/60 shrink-0"
          role="status"
          aria-label="AI engine status"
        >
          <div className="rounded-xl bg-gradient-to-r from-primary/8 via-secondary/5 to-accent/8 border border-border/50 px-3 py-2.5 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-[11px] font-semibold text-foreground">
                <Zap className="h-3 w-3 text-primary" aria-hidden="true" />
                Inference Engine
              </span>
              <Badge
                variant="success"
                dot
                dotPulse
                className="text-[9px] h-4 px-1.5"
              >
                Live
              </Badge>
            </div>
            <p className="text-[10px] text-muted-foreground">
              24ms latency · 99.4% precision
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}
