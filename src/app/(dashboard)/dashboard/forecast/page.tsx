import { TrendingUp, Sparkles } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { EmptyState } from "@/components/ui/empty-state";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function ForecastPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        heading="Forecast"
        subheading="Multi-variate predictive scenario modeling with dynamic confidence intervals."
      >
        <div className="flex items-center gap-2">
          <Badge variant="secondary">ML Models Ready</Badge>
          <Button variant="gradient" size="sm" className="gap-2">
            <Sparkles className="h-4 w-4" />
            Run Forecast
          </Button>
        </div>
      </PageHeader>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {[
          { title: "Revenue Forecast", desc: "ARR & MRR projection for next 4 quarters", color: "primary" },
          { title: "Churn Prediction", desc: "At-risk customer cohort modeling", color: "accent" },
          { title: "Growth Scenarios", desc: "Simulate pricing and expansion impact", color: "secondary" },
        ].map(({ title, desc }) => (
          <Card key={title} className="border-border/60 hover:border-primary/30 transition-colors">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary/10 text-secondary">
                  <TrendingUp className="h-4 w-4" />
                </div>
                <div>
                  <CardTitle className="text-sm">{title}</CardTitle>
                  <CardDescription className="text-xs">{desc}</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <EmptyState
                title="Forecast Module Ready"
                description="Connect your data pipeline to activate time-series predictions."
              />
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
