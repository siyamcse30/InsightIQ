import { FileText, Sparkles, Download } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { EmptyState } from "@/components/ui/empty-state";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const REPORT_TYPES = [
  { title: "Executive Intelligence Brief", desc: "Weekly AI-authored summary for leadership", badge: "Auto-generated" },
  { title: "ARR Performance Report", desc: "Revenue breakdown with cohort attribution", badge: "Monthly" },
  { title: "Anomaly Audit Log", desc: "All detected variance events and resolutions", badge: "Continuous" },
];

export default function ReportsPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        heading="Reports"
        subheading="AI-generated executive reports, performance summaries, and audit logs."
      >
        <div className="flex items-center gap-2">
          <Badge variant="success" dot dotPulse>3 Reports Ready</Badge>
          <Button variant="gradient" size="sm" className="gap-2">
            <Sparkles className="h-4 w-4" />
            Generate Report
          </Button>
        </div>
      </PageHeader>

      <div className="space-y-4">
        {REPORT_TYPES.map(({ title, desc, badge }) => (
          <Card key={title} className="border-border/60 hover:border-primary/30 transition-colors">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <FileText className="h-4 w-4" />
                  </div>
                  <div>
                    <CardTitle className="text-sm">{title}</CardTitle>
                    <CardDescription className="text-xs">{desc}</CardDescription>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="text-[10px]">{badge}</Badge>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <Download className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <EmptyState
                title="No Reports Yet"
                description="Reports will appear here once the AI engine generates them from your connected data."
                actionLabel="Schedule Report"
              />
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
