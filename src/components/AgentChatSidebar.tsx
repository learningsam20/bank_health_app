import React, { useState, useEffect, useRef } from "react";
import { ChatMessage } from "../types";
import { MessageSquare, Send, Sparkles, User, RefreshCw, AlertCircle, Bot } from "lucide-react";

interface AgentChatSidebarProps {
  darkMode: boolean;
  activeMsme?: {
    name: string;
    sector: string;
    id: string;
    cashFlowRating: number;
    complianceRating: number;
    upiRating: number;
    workforceRating: number;
    fraudRating: number;
  };
}

const AGENTS = [
  {
    id: "orchestrator",
    name: "Orchestrator Chairperson",
    subtitle: "Credit Committee Leader",
    description: "Synthesizes data inputs to coordinate overall scoring and eligibility.",
    color: "bg-gradient-to-r from-violet-600 to-indigo-600",
    textColor: "text-indigo-400",
    questions: [
      "Can you summarize the credit worthiness of the active borrower?",
      "What are the major strengths and warning signs for this profile?",
      "Should we approve this case under current policy limits?"
    ]
  },
  {
    id: "gst",
    name: "GST Intelligence Agent",
    subtitle: "Tax & Invoice Auditor",
    description: "Inspects GSTR returns, reconciliation indices, and invoice delays.",
    color: "bg-gradient-to-r from-emerald-600 to-teal-600",
    textColor: "text-emerald-400",
    questions: [
      "Does the GSTR matching align with the banking credits?",
      "Are there any delays in their tax filings over the last year?",
      "How diversified is their customer and invoice network?"
    ]
  },
  {
    id: "cashflow",
    name: "Cash Flow Strength Agent",
    subtitle: "Liquidity & Debt Analyst",
    description: "Evaluates bank ledger inflows, balances, runway, and DSCR metrics.",
    color: "bg-gradient-to-r from-blue-600 to-cyan-600",
    textColor: "text-blue-400",
    questions: [
      "What is the average monthly inflow stability?",
      "What is the Debt Service Coverage Ratio (DSCR) trend?",
      "Are cash reserves sufficient to weather a 20% revenue drop?"
    ]
  },
  {
    id: "upi",
    name: "UPI Terminal Velocity Agent",
    subtitle: "High-Frequency Payments Analyst",
    description: "Tracks QR settlements, peak transaction periods, and terminal velocity.",
    color: "bg-gradient-to-r from-purple-600 to-fuchsia-600",
    textColor: "text-purple-400",
    questions: [
      "What is the daily transaction frequency and peak momentum?",
      "Is ticket-size distribution stable or highly erratic?",
      "How is terminal volume performing compared to regional micro-shops?"
    ]
  },
  {
    id: "anomaly",
    name: "Forensic & Anomaly Agent",
    subtitle: "Fraud & Fraud-Graph Auditor",
    description: "Detects round-tripping, trade circularity, and synthetic entities.",
    color: "bg-gradient-to-r from-rose-600 to-pink-600",
    textColor: "text-rose-400",
    questions: [
      "Is there any risk of circular trade or invoice splitting?",
      "Are there any counterparty warning flags in the graph network?",
      "Do the supplier details map to validated operations?"
    ]
  },
  {
    id: "policy",
    name: "Policy Match Agent",
    subtitle: "Underwriting Rules Chairperson",
    description: "Applies bank policy checklists, pricing limits, and loan structuring.",
    color: "bg-gradient-to-r from-amber-600 to-orange-600",
    textColor: "text-amber-400",
    questions: [
      "What specific loan programs is this borrower eligible for?",
      "What is the recommended interest rate pricing band?",
      "Are any soft covenants needed in the sanction conditions?"
    ]
  }
];

