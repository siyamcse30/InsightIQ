import { MarketingNav } from "@/components/layout/marketing-nav";
import { SiteFooter } from "@/components/layout/site-footer";

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="dark bg-background text-foreground min-h-screen flex flex-col selection:bg-primary/30 selection:text-white">
      <MarketingNav />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  );
}
