import React, { useState } from "react";
import { MsmeProfile, UserProfile } from "../types";
import { Sparkles, Save, ShieldAlert, CheckCircle2, TrendingUp, AlertCircle, RefreshCw, FileText } from "lucide-react";
import AgentChatSidebar from "./AgentChatSidebar";

interface UnderwriterConsoleProps {
  darkMode: boolean;
  currentUser: UserProfile;
  initialProfiles: MsmeProfile[];
}

export default function UnderwriterConsole({ darkMode, currentUser, initialProfiles }: UnderwriterConsoleProps) {
  const [profiles, setProfiles] = useState<MsmeProfile[]>(initialProfiles);
  const [selectedId, setSelectedId] = useState(initialProfiles[0]?.id || "");
  const [draftingMemo, setDraftingMemo] = useState(false);
  const [activeTab, setActiveTab] = useState<"details" | "memo">("details");

  // Credit limits states
  const [approvedLimits, setApprovedLimits] = useState<Record<string, number>>({});
  const [approvedRates, setApprovedRates] = useState<Record<string, number>>({});
  const [customComments, setCustomComments] = useState<Record<string, string>>({});
  const [memos, setMemos] = useState<Record<string, string>>({});

  const activeMsme = profiles.find(p => p.id === selectedId) || profiles[0];

  const currentLimit = approvedLimits[selectedId] || activeMsme?.requestedAmount || 1000000;
  const currentRate = approvedRates[selectedId] || 11.5;
  const currentComment = customComments[selectedId] || "";
  const currentMemo = memos[selectedId] || "";

  const handleLimitChange = (val: number) => {
    setApprovedLimits(prev => ({ ...prev, [selectedId]: val }));
  };

  const handleRateChange = (val: number) => {
    setApprovedRates(prev => ({ ...prev, [selectedId]: val }));
  };

  const handleCommentChange = (val: string) => {
    setCustomComments(prev => ({ ...prev, [selectedId]: val }));
  };

  // Trigger Gemini API to write a comprehensive Credit appraisal memo
  const draftCreditMemo = async () => {
    if (!activeMsme) return;
    setDraftingMemo(true);
    setActiveTab("memo");
    try {
      const res = await fetch("/api/analyze-case", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          msmeName: activeMsme.name,
          sector: activeMsme.sector,
          requestedAmount: activeMsme.requestedAmount,
          cashFlowRating: activeMsme.cashFlowRating,
          complianceRating: activeMsme.complianceRating,
          upiRating: activeMsme.upiRating,
          workforceRating: activeMsme.workforceRating,
          fraudRating: activeMsme.fraudRating,
          customComments: currentComment
        })
      });

      if (!res.ok) throw new Error("Appraisal server responded with error");
      const data = await res.json();
      setMemos(prev => ({ ...prev, [selectedId]: data.memo || "" }));
    } catch (error) {
      console.error(error);
      alert("Error generating memorandum. AI is offline.");
    } finally {
      setDraftingMemo(false);
    }
  };

  // Save Approved Sanction Flow
  const handleApproveSanction = (status: "approved" | "rejected") => {
    if (!activeMsme) return;
    setProfiles(prev =>
      prev.map(p =>
        p.id === selectedId
          ? {
              ...p,
              status,
              requestedAmount: currentLimit,
              finalDecisionMemo: currentMemo || "Approved via automated agent recommendations."
            }
          : p
      )
    );
    alert(`Case ${selectedId} successfully ${status === "approved" ? "Sanctioned & Approved!" : "Rejected."}`);
  };

  // Helper for computing score
  const totalScore = activeMsme
    ? Math.round(
        (activeMsme.cashFlowRating * 0.3) +
        (activeMsme.complianceRating * 0.25) +
        (activeMsme.upiRating * 0.2) +
        (activeMsme.workforceRating * 0.1) +
        (activeMsme.fraudRating * 0.15)
      ) * 10
    : 700;

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
      {/* Pending lists and cases workspace */}
      <div className="xl:col-span-2 space-y-6">
        {/* Cases timeline / cards list */}
        <div className={`p-4 rounded-2xl border flex space-x-3 overflow-x-auto ${darkMode ? "bg-[#151F32] border-[#1E293B]" : "bg-white border-slate-200"}`}>
          {profiles.map(p => {
            const isSelected = p.id === selectedId;
            const itemScore = Math.round(
              (p.cashFlowRating * 0.3) +
              (p.complianceRating * 0.25) +
              (p.upiRating * 0.2) +
              (p.workforceRating * 0.1) +
              (p.fraudRating * 0.15)
            ) * 10;

            return (
              <button
                key={p.id}
                onClick={() => setSelectedId(p.id)}
                className={`flex-shrink-0 text-left p-4 rounded-xl border transition-all w-60 flex flex-col justify-between h-36 ${
                  isSelected
                    ? "border-indigo-600 bg-indigo-600/5 shadow-md"
                    : `${darkMode ? "bg-slate-800/40 border-slate-800 hover:border-slate-700" : "bg-slate-50/50 border-slate-100 hover:border-slate-200"}`
                }`}
              >
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-[9px] font-mono font-bold tracking-tight text-slate-500 uppercase">{p.id}</span>
                    <span className={`px-2 py-0.5 rounded text-[8px] font-bold font-mono tracking-wider uppercase ${
                      p.status === "approved" ? "bg-emerald-500/10 text-emerald-500" :
                      p.status === "rejected" ? "bg-rose-500/10 text-rose-500" :
                      "bg-amber-500/10 text-amber-500 animate-pulse"
                    }`}>
                      {p.status}
                    </span>
                  </div>
                  <h3 className="font-bold text-sm truncate">{p.name}</h3>
                  <p className="text-[10px] text-slate-500 font-medium truncate">{p.sector}</p>
                </div>

                <div className="flex justify-between items-end border-t border-slate-500/5 pt-2">
                  <div>
                    <p className="text-[9px] text-slate-500 font-mono">REQUESTED LIMIT</p>
                    <p className="text-xs font-mono font-bold">₹{(p.requestedAmount / 100000).toFixed(1)}L</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[9px] text-slate-500 font-mono">HEALTH SCORE</p>
                    <p className={`text-sm font-bold ${itemScore >= 800 ? "text-emerald-500" : itemScore >= 700 ? "text-indigo-400" : "text-amber-500"}`}>
                      {itemScore}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected File Audit Details Workspace */}
        {activeMsme && (
          <div className={`p-6 rounded-2xl border ${darkMode ? "bg-[#151F32] border-[#1E293B]" : "bg-white border-slate-200"} shadow-sm`}>
            {/* Auditing Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-slate-500/10 pb-4 mb-4 gap-4">
              <div>
                <span className="text-[10px] font-mono font-bold tracking-wider uppercase text-slate-500">Underwriting Appraisal File</span>
                <h2 className="text-xl font-extrabold mt-1">{activeMsme.name}</h2>
                <p className="text-xs text-slate-500 font-medium">{activeMsme.sector} • {activeMsme.location}</p>
              </div>

              <div className="flex items-center space-x-3">
                <div className="text-right">
                  <span className="text-[9px] text-slate-500 font-mono">CREDIT GRADE</span>
                  <div className="text-lg font-bold text-indigo-400">A- (Prime)</div>
                </div>
                <div className={`p-3 rounded-xl flex flex-col items-center justify-center ${darkMode ? "bg-slate-800" : "bg-slate-50"}`}>
                  <span className="text-[9px] text-slate-500 font-mono font-bold">AAROHAN SCORE</span>
                  <span className="text-xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 via-emerald-500 to-amber-500">
                    {totalScore}
                  </span>
                </div>
              </div>
            </div>

            {/* Audit navigation tabs */}
            <div className="flex space-x-4 border-b border-slate-500/10 pb-3 mb-6">
              <button
                onClick={() => setActiveTab("details")}
                className={`text-xs font-bold tracking-wide uppercase transition-all pb-1.5 border-b-2 ${
                  activeTab === "details"
                    ? "border-indigo-600 text-indigo-500"
                    : "border-transparent text-slate-400 hover:text-slate-200"
                }`}
              >
                1. Appraisal Metrics
              </button>
              <button
                onClick={() => setActiveTab("memo")}
                className={`text-xs font-bold tracking-wide uppercase transition-all pb-1.5 border-b-2 flex items-center space-x-1.5 ${
                  activeTab === "memo"
                    ? "border-indigo-600 text-indigo-500"
                    : "border-transparent text-slate-400 hover:text-slate-200"
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>2. AI Underwriter Co-Pilot</span>
              </button>
            </div>

            {/* Workspace tabs viewports */}
            {activeTab === "details" ? (
              <div className="space-y-6">
                {/* Visual scorecard breakdown metrics */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4">
                  <div className={`p-4 rounded-xl border ${darkMode ? "bg-slate-800/20 border-slate-800" : "bg-slate-50 border-slate-100"}`}>
                    <span className="text-[10px] font-mono text-slate-500">CASH FLOW</span>
                    <p className="text-xl font-bold mt-1 text-emerald-400">{activeMsme.cashFlowRating}/100</p>
                    <p className="text-[9px] text-slate-500 mt-1">Ledger stability</p>
                  </div>
                  <div className={`p-4 rounded-xl border ${darkMode ? "bg-slate-800/20 border-slate-800" : "bg-slate-50 border-slate-100"}`}>
                    <span className="text-[10px] font-mono text-slate-500">COMPLIANCE</span>
                    <p className="text-xl font-bold mt-1 text-emerald-400">{activeMsme.complianceRating}/100</p>
                    <p className="text-[9px] text-slate-500 mt-1">GST return regular</p>
                  </div>
                  <div className={`p-4 rounded-xl border ${darkMode ? "bg-slate-800/20 border-slate-800" : "bg-slate-50 border-slate-100"}`}>
                    <span className="text-[10px] font-mono text-slate-500">UPI TERMINAL</span>
                    <p className="text-xl font-bold mt-1 text-emerald-400">{activeMsme.upiRating}/100</p>
                    <p className="text-[9px] text-slate-500 mt-1">Receipt velocity</p>
                  </div>
                  <div className={`p-4 rounded-xl border ${darkMode ? "bg-slate-800/20 border-slate-800" : "bg-slate-50 border-slate-100"}`}>
                    <span className="text-[10px] font-mono text-slate-500">WORKFORCE</span>
                    <p className="text-xl font-bold mt-1 text-emerald-400">{activeMsme.workforceRating}/100</p>
                    <p className="text-[9px] text-slate-500 mt-1">EPFO Headcount</p>
                  </div>
                  <div className={`p-4 rounded-xl border ${darkMode ? "bg-slate-800/20 border-slate-800" : "bg-slate-50 border-slate-100"}`}>
                    <span className="text-[10px] font-mono text-slate-500">FORENSICS</span>
                    <p className="text-xl font-bold mt-1 text-emerald-400">{activeMsme.fraudRating}/100</p>
                    <p className="text-[9px] text-slate-500 mt-1">Graph trade check</p>
                  </div>
                </div>

                {/* Sub-component: Compliance Audit timeline */}
                <div className={`p-5 rounded-xl border ${darkMode ? "bg-slate-800/20 border-slate-800" : "bg-slate-50/50 border-slate-100"}`}>
                  <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 mb-3 flex items-center space-x-1.5">
                    <ShieldAlert className="w-4 h-4 text-emerald-500" />
                    <span>DPI Data Extraction summaries (Consented AA)</span>
                  </h3>
                  <ul className="space-y-2 text-xs text-slate-400">
                    {activeMsme.complianceNotes?.map((note, idx) => (
                      <li key={idx} className="flex space-x-2.5 items-start">
                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-1.5 flex-shrink-0" />
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Limit Slider controls */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Credit slider limits */}
                  <div className="space-y-4">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-bold text-slate-400 uppercase">Sanction limit (INR)</span>
                      <span className="font-mono font-bold text-indigo-400">INR {currentLimit.toLocaleString()}</span>
                    </div>
                    <input
                      type="range"
                      min={100000}
                      max={3000000}
                      step={50000}
                      value={currentLimit}
                      onChange={(e) => handleLimitChange(parseInt(e.target.value))}
                      className="w-full h-1 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                    />
                    <div className="flex justify-between text-[10px] font-mono text-slate-500">
                      <span>INR 1L</span>
                      <span>INR 30L Max (Policy)</span>
                    </div>
                  </div>

                  {/* Pricing Rate slider */}
                  <div className="space-y-4">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-bold text-slate-400 uppercase">Risk Premium rate</span>
                      <span className="font-mono font-bold text-indigo-400">{currentRate.toFixed(2)}% APR</span>
                    </div>
                    <input
                      type="range"
                      min={8.0}
                      max={18.0}
                      step={0.25}
                      value={currentRate}
                      onChange={(e) => handleRateChange(parseFloat(e.target.value))}
                      className="w-full h-1 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                    />
                    <div className="flex justify-between text-[10px] font-mono text-slate-500">
                      <span>8.0% Floor</span>
                      <span>18.0% Policy Cap</span>
                    </div>
                  </div>
                </div>

                {/* Additional Underwriting Remarks */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase font-mono">Underwriter Custom Observations</label>
                  <textarea
                    value={currentComment}
                    onChange={(e) => handleCommentChange(e.target.value)}
                    placeholder="Enter manual remarks regarding market cyclicality, counterparty checks, or specific loan conditions..."
                    className={`w-full h-20 p-3 rounded-xl border text-xs outline-none focus:border-indigo-500 ${
                      darkMode ? "bg-slate-900 border-slate-800 text-slate-300" : "bg-slate-50 border-slate-200 text-slate-900"
                    }`}
                  />
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={draftCreditMemo}
                    className="flex-1 py-2.5 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white rounded-xl text-xs font-bold uppercase tracking-wider shadow transition-all flex items-center justify-center space-x-2"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Draft Credit appraisal Memorandum (AI)</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold font-mono text-slate-500">Sanction Memo Writer</span>
                  <button
                    onClick={draftCreditMemo}
                    className="px-3 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-[10px] font-mono font-bold flex items-center space-x-1"
                  >
                    <RefreshCw className="w-3 h-3 animate-spin" />
                    <span>Regenerate Note</span>
                  </button>
                </div>

                {draftingMemo ? (
                  <div className="flex flex-col items-center justify-center p-12 border border-dashed border-slate-800 rounded-xl space-y-3 bg-[#0B0F19]">
                    <RefreshCw className="w-8 h-8 animate-spin text-indigo-500" />
                    <p className="text-xs text-slate-400 font-mono">Generating formal bank appraisal document via Gemini...</p>
                  </div>
                ) : currentMemo ? (
                  <div className="space-y-4">
                    <textarea
                      value={currentMemo}
                      onChange={(e) => setMemos(prev => ({ ...prev, [selectedId]: e.target.value }))}
                      className="w-full h-[320px] p-4 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 font-mono text-xs sm:text-sm outline-none focus:border-indigo-500 resize-none"
                    />
                    <div className="flex gap-4 border-t border-slate-500/10 pt-4">
                      <button
                        onClick={() => handleApproveSanction("approved")}
                        className="flex-1 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold uppercase tracking-wider shadow flex items-center justify-center space-x-1.5"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Sanction Approved limit</span>
                      </button>
                      <button
                        onClick={() => handleApproveSanction("rejected")}
                        className="py-2.5 px-6 bg-rose-600/10 text-rose-500 hover:bg-rose-500/20 border border-rose-500/20 rounded-xl text-xs font-bold uppercase tracking-wider"
                      >
                        Reject File
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center p-12 border border-dashed border-slate-800 rounded-xl space-y-3 bg-[#0B0F19]">
                    <FileText className="w-8 h-8 text-slate-600" />
                    <p className="text-xs text-slate-400">No sanction memorandum draft. Click the button below to generate one automatically using Gemini AI.</p>
                    <button
                      onClick={draftCreditMemo}
                      className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-lg shadow"
                    >
                      Draft Appraisal Memo
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Underwriter multi-agent chat interface */}
      <div className="h-[600px] xl:h-auto">
        <AgentChatSidebar
          darkMode={darkMode}
          activeMsme={{
            name: activeMsme?.name || "",
            sector: activeMsme?.sector || "",
            id: activeMsme?.id || "",
            cashFlowRating: activeMsme?.cashFlowRating || 70,
            complianceRating: activeMsme?.complianceRating || 70,
            upiRating: activeMsme?.upiRating || 70,
            workforceRating: activeMsme?.workforceRating || 70,
            fraudRating: activeMsme?.fraudRating || 70
          }}
        />
      </div>
    </div>
  );
}
