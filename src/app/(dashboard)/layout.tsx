import React from "react";
import { DashboardSidebar } from "@/components/layout/dashboard-sidebar";
import { DashboardNavbar } from "@/components/layout/dashboard-navbar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-background">
      <DashboardSidebar />

      <div className="flex flex-1 flex-col min-w-0">
        <DashboardNavbar />

        <main
          id="main-content"
          role="main"
          aria-label="Dashboard main content"
          className="flex-1 overflow-y-auto overflow-x-hidden relative"
        >
          <div
            className="absolute inset-0 pointer-events-none opacity-[0.025] dark:opacity-[0.04]"
            style={{
              backgroundImage:
                "radial-gradient(circle, hsl(262.1 83.3% 57.8%) 1px, transparent 1px)",
              backgroundSize: "32px 32px",
            }}
            aria-hidden="true"
          />
          <div
            className="relative mx-auto max-w-screen-2xl px-4 sm:px-6 lg:px-8 py-6 sm:py-8"
            aria-label="Page content container"
          >
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
