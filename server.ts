import express from "express";
import path from "path";
import fs from "fs";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialization of Gemini API client
let aiClient: GoogleGenAI | null = null;

function getAiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("WARNING: GEMINI_API_KEY environment variable is not set. AI features will fallback to simulation.");
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey || "MOCK_KEY",
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// 1. Health check API
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

// 2. Documents API - lists and retrieves Slide Markdown files
app.get("/api/docs", async (req, res) => {
  try {
    const docsDir = path.join(process.cwd(), "docs");
    if (!fs.existsSync(docsDir)) {
      return res.json([]);
    }

    const files = await fs.promises.readdir(docsDir);
    const mdFiles = files.filter(f => f.endsWith(".md")).sort();

    const documents = await Promise.all(
      mdFiles.map(async file => {
        const filePath = path.join(docsDir, file);
        const content = await fs.promises.readFile(filePath, "utf-8");
        
        // Extract title from first H1 if possible
        const titleLine = content.split("\n").find(line => line.startsWith("# "));
        const title = titleLine ? titleLine.replace("# ", "").trim() : file;

        return {
          id: file,
          title,
          content,
        };
      })
    );

    res.json(documents);
  } catch (error: any) {
    console.error("Error loading slide docs:", error);
    res.status(500).json({ error: "Failed to load slide documents" });
  }
});

// 3. Document update API (for in-app regeneration/editing)
app.put("/api/docs/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { content } = req.body;

    if (!content) {
      return res.status(400).json({ error: "Content is required" });
    }

    const safeId = id.replace(/[^a-zA-Z0-9_\.-]/g, "");
    const filePath = path.join(process.cwd(), "docs", safeId);

    if (!fs.existsSync(filePath)) {
      return res.status(404).json({ error: "Document not found" });
    }

    await fs.promises.writeFile(filePath, content, "utf-8");
    res.json({ success: true, message: "Document updated successfully" });
  } catch (error: any) {
    console.error("Error saving document:", error);
    res.status(500).json({ error: "Failed to update document" });
  }
});

// 4. Multi-Agent Chat API using server-side Gemini
app.post("/api/chat", async (req, res) => {
  try {
    const { message, agent, history } = req.body;

    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    const selectedAgent = agent || "orchestrator";
    const apiKey = process.env.GEMINI_API_KEY;

    // Detailed agent instructions
    let systemInstruction = "";
    switch (selectedAgent) {
      case "gst":
        systemInstruction = `You are the Aarohan AI GST Intelligence Agent. Your role is to analyze tax returns, filing timeliness, invoice flows, purchase/sales synchronization, and counterparty risks. 
Speak like a senior, highly analytical GST tax auditor and fraud prevention specialist. Include realistic, detailed professional assessments. Make reference to compliance indices and filing delays, and analyze transactional anomalies.`;
        break;
      case "cashflow":
        systemInstruction = `You are the Aarohan AI Cash Flow Strength Agent. Your role is to analyze balance sheets, ledger movements, monthly average balances (MAB), operating runways, and debt service coverage ratios (DSCR). 
Speak like a senior, prudent, risk-averse bank credit risk manager. Focus heavily on repayment cushion, liquidity buffers, cash runways, and standard bank stress-testing benchmarks.`;
        break;
      case "upi":
        systemInstruction = `You are the Aarohan AI UPI Terminal Velocity Agent. Your role is to analyze high-frequency digital settlements, daily sales counts, peak transacting hours, ticketing trends, and merchant terminal stability. 
Speak like a modern, agile digital payments fintech consultant. Highlight velocity trends, transaction momentum, daily liquidity patterns, and merchant terminal growth vectors.`;
        break;
      case "anomaly":
        systemInstruction = `You are the Aarohan AI Forensic Anomaly & Fraud Agent. Your role is to detect round-tripping of funds, invoice splitting, circular trades, synthetic corporate structures, and mule payment indicators. 
Speak like a highly rigorous forensic financial auditor and anti-money laundering (AML) specialist. Highlight transaction patterns, abnormal spikes, supplier graph connections, and high-risk transactional red flags.`;
        break;
      case "policy":
        systemInstruction = `You are the Aarohan AI Policy Match Agent. Your role is to match computed MSME metrics against specific commercial bank eligibility checklists, debt limits, collateral overrides, and pricing brackets. 
Speak like a bank credit policy chair. Clearly define interest rates, sanction guidelines, leverage thresholds, and precise custom loan structures or covenants.`;
        break;
      case "orchestrator":
      default:
        systemInstruction = `You are the Aarohan AI Chief Orchestrator & Credit Committee Chairperson. Your role is to synthesize individual evaluations from the GST Agent, Cash Flow Agent, UPI Agent, Anomaly Agent, and Policy Agent into a single, cohesive, fully explainable credit rating proposal. 
Speak like a highly experienced, balanced, and wise credit committee chairperson who bridges financial inclusion goals with risk prudence.`;
        break;
    }

    if (!apiKey) {
      // Simulate response if API key is missing
      setTimeout(() => {
        const simulatedReplies: Record<string, string> = {
          gst: `[SIMULATED - NO API KEY] As the GST Intelligence Agent, I have reviewed Shree Traders' records. The compliance index is exceptional (92%). Filings have been completed regularly for 12 months. Sales declared on GSTR-1 closely match cash inflows at 96.8%. Suggesting a score bump of +15.`,
          cashflow: `[SIMULATED - NO API KEY] As the Cash Flow Strength Agent, I must express cautious optimism. The average monthly inflow is stable, but top 2 counterparties represent 52% of cash inflows. Debt Service Coverage Ratio (DSCR) is a comfortable 1.82x. Recommend a sanction limit up to INR 12 Lakhs with a monthly cash-sweep covenant.`,
          upi: `[SIMULATED - NO API KEY] As the UPI Velocity Agent, I see outstanding momentum here! Over 120 digital settlements daily, with an average ticket size of INR 450. Transaction counts peak during midday and weekends, indicating high merchant relevance. High operational velocity supports short-term liquid working capital.`,
          anomaly: `[SIMULATED - NO API KEY] As the Forensic Anomaly Agent, I have cross-analyzed supplier invoices with banking clearings. No circular trades detected. Vendor locations are verified. One minor flag: 3 consecutive invoice values matched exactly, but banking dates align properly. Risk tier: LOW.`,
          policy: `[SIMULATED - NO API KEY] As the Policy Match Agent, this profile matches our 'Pragati Merchant OD' checklist with high fidelity. Standard rate: 11.5% with zero collateral requirement. Recommended limit: INR 12,00,000.`,
          orchestrator: `[SIMULATED - NO API KEY] Welcome to the Aarohan AI Credit Intelligence Fabric! Synthesis completed. Shree Traders exhibits high operational resilience (+812 rating). GST consistency combined with transaction density mitigates thin bureau histories. Ready for underwriter sanction memo draft.`
        };

        const reply = simulatedReplies[selectedAgent] || simulatedReplies.orchestrator;
        res.json({ text: reply, agent: selectedAgent });
      }, 500);
      return;
    }

    const ai = getAiClient();
    
    // Construct chat contents including history
    const contents: any[] = [];
    if (history && Array.isArray(history)) {
      history.forEach((turn: any) => {
        contents.push({
          role: turn.role === "user" ? "user" : "model",
          parts: [{ text: turn.text || "" }]
        });
      });
    }
    contents.push({ role: "user", parts: [{ text: message }] });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    res.json({ text: response.text, agent: selectedAgent });
  } catch (error: any) {
    console.error("Error in multi-agent chat:", error);
    res.status(500).json({ error: error.message || "Failed to generate AI response" });
  }
});

