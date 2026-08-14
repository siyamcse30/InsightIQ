"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronsUpDown,
  Sparkles,
  PanelLeftClose,
  PanelLeftOpen,
  Plus,
  Zap,
} from "lucide-react";
import { dashboardNav } from "@/config/nav";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

const workspaces = [
  { name: "University AI Lab", plan: "Research Team", initials: "UA" },
  { name: "InsightIQ Sandbox", plan: "Development", initials: "IS" },
  { name: "Demo Workspace", plan: "Free Tier", initials: "DW" },
];

export function DashboardSidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [activeWorkspace, setActiveWorkspace] = useState(workspaces[0]);

  const handleSidebarKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "[" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setCollapsed((c) => !c);
      }
    },
    []
  );

  useEffect(() => {
    window.addEventListener("keydown", handleSidebarKeyDown);
    return () => window.removeEventListener("keydown", handleSidebarKeyDown);
  }, [handleSidebarKeyDown]);

  return (
    <TooltipProvider delayDuration={100}>
      <aside
        className={cn(
          "hidden lg:flex h-screen flex-col border-r border-border/60",
          "bg-card/80 backdrop-blur-xl sticky top-0 z-30",
          "transition-[width] duration-300 ease-in-out overflow-hidden will-change-[width]",
          collapsed ? "w-[68px]" : "w-[252px]"
        )}
        aria-label="Main navigation"
        role="navigation"
      >
        {/* ─── Workspace Switcher ─── */}
        <div className="flex h-[60px] shrink-0 items-center border-b border-border/50 px-3">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                className={cn(
                  "flex items-center gap-2.5 h-10 px-2.5 hover:bg-muted/60 rounded-xl w-full transition-all duration-200 touch-target",
                  collapsed && "justify-center px-0"
                )}
                aria-label={
                  collapsed
                    ? `Switch workspace. Current: ${activeWorkspace.name}`
                    : `Switch workspace. Current: ${activeWorkspace.name}, ${activeWorkspace.plan}`
                }
                aria-haspopup="menu"
                aria-expanded={undefined}
              >
                <div
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-secondary text-primary-foreground font-logo font-bold tracking-[-0.03em] text-xs shadow-sm shadow-primary/30 ring-1 ring-primary/20"
                  aria-hidden="true"
                >
                  IQ
                </div>
                {!collapsed && (
                  <>
                    <div className="flex-1 text-left min-w-0 transition-opacity duration-200">
                      <p
                        className="text-xs font-semibold text-foreground truncate leading-tight"
                        title={activeWorkspace.name}
                      >
                        {activeWorkspace.name}
                      </p>
                      <p className="text-[10px] text-muted-foreground leading-tight mt-0.5">
                        {activeWorkspace.plan}
                      </p>
                    </div>
                    <ChevronsUpDown
                      className="h-3.5 w-3.5 text-muted-foreground shrink-0 opacity-60"
                      aria-hidden="true"
                    />
                  </>
                )}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              className="w-56"
              align="start"
              sideOffset={6}
              role="menu"
              aria-label="Workspace selection"
            >
              <DropdownMenuLabel className="text-[10px] uppercase tracking-widest text-muted-foreground/70 font-semibold px-2 pb-1">
                Workspaces
              </DropdownMenuLabel>
              {workspaces.map((ws) => (
                <DropdownMenuItem
                  key={ws.name}
                  onClick={() => setActiveWorkspace(ws)}
                  className="flex items-center gap-2.5 cursor-pointer rounded-lg py-2"
                  role="menuitemradio"
                  aria-checked={activeWorkspace.name === ws.name}
                >
                  <div
                    className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary text-[10px] font-bold"
                    aria-hidden="true"
                  >
                    {ws.initials}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium truncate">{ws.name}</p>
                    <p className="text-[10px] text-muted-foreground">
                      {ws.plan}
                    </p>
                  </div>
                  {activeWorkspace.name === ws.name && (
                    <div
                      className="h-1.5 w-1.5 rounded-full bg-primary shrink-0"
                      aria-label="Active workspace"
                    />
                  )}
                </DropdownMenuItem>
              ))}
              <DropdownMenuSeparator />
              <DropdownMenuItem
                className="gap-2 cursor-pointer text-primary text-xs font-medium py-2"
                role="menuitem"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                <span>New Workspace</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* ─── Navigation ─── */}
        <nav
          className="flex-1 overflow-y-auto overflow-x-hidden px-2 py-4 space-y-5 no-scrollbar"
          aria-label="Dashboard navigation"
          role="navigation"
        >
          {dashboardNav.map((section, sectionIdx) => (
            <div
              key={sectionIdx}
              className="space-y-0.5"
              role="group"
              aria-label={section.title}
            >
              {!collapsed && (
                <p
                  className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground/50 select-none"
                  id={`nav-section-${sectionIdx}`}
                >
                  {section.title}
                </p>
              )}
              {collapsed && sectionIdx > 0 && (
                <div className="my-2.5 mx-2 h-px bg-border/50" aria-hidden="true" />
              )}

              {section.items.map((item) => {
                const Icon = item.icon;
                const isActive =
                  item.href === "/dashboard"
                    ? pathname === "/dashboard"
                    : pathname.startsWith(item.href);

                if (collapsed) {
                  return (
                    <Tooltip key={item.href}>
                      <TooltipTrigger asChild>
                        <Link
                          href={item.href}
                          target={item.external ? "_blank" : undefined}
                          rel={item.external ? "noreferrer" : undefined}
                          aria-label={item.title}
                          aria-current={isActive ? "page" : undefined}
                          className={cn(
                            "flex h-10 w-10 mx-auto items-center justify-center rounded-xl",
                            "transition-all duration-150 touch-target",
                            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                            isActive
                              ? "bg-primary text-primary-foreground shadow-md shadow-primary/30"
                              : "text-muted-foreground hover:bg-muted/80 hover:text-foreground hover:-translate-y-0.5"
                          )}
                          tabIndex={0}
                          title={item.title}
                        >
                          {Icon && (
                            <Icon
                              className="h-4 w-4"
                              aria-hidden="true"
                            />
                          )}
                        </Link>
                      </TooltipTrigger>
                      <TooltipContent side="right" className="font-medium text-xs">
                        {item.title}
                        {item.badge && (
                          <span className="ml-1.5 px-1.5 py-0.5 rounded text-[9px] bg-primary/20 text-primary font-semibold">
                            {item.badge}
                          </span>
                        )}
                      </TooltipContent>
                    </Tooltip>
                  );
                }

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noreferrer" : undefined}
                    aria-current={isActive ? "page" : undefined}
                    aria-label={item.title + (item.badge ? ` • ${item.badge}` : "")}
                    className={cn(
                      "group flex items-center justify-between rounded-xl px-3 py-2.5 text-[14px] font-medium",
                      "transition-all duration-150 min-h-[40px] touch-target",
                      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1",
                      isActive
                        ? "bg-primary text-primary-foreground shadow-md shadow-primary/25"
                        : [
                            "text-muted-foreground",
                            "hover:bg-muted/70 hover:text-foreground",
                            "hover:translate-x-0.5",
                          ].join(" ")
                    )}
                    tabIndex={0}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      {Icon && (
                        <Icon
                          className={cn(
                            "h-4 w-4 shrink-0 transition-transform duration-150 group-hover:scale-110",
                            isActive
                              ? "text-primary-foreground"
                              : "text-muted-foreground group-hover:text-foreground"
                          )}
                          aria-hidden="true"
                        />
                      )}
                      <span className="truncate">{item.title}</span>
                    </div>

                    {item.badge && (
                      <Badge
                        variant={
                          isActive ? "subtle" : (item.badgeVariant ?? "accent")
                        }
                        className={cn(
                          "text-[9px] px-1.5 py-0 h-4 font-bold shrink-0",
                          isActive && "bg-white/20 text-white border-transparent"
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

        {/* ─── AI Status Pill + Collapse Button ─── */}
        <div className="shrink-0 p-2.5 border-t border-border/50 space-y-2">
          {!collapsed && (
            <div
              className="px-3 py-2.5 rounded-xl bg-gradient-to-r from-primary/[0.07] via-secondary/[0.04] to-accent/[0.07] border border-border/50 space-y-2"
              role="status"
              aria-label="AI inference engine status"
            >
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-[11px] font-semibold text-foreground">
                  <Zap
                    className="h-3 w-3 text-primary"
                    aria-hidden="true"
                  />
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
              <div
                className="h-1 w-full rounded-full bg-muted/60 overflow-hidden"
                role="progressbar"
                aria-valuenow={78}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Engine utilization"
              >
                <div
                  className="h-full w-[78%] rounded-full bg-gradient-to-r from-primary to-accent transition-all duration-1000"
                  aria-hidden="true"
                />
              </div>
            </div>
          )}

          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setCollapsed(!collapsed)}
                aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
                aria-expanded={!collapsed}
                className={cn(
                  "w-full text-xs text-muted-foreground hover:text-foreground h-9 rounded-xl touch-target",
                  "transition-all duration-200",
                  collapsed ? "justify-center px-0" : "justify-between px-3"
                )}
              >
                {collapsed ? (
                  <PanelLeftOpen className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <>
                    <span className="flex items-center gap-1.5">
                      <PanelLeftClose className="h-4 w-4" aria-hidden="true" />
                      Collapse
                    </span>
                    <Sparkles
                      className="h-3 w-3 text-primary/50"
                      aria-hidden="true"
                    />
                  </>
                )}
              </Button>
            </TooltipTrigger>
            {collapsed && (
              <TooltipContent side="right">Expand Sidebar (⌘+[)</TooltipContent>
            )}
            {!collapsed && (
              <TooltipContent side="bottom">Collapse Sidebar (⌘+[)</TooltipContent>
            )}
          </Tooltip>
        </div>
      </aside>
    </TooltipProvider>
  );
}
