import {
  LayoutDashboard,
  BarChart3,
  BrainCircuit,
  TrendingUp,
  FileText,
  Settings,
  HelpCircle,
  type LucideIcon,
} from "lucide-react";
import { siteConfig } from "@/config/site";

export interface NavItem {
  title: string;
  href: string;
  icon?: LucideIcon;
  badge?: string;
  badgeVariant?: "primary" | "secondary" | "accent" | "success" | "subtle" | "outline";
  description?: string;
  external?: boolean;
  disabled?: boolean;
}

export interface NavSection {
  title: string;
  items: NavItem[];
}

export const marketingNav: NavItem[] = [
  { title: "Features", href: "#features" },
  { title: "Architecture", href: "#architecture" },
  { title: "Dashboard", href: "/dashboard", badge: "Live" },
  { title: "Docs", href: siteConfig.links.docs, external: true },
];

export const dashboardNav: NavSection[] = [
  {
    title: "Main",
    items: [
      {
        title: "Overview",
        href: "/dashboard",
        icon: LayoutDashboard,
        description: "Platform command center & KPIs",
      },
      {
        title: "Analytics",
        href: "/dashboard/analytics",
        icon: BarChart3,
        badge: "AI",
        badgeVariant: "primary",
        description: "Advanced data analytics & charting",
      },
      {
        title: "AI Insights",
        href: "/dashboard/insights",
        icon: BrainCircuit,
        badge: "New",
        badgeVariant: "accent",
        description: "Autonomous intelligence summaries",
      },
      {
        title: "Forecast",
        href: "/dashboard/forecast",
        icon: TrendingUp,
        description: "Predictive scenario modeling",
      },
    ],
  },
  {
    title: "Workspace",
    items: [
      {
        title: "Reports",
        href: "/dashboard/reports",
        icon: FileText,
        description: "AI-generated executive reports",
      },
    ],
  },
  {
    title: "System",
    items: [
      {
        title: "Settings",
        href: "/dashboard/settings",
        icon: Settings,
        description: "Account & workspace preferences",
      },
      {
        title: "Help & Support",
        href: siteConfig.links.docs,
        icon: HelpCircle,
        external: true,
        description: "Documentation & support channels",
      },
    ],
  },
];
