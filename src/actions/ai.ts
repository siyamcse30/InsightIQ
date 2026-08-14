"use server";

import { queryGemini } from "@/lib/gemini";

/**
 * Parse a model response as JSON, tolerating markdown code fences and
 * surrounding whitespace.
 */
function parseJsonLoose<T>(raw: string): T {
  const trimmed = raw.trim();
  const stripped = trimmed
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/```\s*$/, "");
  return JSON.parse(stripped) as T;
}

/**
 * Server action to generate the AI Executive Summary.
 */
export async function generateExecutiveSummary() {
  const prompt = `
    Provide a high-level executive summary of today's business performance.
    In your response, format it as a JSON string with the following structure (do NOT wrap in markdown code blocks, just raw JSON text):
    {
      "headline": "A one-sentence high-impact summary of performance (max 15 words)",
      "confidence": 94,
      "insights": [
        { "type": "positive", "text": "Detailed insight about revenue or top product" },
        { "type": "warning", "text": "Detailed warning about churn or opex issues" },
        { "type": "positive", "text": "Detailed positive highlight" },
        { "type": "neutral", "text": "A tactical efficiency observation" }
      ],
      "topAction": {
        "label": "Playbook title (e.g. Deploy SMB Retention Playbook)",
        "impact": "Projected financial metric (e.g. +$42K ARR protected)",
        "urgency": "High"
      }
    }
  `;

  const fallback = JSON.stringify({
    headline: "Record MRR of $214.8K driven by Enterprise sales, despite rising SMB churn risk.",
    confidence: 94,
    insights: [
      { type: "positive", text: "Monthly Revenue (MRR) climbed to **$214,800** (+19.4% MoM), exceeding target of $208,000." },
      { type: "warning", text: "SMB segment churn ticked up **1.8% MoM**, flagging **34 accounts** at high risk." },
      { type: "positive", text: "InsightIQ Pro (Enterprise Tier) led expansion with **$98,400** revenue and **68% margins**." },
      { type: "neutral", text: "Gross margin dipped **3.2 points** as cloud infrastructure costs rose **28% MoM**." }
    ],
    topAction: {
      label: "Deploy SMB Retention Playbook",
      impact: "+$42K ARR protected",
      urgency: "High"
    }
  });

  try {
    const rawResult = await queryGemini(
      prompt,
      "You must return ONLY a raw JSON string matching the requested structure. No wrapping in markdown code blocks.",
      fallback
    );
    // Parse to ensure it's valid JSON, else fall back
    return parseJsonLoose(rawResult);
  } catch (error) {
    console.error("Failed to parse executive summary JSON:", error);
    return JSON.parse(fallback);
  }
}

/**
 * Server action to generate detailed AI analysis of Business Health.
 */
export async function generateBusinessHealthAnalysis() {
  const prompt = `
    Analyze the overall health score of 80/100 and the 6 dimensions: Revenue (88), Retention (74), Growth (91), Margins (67), Pipeline (82), NPS (78).
    Identify the top risk factor and outline two key actions to improve overall business standing.
  `;

  const fallback = `
### Overall Assessment: **80/100 (Good)**
InsightIQ shows **robust top-line expansion** with significant pipeline health, though profitability and retention require immediate intervention.

---

### Core Dimension Diagnostics

1. **Growth (91/100) & Revenue (88/100) - Excellent**
   * Top-line MRR reached **$214,800** (+19.4% MoM), driven by Enterprise Pro adoption.

2. **Retention (74/100) - At Risk**
   * Driven down by the **1.8% MoM churn tick-up** in SMB accounts.

3. **Margins (67/100) - Fair**
   * Impacted by cloud infra scale mismatch (**+28% MoM spend** vs **+19% MoM MRR**).

---

### Prescribed Strategic Playbooks

* **Retention Restoration**: Deploy automated in-app onboarding guides for the **34 SMB accounts** showing >60% drop in login frequency. *Target: Protect $42K in ARR.*
* **Infra Right-sizing**: Restructure ECS/EKS container reservations to optimize idle instances. *Target: Reduce cloud OpEx by 15% ($8K/MoM).*
  `;

  return queryGemini(prompt, "Provide a concise business consultant assessment with clear headings and bullet points.", fallback);
}

/**
 * Server action to generate explanation for the Q4 Revenue Forecast.
 */
export async function generateForecastExplanation() {
  const prompt = `
    Explain the Q4 Revenue Forecast. Focus on the Bear case ($249K), Base case ($272K), and Bull case ($295K).
    Detail the key catalysts for the Bull case and the main risk factor that leads to the Bear case.
  `;

  const fallback = `
### Q4 2026 Forecast Attributions (91% Confidence)

* **Bull Case Catalyst ($295,000)**: Assumes execution of EMEA SDR staffing expansion (+2 heads) to capture the **42% surge in European inbound leads**. 
* **Base Case Projection ($271,800)**: Assumes stable retention and continuation of Enterprise Pro contract expansion rates at 28.4% QoQ.
* **Bear Case Downside ($249,000)**: Driven by the **1.8% MoM churn tick-up** in the Starter plan if the 34 flagged SMB accounts are not stabilized.

**Recommendation**: Prioritize the SMB retention playbook to secure the forecast baseline.
  `;

  return queryGemini(prompt, "Provide a brief strategic attribution list. Max 100 words.", fallback);
}

/**
 * Server action to generate the AI Action Plan checklist.
 */
export async function generateActionPlan() {
  const prompt = `
    Generate a prioritized list of 5 business recommendations.
    Format your response as a JSON string with the following structure (do NOT wrap in markdown code blocks, just raw JSON text):
    [
      {
        "id": 1,
        "priority": "critical",
        "title": "Short title",
        "rationale": "One-sentence reasoning citing context metrics",
        "impact": "e.g. +$42K ARR",
        "effort": "Low | Medium | High",
        "deadline": "e.g. Today"
      }
    ]
  `;

  const fallback = JSON.stringify([
    {
      id: 1,
      priority: "critical",
      title: "Deploy SMB Retention Campaign",
      rationale: "Flagged **34 high-risk SMB accounts** with >60% login drops. Projected to save **$42K in ARR**.",
      impact: "+$42K ARR",
      effort: "Low",
      deadline: "Today"
    },
    {
      id: 2,
      priority: "high",
      title: "Reallocate $18K Ad Spend to Search",
      rationale: "Ad spend efficiency dropped 8%. Enterprise search conversion rate is **3.2x higher** than display.",
      impact: "+$28K Pipeline",
      effort: "Medium",
      deadline: "This week"
    },
    {
      id: 3,
      priority: "high",
      title: "Hire 2 EMEA SDRs",
      rationale: "Lead flow in EMEA grew **42%**, but SDR capacity is maxed out. Estimated **18 deals** slipping.",
      impact: "+$84K ARR",
      effort: "High",
      deadline: "This month"
    },
    {
      id: 4,
      priority: "medium",
      title: "Upsell Forecast Engine Add-on",
      rationale: "Usage grew **148%** MoM. Target top 80 Analytics Suite users to upgrade.",
      impact: "+$22K ARR",
      effort: "Low",
      deadline: "2 weeks"
    },
    {
      id: 5,
      priority: "medium",
      title: "Optimize AWS Compute Reservations",
      rationale: "Cloud costs rose **28% MoM** vs **19% MRR**. Target **$8K/MoM** OpEx savings.",
      impact: "-$8K OpEx",
      effort: "Medium",
      deadline: "Next sprint"
    }
  ]);

  try {
    const rawResult = await queryGemini(
      prompt,
      "You must return ONLY a raw JSON string matching the requested structure. No wrapping in markdown code blocks.",
      fallback
    );
    return parseJsonLoose(rawResult);
  } catch (error) {
    console.error("Failed to parse action plan JSON:", error);
    return JSON.parse(fallback);
  }
}

/**
 * Server action for the AI Chat Panel (Copilot).
 */
export async function sendCopilotMessage(
  history: { role: "user" | "assistant"; content: string }[]
) {
  // Extract latest message
  const latestMessage = history[history.length - 1]?.content || "";

  const systemInstructions = `
    You are answering a direct question from the InsightIQ dashboard.
    Ground all your responses, figures, and insights strictly in the business metrics:
    - MRR: $214.8K (+19.4%)
    - Active Customers: 3,241 (+14.8%), SMB Churn up 1.8% MoM
    - Profit: $68,320 (+8.7%, margin 31.8%)
    - Top Product: InsightIQ Pro ($98,400, +28.4%)
    - Q4 Projections: Bear $249K, Base $272K, Bull $295K

    Provide a concise, direct business advice. Do not exceed 120 words. No chat fluff.
  `;

  const fallback = `Based on current metrics, InsightIQ has solid revenue growth of **$214,800** (+19.4% MoM) but faces a **1.8% MoM churn tick-up** in SMB accounts. The primary operational focus should be deploy the automated retention playbook to protect **$42K ARR** and hire additional EMEA sales support to secure the **$295K Bull case Q4 forecast**.`;

  try {
    return await queryGemini(latestMessage, systemInstructions, fallback);
  } catch (error) {
    console.error("Copilot message generation failed:", error);
    return fallback;
  }
}
