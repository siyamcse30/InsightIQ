import { HeroSection } from "@/components/landing/hero-section";
import { TrustedMetrics } from "@/components/landing/trusted-metrics";
import { FeaturesBento } from "@/components/landing/features-bento";
import { HowItWorks } from "@/components/landing/how-it-works";
import { DashboardPreviewSection } from "@/components/landing/dashboard-preview-section";
import { ComingSoonSection } from "@/components/landing/coming-soon-section";
import { FaqSection } from "@/components/landing/faq-section";
import { CtaBanner } from "@/components/landing/cta-banner";

export default function MarketingPage() {
  return (
    <div className="flex flex-col items-center w-full">
      {/* 1. Hero Section */}
      <HeroSection />

      {/* 2. Trusted Metrics & Partners */}
      <TrustedMetrics />

      {/* 3. Features Bento Grid */}
      <FeaturesBento />

      {/* 4. How It Works Progressive Timeline */}
      <HowItWorks />

      {/* 5. Live Interactive Dashboard Preview */}
      <DashboardPreviewSection />

      {/* 6. Coming Soon & Beta Waitlist */}
      <ComingSoonSection />

      {/* 7. Interactive FAQ */}
      <FaqSection />

      {/* 8. Conversion CTA Banner */}
      <CtaBanner />
    </div>
  );
}