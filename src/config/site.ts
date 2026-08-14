import { SiteConfig } from "@/types";

export const siteConfig: SiteConfig = {
  name: "InsightIQ",
  description:
    "An AI-powered SaaS platform engineered for automated intelligence, real-time metrics, and workflow optimization.",
  tagline: "Intelligent SaaS Intelligence Platform",
  url: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
  ogImage: "/og.png",
  links: {
    twitter: "https://x.com/insightiq",
    github: "https://github.com/insightiq",
    docs: "https://github.com/insightiq",
  },
  creator: "InsightIQ Team",
};
