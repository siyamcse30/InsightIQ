"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Search,
  Bell,
  X,
  BrainCircuit,
  TrendingUp,
  Zap,
  CheckCircle2,
  Info,
  ChevronRight,
  LayoutDashboard,
  BarChart3,
  FileText,
  Settings,
} from "lucide-react";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { UserNav } from "@/components/layout/user-nav";
import { MobileNav } from "@/components/layout/mobile-nav";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface Notification {
  id: string;
  icon: React.ReactNode;
  title: string;
  description: string;
  time: string;
  read: boolean;
  variant: "info" | "success" | "ai";
}

const NOTIFICATIONS: Notification[] = [
  {
    id: "n1",
    icon: <Zap className="h-4 w-4 text-primary" aria-hidden="true" />,
    title: "AI Inference Completed",
    description: "Q2 churn root-cause analysis finished with 99.4% confidence.",
    time: "2 min ago",
    read: false,
    variant: "ai",
  },
  {
    id: "n2",
    icon: <TrendingUp className="h-4 w-4 text-emerald-400" aria-hidden="true" />,
    title: "Forecast Model Updated",
    description: "Q3 ARR projection revised to $142,500 (+3.2% vs prior run).",
    time: "18 min ago",
    read: false,
    variant: "success",
  },
  {
    id: "n3",
    icon: <Info className="h-4 w-4 text-accent" aria-hidden="true" />,
    title: "New Data Connector Ready",
    description: "Snowflake schema sync completed — 48 tables mapped.",
    time: "1 hr ago",
    read: false,
    variant: "info",
  },
  {
    id: "n4",
    icon: <CheckCircle2 className="h-4 w-4 text-emerald-400" aria-hidden="true" />,
    title: "Weekly Report Generated",
    description: "Executive intelligence brief dispatched to 3 team members.",
    time: "Yesterday",
    read: true,
    variant: "success",
  },
];

const SEARCH_SUGGESTIONS = [
  { label: "Overview", href: "/dashboard", icon: <LayoutDashboard className="h-4 w-4 text-primary" aria-hidden="true" /> },
  { label: "Analytics", href: "/dashboard/analytics", icon: <BarChart3 className="h-4 w-4 text-primary" aria-hidden="true" /> },
  { label: "AI Insights", href: "/dashboard/insights", icon: <BrainCircuit className="h-4 w-4 text-primary" aria-hidden="true" /> },
  { label: "Forecast", href: "/dashboard/forecast", icon: <TrendingUp className="h-4 w-4 text-primary" aria-hidden="true" /> },
  { label: "Reports", href: "/dashboard/reports", icon: <FileText className="h-4 w-4 text-primary" aria-hidden="true" /> },
  { label: "Settings", href: "/dashboard/settings", icon: <Settings className="h-4 w-4 text-primary" aria-hidden="true" /> },
];

function useBreadcrumbs(): BreadcrumbItem[] {
  const pathname = usePathname();

  const segmentMap: Record<string, string> = {
    dashboard: "Overview",
    analytics: "Analytics",
    insights: "AI Insights",
    forecast: "Forecast",
    reports: "Reports",
    settings: "Settings",
    help: "Help & Support",
    team: "Team Members",
    security: "Security & Audit",
  };

  const segments = pathname.split("/").filter(Boolean);
  const crumbs: BreadcrumbItem[] = [{ label: "InsightIQ", href: "/dashboard" }];

  let currentPath = "";
  for (const seg of segments) {
    currentPath += `/${seg}`;
    const label = segmentMap[seg] ?? seg.charAt(0).toUpperCase() + seg.slice(1);
    crumbs.push({ label, href: currentPath });
  }

  return crumbs.slice(-2);
}

