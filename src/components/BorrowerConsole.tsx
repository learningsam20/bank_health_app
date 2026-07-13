import React, { useState } from "react";
import { MsmeProfile, UserProfile } from "../types";
import { CheckCircle2, AlertTriangle, ShieldCheck, Landmark, ArrowUpRight, Award, Zap, HelpCircle } from "lucide-react";
import AgentChatSidebar from "./AgentChatSidebar";

interface BorrowerConsoleProps {
  darkMode: boolean;
  currentUser: UserProfile;
  initialProfile: MsmeProfile;
}

export default function BorrowerConsole({ darkMode, currentUser, initialProfile }: BorrowerConsoleProps) {
  const [profile, setProfile] = useState<MsmeProfile>(initialProfile);
  const [connectedSources, setConnectedSources] = useState({
    bank: true,
    gst: false,
    upi: false,
    epfo: false
  });
  const [connecting, setConnecting] = useState<string | null>(null);
  const [computationStarted, setComputationStarted] = useState(false);
  const [computationProgress, setComputationProgress] = useState(0);

  const handleConnectSource = (source: "bank" | "gst" | "upi" | "epfo") => {
    setConnecting(source);
    setTimeout(() => {
      setConnectedSources(prev => ({ ...prev, [source]: true }));
      setConnecting(null);
    }, 1500);
  };

  const startComputation = () => {
    setComputationStarted(true);
    setComputationProgress(10);
    const interval = setInterval(() => {
      setComputationProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          // Compute a rich final state based on completed feeds
          const compRating = connectedSources.gst ? 92 : 0;
          const upiRating = connectedSources.upi ? 79 : 0;
          const workforceRating = connectedSources.epfo ? 74 : 0;
          const scoreBoost = Math.round((compRating + upiRating + workforceRating) / 3.5);

          setProfile(prevProfile => ({
            ...prevProfile,
            complianceRating: connectedSources.gst ? 92 : 30,
            upiRating: connectedSources.upi ? 79 : 15,
            workforceRating: connectedSources.epfo ? 74 : 10,
            status: "ready"
          }));
          return 100;
        }
        return prev + 15;
      });
    }, 300);
  };

  const getSourceIcon = (source: string) => {
    switch (source) {
      case "bank": return <Landmark className="w-5 h-5 text-blue-500" />;
      case "gst": return <ShieldCheck className="w-5 h-5 text-emerald-500" />;
      case "upi": return <Zap className="w-5 h-5 text-purple-500" />;
      case "epfo": return <Award className="w-5 h-5 text-indigo-500" />;
    }
  };

  // Score breakdown calculations
  const totalScore = Math.round(
    (profile.cashFlowRating * 0.3) +
    (profile.complianceRating * 0.25) +
    (profile.upiRating * 0.2) +
    (profile.workforceRating * 0.1) +
    (profile.fraudRating * 0.15)
  ) * 10;

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
      {/* MSME Borrower Ingestion Portal & Score Display */}
      <div className="xl:col-span-2 space-y-6">
        {/* Onboarding card */}
        <div className={`p-6 rounded-2xl border ${darkMode ? "bg-[#151F32] border-[#1E293B]" : "bg-white border-slate-200"} shadow-sm`}>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-slate-500/10 pb-4 mb-4 gap-4">
            <div>
              <span className="text-[10px] font-mono font-bold tracking-wider uppercase text-slate-500">MSME Applicant Console</span>
              <h2 className="text-xl font-extrabold mt-1">{profile.name}</h2>
              <p className="text-xs text-slate-500 font-medium">{profile.sector} • {profile.location}</p>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-xs text-slate-500 font-mono">Udyam No:</span>
              <span className={`px-2.5 py-1 rounded text-xs font-mono font-bold ${darkMode ? "bg-slate-800 text-slate-300" : "bg-slate-100 text-slate-700"}`}>
                {profile.udyam}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Connected data source triggers */}
            <div className="space-y-4">
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 flex items-center space-x-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                <span>Connect Alternate Data (Consent RBI-AA)</span>
              </h3>
              
              <div className="space-y-3">
                {Object.keys(connectedSources).map((src) => {
                  const key = src as "bank" | "gst" | "upi" | "epfo";
                  const connected = connectedSources[key];
                  const label = key === "bank" ? "Bank Statements via AA Network" :
                                key === "gst" ? "Tax Sales Returns via GSTN API" :
                                key === "upi" ? "Terminal Settlements via UPI QR" :
                                "Workforce & Headcount via EPFO";

                  return (
                    <div
                      key={key}
                      className={`p-3 rounded-xl border flex items-center justify-between transition-all ${
                        connected
                          ? `${darkMode ? "bg-slate-800/40 border-slate-700/50" : "bg-slate-50/50 border-slate-100"}`
                          : `${darkMode ? "bg-transparent border-slate-800" : "bg-transparent border-slate-200"}`
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <div className={`p-2 rounded-lg ${darkMode ? "bg-slate-800" : "bg-slate-100"}`}>
                          {getSourceIcon(key)}
                        </div>
                        <div>
                          <p className="text-xs font-semibold">{label}</p>
                          <p className="text-[10px] text-slate-500">Secure consent encryption in transit</p>
                        </div>
                      </div>

                      {connected ? (
                        <span className="flex items-center space-x-1 text-[10px] font-mono text-emerald-500 font-bold bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                          <CheckCircle2 className="w-3 h-3" />
                          <span>Connected</span>
                        </span>
                      ) : (
                        <button
                          onClick={() => handleConnectSource(key)}
                          disabled={connecting !== null}
                          className={`px-3 py-1 rounded text-xs font-bold font-mono transition-all ${
                            connecting === key
                              ? "bg-amber-600/10 text-amber-500 border border-amber-600/20 animate-pulse"
                              : "bg-indigo-600 hover:bg-indigo-500 text-white shadow"
                          }`}
                        >
                          {connecting === key ? "Auditing..." : "Connect"}
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="pt-4 border-t border-slate-500/10">
                <button
                  onClick={startComputation}
                  disabled={computationStarted || !connectedSources.bank}
                  className="w-full py-2.5 bg-gradient-to-r from-emerald-600 to-indigo-600 hover:from-emerald-500 hover:to-indigo-500 text-white rounded-xl text-xs font-bold tracking-wider uppercase shadow-md transition-all disabled:opacity-40"
                >
                  {computationStarted ? "Processing Score Card..." : "Compute Financial Health Score"}
                </button>
              </div>

              {computationStarted && computationProgress < 100 && (
                <div className="space-y-1">
                  <div className="flex justify-between text-[10px] font-mono text-slate-400">
                    <span>Synthesizing Alternate Signals...</span>
                    <span>{computationProgress}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-emerald-500 to-indigo-500 transition-all duration-300"
                      style={{ width: `${computationProgress}%` }}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Profile Health Metrics display */}
            <div className={`p-5 rounded-2xl border flex flex-col justify-between ${darkMode ? "bg-slate-800/20 border-slate-800" : "bg-slate-50/50 border-slate-100"}`}>
              <div className="text-center py-4">
                <span className="text-[10px] font-mono font-bold tracking-wider uppercase text-slate-500">
                  Financial Health Score
                </span>
                <div className="relative inline-block mt-3">
                  <div className="text-5xl sm:text-6xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 via-emerald-500 to-amber-500">
                    {totalScore}
                  </div>
                  <div className="text-[10px] text-slate-400 font-mono mt-1">
                    Out of 1000 • Grade A- (Prime)
                  </div>
                </div>
              </div>

              <div className="space-y-2.5 pt-4 border-t border-slate-500/10 text-xs">
                <div className="flex justify-between items-center">
                  <span className="text-slate-400">Cash Flow Strength</span>
                  <span className="font-mono font-bold text-emerald-400">{profile.cashFlowRating}/100</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-400">GST Compliance index</span>
                  <span className="font-mono font-bold text-emerald-400">{profile.complianceRating}/100</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-400">UPI Terminal Velocity</span>
                  <span className="font-mono font-bold text-emerald-400">{profile.upiRating}/100</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-400">Workforce Stability</span>
                  <span className="font-mono font-bold text-emerald-400">{profile.workforceRating}/100</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-400">Forensic Trust rating</span>
                  <span className="font-mono font-bold text-emerald-400">{profile.fraudRating}/100</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic score nudges and offers */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Matched Lender Offers */}
          <div className={`p-6 rounded-2xl border ${darkMode ? "bg-[#151F32] border-[#1E293B]" : "bg-white border-slate-200"} shadow-sm`}>
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 mb-4 flex items-center space-x-1.5">
              <Landmark className="w-4 h-4 text-indigo-500" />
              <span>Matched Bank credit Offers</span>
            </h3>

            {totalScore < 500 ? (
              <div className="flex flex-col items-center justify-center p-8 text-center border-2 border-dashed border-slate-500/10 rounded-xl">
                <AlertTriangle className="w-8 h-8 text-amber-500 mb-2" />
                <p className="text-xs font-semibold">Limited Offers Available</p>
                <p className="text-[10px] text-slate-500 mt-1 max-w-[200px]">
                  Connect your GST and UPI terminals to verify your monthly cash velocity and unlock up to INR 15L limits.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                <div className={`p-4 rounded-xl border flex items-center justify-between ${darkMode ? "bg-[#1B2942]/20 border-[#1E293B]" : "bg-slate-50/50 border-slate-200"}`}>
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="text-xs font-bold text-indigo-400 font-mono">Pragati Overdraft limit</span>
                      <span className="px-1.5 py-0.5 rounded text-[8px] font-bold uppercase bg-indigo-500/10 text-indigo-500 border border-indigo-500/20 font-mono">Prime</span>
                    </div>
                    <p className="text-xl font-extrabold mt-1">₹12,00,000</p>
                    <p className="text-[10px] text-slate-500 mt-0.5">Rate: 11.25% • No Physical Collateral</p>
                  </div>
                  <button className="p-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg shadow-sm">
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>

                <div className={`p-4 rounded-xl border flex items-center justify-between ${darkMode ? "bg-slate-800/20 border-slate-800" : "bg-slate-50/50 border-slate-200"}`}>
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="text-xs font-bold text-slate-400 font-mono">OCEN Instant WC</span>
                      <span className="px-1.5 py-0.5 rounded text-[8px] font-bold uppercase bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 font-mono">Cash Flow</span>
                    </div>
                    <p className="text-xl font-extrabold mt-1">₹8,50,000</p>
                    <p className="text-[10px] text-slate-500 mt-0.5">Rate: 12.00% • 6 Months Flexible Tenor</p>
                  </div>
                  <button className="p-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg shadow-sm">
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Actionable Score Nudges */}
          <div className={`p-6 rounded-2xl border ${darkMode ? "bg-[#151F32] border-[#1E293B]" : "bg-white border-slate-200"} shadow-sm`}>
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 mb-4 flex items-center space-x-1.5">
              <Award className="w-4 h-4 text-emerald-500" />
              <span>Aarohan Credit Score Nudges</span>
            </h3>

            <div className="space-y-3 text-xs">
              <div className="flex space-x-2.5 items-start">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-1.5 flex-shrink-0" />
                <div>
                  <p className="font-bold">Avoid late GSTR filings</p>
                  <p className="text-[10px] text-slate-500 mt-0.5">
                    Filing GSTR-3B by the 18th of next month can boost your compliance rating from 92 to 95 and trigger an automatic rate drop of 0.25%.
                  </p>
                </div>
              </div>

              <div className="flex space-x-2.5 items-start">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-1.5 flex-shrink-0" />
                <div>
                  <p className="font-bold">Diversify your QR transactions</p>
                  <p className="text-[10px] text-slate-500 mt-0.5">
                    Expanding your UPI terminal code to cover multiple mobile networks will help verify buyer density and raise terminal score by +5 pts.
                  </p>
                </div>
              </div>

              <div className="flex space-x-2.5 items-start">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-1.5 flex-shrink-0" />
                <div>
                  <p className="font-bold">Sync your EPFO payroll records</p>
                  <p className="text-[10px] text-slate-500 mt-0.5">
                    If you have more than 5 registered employees, syncing your EPFO payroll stability index adds +20 points to your operations score.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Multi-Agent Consulting Chat sidebar */}
      <div className="h-[600px] xl:h-auto">
        <AgentChatSidebar
          darkMode={darkMode}
          activeMsme={{
            name: profile.name,
            sector: profile.sector,
            id: profile.id,
            cashFlowRating: profile.cashFlowRating,
            complianceRating: profile.complianceRating,
            upiRating: profile.upiRating,
            workforceRating: profile.workforceRating,
            fraudRating: profile.fraudRating
          }}
        />
      </div>
    </div>
  );
}
