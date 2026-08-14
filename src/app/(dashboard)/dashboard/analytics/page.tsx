import { BarChart3, Sparkles, TrendingUp, Users } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { EmptyState } from "@/components/ui/empty-state";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function AnalyticsPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        heading="Analytics"
        subheading="Advanced data analytics, segmentation, and AI-powered charting."
      >
        <div className="flex items-center gap-2">
          <Badge variant="primary" dot dotPulse>
            AI Powered
          </Badge>
          <Button variant="gradient" size="sm" className="gap-2">
            <Sparkles className="h-4 w-4" />
            Run Analysis
          </Button>
        </div>
      </PageHeader>

      <div className="grid gap-4 md:grid-cols-3">
        {[
          { title: "Revenue Analytics", icon: TrendingUp, desc: "ARR trends, cohort curves, and LTV modeling" },
          { title: "User Behavior", icon: Users, desc: "Engagement funnels, retention, and churn signals" },
          { title: "Performance KPIs", icon: BarChart3, desc: "Operational efficiency and throughput metrics" },
        ].map(({ title, icon: Icon, desc }) => (
          <Card key={title} className="border-border/60 hover:border-primary/30 transition-colors group">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary/20 transition-colors">
                  <Icon className="h-4 w-4" />
                </div>
                <div>
                  <CardTitle className="text-sm">{title}</CardTitle>
                  <CardDescription className="text-xs">{desc}</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <EmptyState
                title="Module Ready"
                description="Connect your data source to activate this analytics module."
                actionLabel="Connect Data"
              />
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