export default function AgentChatSidebar({ darkMode, activeMsme }: AgentChatSidebarProps) {
  const [activeAgentId, setActiveAgentId] = useState("orchestrator");
  const [messagesByAgent, setMessagesByAgent] = useState<Record<string, ChatMessage[]>>({});
  const [inputValue, setInputValue] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const activeAgent = AGENTS.find(a => a.id === activeAgentId) || AGENTS[0];

  // Initialize welcome messages
  useEffect(() => {
    const initialHistories: Record<string, ChatMessage[]> = {};
    AGENTS.forEach(agent => {
      let welcomeText = `Hello! I am the Aarohan ${agent.name} (${agent.subtitle}). `;
      if (activeMsme) {
        welcomeText += `I'm currently auditing the credit file for **${activeMsme.name}** (${activeMsme.sector}). Ask me any specific queries regarding their operational performance and data indices.`;
      } else {
        welcomeText += "Please select an MSME borrower profile to begin a detailed assessment.";
      }
      initialHistories[agent.id] = [
        {
          id: `welcome-${agent.id}`,
          sender: "agent",
          agentId: agent.id,
          text: welcomeText,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
        }
      ];
    });
    setMessagesByAgent(initialHistories);
  }, [activeMsme]);

  // Scroll to bottom on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messagesByAgent, activeAgentId, loading]);

  const activeMessages = messagesByAgent[activeAgentId] || [];

  const handleSendMessage = async (text: string) => {
    if (!text.trim() || loading) return;

    setErrorMsg("");
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: "user",
      agentId: activeAgentId,
      text: text,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    };

    // Append user message
    const updatedMessages = [...activeMessages, userMsg];
    setMessagesByAgent(prev => ({
      ...prev,
      [activeAgentId]: updatedMessages
    }));
    setInputValue("");
    setLoading(true);

    try {
      // Map chat messages to API history format (optional)
      const chatHistory = updatedMessages
        .slice(1, -1) // skip welcome message and last user message
        .map(msg => ({
          role: msg.sender === "user" ? "user" : "model",
          text: msg.text
        }));

      // Enrich message with context about active MSME
      let contextEnrichedText = text;
      if (activeMsme) {
        contextEnrichedText = `[Context MSME Name: "${activeMsme.name}", Sector: "${activeMsme.sector}", Cash flow strength score: ${activeMsme.cashFlowRating}/100, GST Compliance score: ${activeMsme.complianceRating}/100, UPI terminal score: ${activeMsme.upiRating}/100, Workforce stability: ${activeMsme.workforceRating}/100, Forensic integrity trust score: ${activeMsme.fraudRating}/100]. User Query: ${text}`;
      }

      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: contextEnrichedText,
          agent: activeAgentId,
          history: chatHistory
        })
      });

      if (!response.ok) {
        throw new Error("Failed to communicate with AI agent server");
      }

      const data = await response.json();

      const agentMsg: ChatMessage = {
        id: `agent-${Date.now()}`,
        sender: "agent",
        agentId: activeAgentId,
        text: data.text || "I was unable to formulate a response. Please check your data connectors.",
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      };

      setMessagesByAgent(prev => ({
        ...prev,
        [activeAgentId]: [...prev[activeAgentId], agentMsg]
      }));
    } catch (error: any) {
      console.error(error);
      setErrorMsg(error.message || "Network error. AI is offline.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`flex flex-col h-full rounded-2xl border ${darkMode ? "bg-[#151F32] border-[#1E293B]" : "bg-white border-slate-200"} overflow-hidden shadow-md`}>
      {/* Agents tab headers */}
      <div className={`p-4 border-b ${darkMode ? "border-[#1E293B]" : "border-slate-100"}`}>
        <div className="flex items-center space-x-2 mb-3">
          <Bot className="w-5 h-5 text-indigo-500 animate-pulse" />
          <h2 className="text-sm font-bold font-mono tracking-wider uppercase text-slate-400">
            Multi-Agent Credit Fabric
          </h2>
        </div>
        <div className="flex space-x-1.5 overflow-x-auto pb-1 scrollbar-thin">
          {AGENTS.map(agent => (
            <button
              key={agent.id}
              onClick={() => {
                setActiveAgentId(agent.id);
                setErrorMsg("");
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                activeAgentId === agent.id
                  ? `${darkMode ? "bg-indigo-600 text-white" : "bg-slate-100 text-indigo-600"} shadow-sm`
                  : `${darkMode ? "text-slate-400 hover:text-slate-200" : "text-slate-500 hover:text-slate-800"}`
              }`}
            >
              {agent.id.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* Selected Agent Header */}
      <div className={`px-4 py-3 border-b flex items-center justify-between ${darkMode ? "bg-[#1B2942]/40 border-[#1E293B]" : "bg-slate-50/50 border-slate-100"}`}>
        <div>
          <h3 className="text-sm font-bold flex items-center space-x-1.5">
            <span className={`w-2 h-2 rounded-full ${activeAgentId === "orchestrator" ? "bg-violet-500" : activeAgentId === "gst" ? "bg-emerald-500" : "bg-blue-500"}`}></span>
            <span>{activeAgent.name}</span>
          </h3>
          <p className="text-[10px] text-slate-500 font-medium tracking-tight">
            {activeAgent.subtitle} • {activeAgent.description}
          </p>
        </div>
        <Sparkles className="w-4 h-4 text-indigo-400 opacity-60" />
      </div>

      {/* Messages chat area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {activeMessages.map((msg) => (
          <div
            key={msg.id}
            className={`flex flex-col max-w-[85%] ${msg.sender === "user" ? "ml-auto items-end" : "mr-auto items-start"}`}
          >
            <div className={`flex items-center space-x-1 text-[10px] text-slate-500 mb-1 font-mono`}>
              {msg.sender === "user" ? (
                <>
                  <span>You</span>
                  <User className="w-3 h-3 text-slate-400" />
                </>
              ) : (
                <>
                  <Bot className={`w-3 h-3 ${activeAgent.textColor}`} />
                  <span>{activeAgent.name}</span>
                </>
              )}
              <span>•</span>
              <span>{msg.timestamp}</span>
            </div>

            <div
              className={`p-3 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                msg.sender === "user"
                  ? `${darkMode ? "bg-indigo-600 text-white rounded-tr-none" : "bg-indigo-50 text-indigo-950 rounded-tr-none border border-indigo-100"}`
                  : `${darkMode ? "bg-[#1E293B] text-slate-200 rounded-tl-none border border-slate-800" : "bg-slate-100 text-slate-800 rounded-tl-none"}`
              }`}
            >
              {msg.text.includes("[SIMULATED") ? (
                <div className="space-y-1.5">
                  <span className="inline-block px-1.5 py-0.5 rounded text-[9px] font-bold uppercase bg-amber-500/10 text-amber-500 border border-amber-500/20 font-mono">
                    Simulation Mode
                  </span>
                  <p>{msg.text.replace("[SIMULATED - NO API KEY] ", "")}</p>
                </div>
              ) : (
                msg.text
              )}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex items-center space-x-2 text-xs text-slate-400 font-mono p-2 bg-slate-500/5 rounded-xl border border-slate-500/5 max-w-max">
            <RefreshCw className="w-3.5 h-3.5 animate-spin text-indigo-500" />
            <span>{activeAgent.name} is compiling alternate data...</span>
          </div>
        )}

        {errorMsg && (
          <div className="flex items-center space-x-2 text-xs text-rose-500 bg-rose-500/10 border border-rose-500/20 p-3 rounded-xl">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Questions Area */}
      <div className={`p-3 border-t ${darkMode ? "bg-[#182338]/30 border-[#1E293B]" : "bg-slate-50/50 border-slate-100"}`}>
        <p className="text-[10px] text-slate-500 font-mono font-bold tracking-wider uppercase mb-2">
          Suggested Queries for {activeAgentId.toUpperCase()} Agent:
        </p>
        <div className="flex flex-col gap-1.5">
          {activeAgent.questions.map((q, idx) => (
            <button
              key={idx}
              onClick={() => handleSendMessage(q)}
              className={`p-2 rounded-lg text-left text-xs transition-all ${
                darkMode
                  ? "bg-[#1E293B] text-slate-300 hover:bg-slate-800 border border-slate-800/80 hover:text-white"
                  : "bg-white text-slate-700 hover:bg-slate-50 border border-slate-200 hover:text-indigo-600"
              }`}
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      {/* Chat input form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSendMessage(inputValue);
        }}
        className={`p-3 border-t flex space-x-2 ${darkMode ? "bg-[#151F32] border-[#1E293B]" : "bg-white border-slate-200"}`}
      >
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder={`Query ${activeAgent.name}...`}
          disabled={loading}
          className={`flex-1 px-4 py-2 text-xs sm:text-sm rounded-xl border outline-none transition-all ${
            darkMode
              ? "bg-[#1E293B] border-slate-800 text-white focus:border-indigo-500"
              : "bg-slate-50 border-slate-200 text-slate-900 focus:border-indigo-500"
          }`}
        />
        <button
          type="submit"
          disabled={loading || !inputValue.trim()}
          className="p-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white transition-all shadow-md flex items-center justify-center"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}