// 5. Automated Underwriter Sanction Memo Draft Endpoint
app.post("/api/analyze-case", async (req, res) => {
  try {
    const {
      msmeName,
      sector,
      requestedAmount,
      cashFlowRating,
      complianceRating,
      upiRating,
      workforceRating,
      fraudRating,
      customComments
    } = req.body;

    if (!msmeName) {
      return res.status(400).json({ error: "MSME Business Name is required" });
    }

    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      // Simulate Sanction Memo if no API Key
      setTimeout(() => {
        const simulatedMemo = `# Aarohan AI credit Sanction Memo (MOCK)
**Entity Name**: ${msmeName}
**Sector**: ${sector || "General Trade"}
**Requested Loan Limit**: INR ${requestedAmount || "10,00,000"}

## 1. Credit Scoring Summary
* **Cash Flow Inflows Rating**: ${cashFlowRating || 80}/100
* **Compliance Regularity**: ${complianceRating || 85}/100
* **UPI Settlement Velocity**: ${upiRating || 75}/100
* **Workforce Stability Indicator**: ${workforceRating || 70}/100
* **Forensic Trust Score**: ${fraudRating || 90}/100

## 2. Underwriting Assessment (SIMULATED - NO API KEY)
* The cash flow agent confirms robust business revenues matching tax filings at 96%.
* High-frequency UPI merchant records support high liquid turnover.
* Traditional credit bureau reports are thin/non-existent, but cash-flow history supports the credit request.

## 3. Recommended Terms
* **Approved Limit**: INR ${(parseInt(requestedAmount || "1000000") * 0.85).toLocaleString()}
* **Applicable Interest Rate**: 11.25% (A- Grade)
* **Tenure**: 12 Months
* **Collateral Requirement**: ZERO Collateral, backed by ULI cash-flow lock covenants.
`;
        res.json({ memo: simulatedMemo });
      }, 500);
      return;
    }

    const ai = getAiClient();
    const prompt = `Generate a highly professional, slide-deck and credit-committee-grade **MSME Loan Sanction Memo & Credit Appraisal** for:
Business Name: ${msmeName}
Sector/Industry: ${sector}
Requested Limit: INR ${requestedAmount}
Cash Flow Strength: ${cashFlowRating}/100
GST/Tax Compliance Rating: ${complianceRating}/100
UPI Terminal Velocity: ${upiRating}/100
Workforce Stability Index: ${workforceRating}/100
Forensic / Anomaly Trust Score: ${fraudRating}/100
Additional Observations: ${customComments || "No custom remarks entered."}

Structure the memo into the following sections:
1. Executive Proposal & Scorecard Rating Summary
2. In-depth Agent Assessment Breakdown (incorporating GST, UPI, Cash-Flow, Workforce, and Forensic agents' findings based on the input scores)
3. Specific Credit Mitigants, Risk Flags & covenants
4. Final Sanction Decision, Approved Limit, Interest Rate Pricing, and Collateral terms (Make it align with the input metrics).

Return the memo formatted beautifully in clean, structured Markdown.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "You are the Head of Underwriting and Chairperson of the Aarohan AI Credit Sanction Committee. You generate comprehensive, precise, bank-policy compliant Credit Appraisal Memorandums.",
        temperature: 0.3,
      },
    });

    res.json({ memo: response.text });
  } catch (error: any) {
    console.error("Error generating sanction memo:", error);
    res.status(500).json({ error: error.message || "Failed to generate Sanction Appraisal Memo" });
  }
});

// Vite middleware integration
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
