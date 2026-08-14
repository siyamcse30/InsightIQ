import { Settings, User, Bell, Shield, Database, Palette } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const SETTINGS_SECTIONS = [
  {
    icon: User,
    title: "Profile & Account",
    desc: "Manage your personal information, avatar, and email preferences.",
    badge: "Personal",
    color: "primary",
  },
  {
    icon: Bell,
    title: "Notifications",
    desc: "Configure AI alert thresholds, report delivery, and Slack integrations.",
    badge: "Alerts",
    color: "accent",
  },
  {
    icon: Shield,
    title: "Security & Privacy",
    desc: "Two-factor authentication, audit trails, and data retention policies.",
    badge: "SOC2",
    color: "success",
  },
  {
    icon: Database,
    title: "Data Connectors",
    desc: "Manage PostgreSQL, Supabase, Stripe, Snowflake, and REST webhook sources.",
    badge: "Integrations",
    color: "secondary",
  },
  {
    icon: Palette,
    title: "Appearance",
    desc: "Theme preferences, density settings, and chart color palettes.",
    badge: "UI",
    color: "primary",
  },
];

export default function SettingsPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        heading="Settings"
        subheading="Manage your account, workspace, data connectors, and platform preferences."
      >
        <Button variant="gradient" size="sm" className="gap-2">
          <Settings className="h-4 w-4" />
          Save Changes
        </Button>
      </PageHeader>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {SETTINGS_SECTIONS.map(({ icon: Icon, title, desc, badge }) => (
          <Card
            key={title}
            className="border-border/60 hover:border-primary/30 transition-all cursor-pointer group"
          >
            <CardHeader className="pb-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary group-hover:bg-primary/20 transition-colors">
                  <Icon className="h-5 w-5" />
                </div>
                <Badge variant="subtle" className="text-[10px]">{badge}</Badge>
              </div>
              <div className="space-y-1 pt-1">
                <CardTitle className="text-sm">{title}</CardTitle>
                <CardDescription className="text-xs leading-relaxed">{desc}</CardDescription>
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <Button variant="outline" size="sm" className="w-full text-xs">
                Configure
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
