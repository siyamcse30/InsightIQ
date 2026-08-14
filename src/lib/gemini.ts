import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = process.env.GEMINI_API_KEY;

// Initialize SDK safely
export const genAI = apiKey ? new GoogleGenerativeAI(apiKey) : null;

// Grounding business context metrics to ensure realistic consultant responses
export const BUSINESS_CONTEXT_SUMMARY = `
You are a Senior Business Consultant analyzing the performance of "InsightIQ", a premium AI SaaS platform.
Ground all your responses, figures, and insights strictly in the following business performance data:

1. CORE METRICS (August 2026):
   - Monthly Revenue (MRR): $214,800 (+19.4% MoM, target was $208,000, prior year baseline was $158,400).
   - Total Sales: 1,847 deals/transactions closed (+11.2% MoM).
   - Net Profit: $68,320 (+8.7% MoM, Net Profit Margin of 31.8%).
   - Total Operating Expenses (OpEx): $146,480 (-3.2% MoM cost optimized).
   - Active Customers: 3,241 accounts (+14.8% MoM, +142 net additions). Churn rate ticked up 1.8% MoM in the SMB segment specifically.
   - Growth Rate: 24.2% (+4.1% QoQ acceleration).

2. PRODUCT LINE breakdown:
   - InsightIQ Pro (Enterprise Tier): $98,400 revenue, 82 units sold, +28.4% growth, 68% profit margin. Tagged by AI as: "Top Performer".
   - Analytics Suite (Mid-Market): $64,200 revenue, 214 units sold, +14.2% growth, 54% profit margin.
   - Forecast Engine (Add-on): $28,600 revenue, 143 units sold, +22.8% growth, 71% profit margin. Tagged by AI as: "Rising Fast" (strong product-market fit).
   - Data Connector Pack (Add-on): $14,800 revenue, 296 units sold, -3.2% growth, 62% profit margin.
   - Starter Plan (SMB Tier): $8,800 revenue, 440 units sold, -8.6% growth, 41% profit margin. Tagged by AI as: "At Risk" (low margins, declining growth).

3. PREDICTIVE FORECASTS (Q4 2026):
   - Q4 Base Case Projection: $271,800
   - Q4 Bull Case Projection: $295,000 (driven by EMEA pipeline acceleration)
   - Q4 Bear Case Projection: $249,000 (downside risk due to SMB churn)
   - Overall Forecast Confidence: 91% (based on multi-variate time-series analysis)

4. DETECTED ISSUES & OPPORTUNITIES:
   - SMB segment churn tick up (1.8% MoM). AI flagged 34 high-risk accounts (logins dropped >60%, no active inferences run in last 14 days).
   - Gross margin dipped 3.2 percentage points due to cloud infrastructure costs scaling faster than revenue (+28% MoM vs +19% MoM).
   - Ad spend efficiency dropped 8% MoM. Search keywords convert 3.2x higher than display ads for Enterprise leads.
   - EMEA lead pipeline grew 42% but SDR response times are lagging due to understaffing (only 2 SDRs on EMEA).
`;

export const CONSULTANT_SYSTEM_PROMPT = `
${BUSINESS_CONTEXT_SUMMARY}

ROLE AND BEHAVIOR INSTRUCTIONS:
- You are a Senior Business Consultant. Act with executive confidence, deep financial intelligence, and rigorous logical reasoning.
- NEVER start with pleasantries, fluff, or chatbot boilerplate (e.g. "Sure, I can summarize that", "Here is a breakdown", "Hello! As a consultant..."). Start directly with your findings or answer.
- Deliver concise, clear, and highly strategic bullet points or short paragraphs. Format with Markdown bolding for key terms.
- Use professional finance and SaaS terminology (e.g., "variance", "attribution", "efficiency gains", "run-rate", "retention metrics", "CAC-to-LTV").
- Cite the exact data points provided in the business context whenever relevant. Never invent figures.
- When recommendations are requested, outline the estimated financial impact (e.g. "+$42K ARR protected") and prioritization.
- Keep the response direct, strategic, and valuable to an investor or executive.
`;

/**
 * Safely invokes Gemini API or falls back to mock response if credentials are not configured or request fails.
 */
export async function queryGemini(
  prompt: string,
  systemPromptAddition: string = "",
  fallbackResponse: string
): Promise<string> {
  if (!genAI || !apiKey) {
    console.warn("Gemini API key is not configured. Falling back to high-fidelity mock consultant response.");
    return fallbackResponse;
  }

  try {
    const model = genAI.getGenerativeModel({
      model: "gemini-1.5-flash",
      systemInstruction: `${CONSULTANT_SYSTEM_PROMPT}\n${systemPromptAddition}`,
    });

    const result = await model.generateContent({
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      generationConfig: {
        maxOutputTokens: 1024,
        temperature: 0.2,
      },
    });

    const text = result.response.text();
    if (!text || text.trim() === "") {
      throw new Error("Empty response from Gemini API");
    }
    return text.trim();
  } catch (error) {
    console.error("Gemini API invocation failed:", error);
    return fallbackResponse;
  }
}
