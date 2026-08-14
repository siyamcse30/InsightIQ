import { BrainCircuit, Sparkles, Zap } from "lucide-react";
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

export default function InsightsPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        heading="AI Insights"
        subheading="Autonomous intelligence engine detecting variance, explaining drivers, and prescribing optimal decisions."
      >
        <div className="flex items-center gap-2">
          <Badge variant="accent" dot dotPulse>
            Inference Active
          </Badge>
          <Button variant="gradient" size="sm" className="gap-2">
            <Zap className="h-4 w-4" />
            Trigger Inference
          </Button>
        </div>
      </PageHeader>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="border-border/60 hover:border-primary/30 transition-colors group">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <BrainCircuit className="h-4 w-4" />
              </div>
              <div>
                <CardTitle className="text-sm">Anomaly Detection</CardTitle>
                <CardDescription className="text-xs">
                  Continuous monitoring and root-cause attribution
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <EmptyState
              icon={<BrainCircuit className="h-6 w-6" />}
              title="Engine Standing By"
              description="The autonomous engine will analyze your connected data streams and surface intelligent insights here."
            />
          </CardContent>
        </Card>

        <Card className="border-border/60 hover:border-accent/30 transition-colors group">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent/10 text-accent">
                <Sparkles className="h-4 w-4" />
              </div>
              <div>
                <CardTitle className="text-sm">Decision Prescriptions</CardTitle>
                <CardDescription className="text-xs">
                  AI-ranked actionable plays with simulated ROI
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <EmptyState
              icon={<Sparkles className="h-6 w-6" />}
              title="No Active Prescriptions"
              description="Decision playbooks will appear here once the inference engine detects actionable opportunities."
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