export function DashboardNavbar() {
  const breadcrumbs = useBreadcrumbs();
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [notifications, setNotifications] = useState(NOTIFICATIONS);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const filteredSuggestions =
    searchQuery.trim().length === 0
      ? SEARCH_SUGGESTIONS
      : SEARCH_SUGGESTIONS.filter((s) =>
          s.label.toLowerCase().includes(searchQuery.toLowerCase())
        );

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
      if (e.key === "Escape") {
        setSearchOpen(false);
        setSearchQuery("");
      }
    },
    []
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  return (
    <TooltipProvider delayDuration={0}>
      <header
        role="banner"
        className="sticky top-0 z-20 flex h-[60px] w-full items-center gap-3 border-b border-border/60 bg-background/80 px-4 sm:px-6 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60"
      >
        <div className="flex items-center gap-3 min-w-0">
          <MobileNav />

          <nav
            aria-label="Breadcrumb"
            className="hidden sm:flex items-center gap-1.5 text-xs sm:text-sm text-muted-foreground font-medium"
          >
            <ol className="flex items-center gap-1.5 list-none" role="list">
              {breadcrumbs.map((crumb, idx) => (
                <li key={idx} className="flex items-center gap-1.5" role="listitem">
                  {idx > 0 && (
                    <ChevronRight className="h-3 w-3 text-border shrink-0" aria-hidden="true" />
                  )}
                  {crumb.href && idx < breadcrumbs.length - 1 ? (
                    <Link
                      href={crumb.href}
                      className="hover:text-foreground transition-colors duration-150"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-foreground font-semibold" aria-current={idx === breadcrumbs.length - 1 ? "page" : undefined}>
                      {crumb.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        </div>

        <div className="flex-1 flex justify-center px-4">
          {searchOpen ? (
            <div className="w-full max-w-md relative" role="search">
              <div className="flex items-center gap-2.5 w-full rounded-xl border border-primary/45 bg-card px-3.5 py-1.5 shadow-lg shadow-primary/10 ring-1 ring-primary/20 animate-fade-in-scale">
                <Search className="h-4 w-4 text-muted-foreground shrink-0" aria-hidden="true" />
                <label htmlFor="search-input" className="sr-only">Search pages, features, and AI commands</label>
                <input
                  autoFocus
                  id="search-input"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search pages, features, AI commands..."
                  aria-label="Search pages, features, and AI commands"
                  className="flex-1 bg-transparent text-xs sm:text-sm text-foreground placeholder:text-muted-foreground/60 outline-none"
                />
                <button
                  onClick={() => {
                    setSearchOpen(false);
                    setSearchQuery("");
                  }}
                  aria-label="Close search"
                  className="text-muted-foreground hover:text-foreground transition-colors p-0.5 rounded touch-target"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>

              {filteredSuggestions.length > 0 && (
                <div
                  className="absolute top-full mt-2 w-full rounded-xl border border-border/70 bg-card shadow-2xl shadow-black/10 p-2 space-y-0.5 z-50 animate-fade-in"
                  role="listbox"
                  aria-label="Search suggestions"
                >
                  <p className="px-2.5 py-1 text-[10px] uppercase tracking-wider font-semibold text-muted-foreground/75" role="presentation">
                    {searchQuery ? "Results" : "Quick Navigation"}
                  </p>
                  {filteredSuggestions.map((s) => (
                    <Link
                      key={s.href}
                      href={s.href}
                      onClick={() => {
                        setSearchOpen(false);
                        setSearchQuery("");
                      }}
                      role="option"
                      aria-selected={false}
                      className="flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-xs sm:text-sm hover:bg-muted/70 transition-colors text-foreground font-medium"
                    >
                      {s.icon}
                      <span className="font-medium">{s.label}</span>
                      <ChevronRight className="ml-auto h-3 w-3 text-muted-foreground" aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Open search. Press Command K or Control K to activate."
              className="group hidden md:flex items-center gap-2 px-3.5 py-1.5 rounded-xl border border-border/70 bg-muted/20 hover:bg-muted/50 hover:border-border text-xs sm:text-sm text-muted-foreground transition-all duration-150 w-60 sm:w-72 justify-between active:scale-[0.98]"
            >
              <div className="flex items-center gap-2">
                <Search className="h-3.5 w-3.5 group-hover:text-foreground transition-colors" aria-hidden="true" />
                <span className="group-hover:text-foreground/80 transition-colors">Search or command...</span>
              </div>
              <kbd className="hidden sm:inline-flex items-center gap-0.5 rounded-md border border-border/80 bg-background px-1.5 py-0.5 text-[10px] font-mono text-muted-foreground/80 group-hover:border-border transition-colors" aria-hidden="true">
                <span>⌘</span>K
              </kbd>
            </button>
          )}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden h-9 w-9 rounded-xl text-muted-foreground hover:text-foreground touch-target"
                onClick={() => setSearchOpen(true)}
                aria-label="Open search"
              >
                <Search className="h-4 w-4" aria-hidden="true" />
                <span className="sr-only">Search</span>
              </Button>
            </TooltipTrigger>
            <TooltipContent side="bottom">Search</TooltipContent>
          </Tooltip>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="relative h-9 w-9 rounded-xl text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors touch-target"
                    aria-label={unreadCount > 0 ? `Notifications, ${unreadCount} unread` : "Notifications"}
                  >
                    <Bell className="h-4 w-4" aria-hidden="true" />
                    {unreadCount > 0 && (
                      <span
                        className="absolute top-1.5 right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[9px] font-bold text-primary-foreground ring-2 ring-background animate-pulse"
                        aria-label={`${unreadCount} unread notifications`}
                      >
                        {unreadCount}
                      </span>
                    )}
                    <span className="sr-only">Notifications</span>
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="bottom">Notifications</TooltipContent>
              </Tooltip>
            </DropdownMenuTrigger>

            <DropdownMenuContent align="end" className="w-80 p-0 rounded-xl" sideOffset={8} aria-label="Notifications panel">
              <div className="flex items-center justify-between px-4 py-3 border-b border-border/60">
                <div className="flex items-center gap-2">
                  <DropdownMenuLabel className="p-0 text-sm font-semibold">
                    Notifications
                  </DropdownMenuLabel>
                  {unreadCount > 0 && (
                    <Badge
                      variant="primary"
                      aria-label={`${unreadCount} new notifications`}
                      className="text-[10px] h-4 px-1.5"
                    >
                      {unreadCount} new
                    </Badge>
                  )}
                </div>
                {unreadCount > 0 && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={markAllRead}
                    aria-label="Mark all notifications as read"
                    className="h-7 px-2 text-[11px] text-primary hover:text-primary/80 hover:bg-primary/10 font-medium transition-colors"
                  >
                    Mark all read
                  </Button>
                )}
              </div>

              <div className="max-h-80 overflow-y-auto" role="list" aria-label="Notification items">
                {notifications.map((n) => (
                  <div
                    key={n.id}
                    role="listitem"
                    className={cn(
                      "flex gap-3 px-4 py-3 border-b border-border/40 last:border-0 transition-colors hover:bg-muted/40 cursor-pointer",
                      !n.read && "bg-primary/[0.03]"
                    )}
                    aria-label={`${n.title}, ${n.description}, ${n.time}${!n.read ? ", unread" : ""}`}
                  >
                    <div
                      className={cn(
                        "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg shadow-sm",
                        n.variant === "ai" && "bg-primary/10",
                        n.variant === "success" && "bg-emerald-500/10",
                        n.variant === "info" && "bg-accent/10"
                      )}
                      aria-hidden="true"
                    >
                      {n.icon}
                    </div>
                    <div className="flex-1 min-w-0 space-y-0.5">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="text-xs sm:text-sm font-semibold text-foreground leading-tight">
                          {n.title}
                        </h4>
                        {!n.read && (
                          <div
                            className="h-1.5 w-1.5 rounded-full bg-primary shrink-0 mt-1"
                            aria-label="Unread notification"
                          />
                        )}
                      </div>
                      <p className="text-[11px] sm:text-xs text-muted-foreground leading-snug line-clamp-2">
                        {n.description}
                      </p>
                      <p className="text-[10px] text-muted-foreground/60 font-tabular">{n.time}</p>
                    </div>
                  </div>
                ))}
              </div>

              <DropdownMenuSeparator />
              <div className="p-2">
                <Link
                  href="/dashboard"
                  className="flex items-center justify-center gap-1.5 w-full py-2 rounded-lg text-xs sm:text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-colors"
                >
                  <BrainCircuit className="h-3.5 w-3.5" aria-hidden="true" />
                  View all activity
                </Link>
              </div>
            </DropdownMenuContent>
          </DropdownMenu>

          <ThemeToggle />

          <div className="h-5 w-px bg-border/60 mx-1" aria-hidden="true" />

          <UserNav />
        </div>
      </header>
    </TooltipProvider>
  );
}
