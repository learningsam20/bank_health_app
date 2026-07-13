import React, { useState } from "react";
import { UserProfile } from "../types";
import { Landmark, AlertTriangle, ShieldCheck, TrendingUp, Settings, Sliders, Play, FileText, ArrowRight } from "lucide-react";

interface CroConsoleProps {
  darkMode: boolean;
  currentUser: UserProfile;
  onNavigateToDocs: () => void;
}

export default function CroConsole({ darkMode, currentUser, onNavigateToDocs }: CroConsoleProps) {
  // Sandbox parameters
  const [minGstScore, setMinGstScore] = useState(70);
  const [mabFactor, setMabFactor] = useState(1.5);

  // Simulated results based on parameters
  const simApprovalRate = Math.round(88 - (minGstScore - 60) * 1.2);
  const simDefaultRate = (2.8 - (minGstScore - 60) * 0.05 * mabFactor).toFixed(2);

  return (
    <div className="space-y-6">
      {/* Portfolio overview cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className={`p-6 rounded-2xl border ${darkMode ? "bg-[#151F32] border-[#1E293B]" : "bg-white border-slate-200"} shadow-sm`}>
          <span className="text-[10px] font-mono font-bold uppercase text-slate-500">Outstanding Book Size</span>
          <p className="text-2xl sm:text-3xl font-extrabold mt-1 text-indigo-500">₹45.20 Cr</p>
          <div className="flex items-center space-x-1 text-emerald-500 text-[10px] mt-1.5 font-mono">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>+12.4% Quarter-on-Quarter</span>
          </div>
        </div>

        <div className={`p-6 rounded-2xl border ${darkMode ? "bg-[#151F32] border-[#1E293B]" : "bg-white border-slate-200"} shadow-sm`}>
          <span className="text-[10px] font-mono font-bold uppercase text-slate-500">Active Borrowers</span>
          <p className="text-2xl sm:text-3xl font-extrabold mt-1 text-indigo-500">3,420</p>
          <p className="text-[10px] text-slate-500 mt-1.5 font-mono">82% Thin-File / NTC borrowers</p>
        </div>

        <div className={`p-6 rounded-2xl border ${darkMode ? "bg-[#151F32] border-[#1E293B]" : "bg-white border-slate-200"} shadow-sm`}>
          <span className="text-[10px] font-mono font-bold uppercase text-slate-500">Portfolio Avg Score</span>
          <p className="text-2xl sm:text-3xl font-extrabold mt-1 text-emerald-400">774 / 1000</p>
          <p className="text-[10px] text-slate-500 mt-1.5 font-mono">Stable Grade B+ Standard</p>
        </div>

        <div className={`p-6 rounded-2xl border ${darkMode ? "bg-[#151F32] border-[#1E293B]" : "bg-white border-slate-200"} shadow-sm`}>
          <span className="text-[10px] font-mono font-bold uppercase text-slate-500">EWS Alert triggers</span>
          <p className="text-2xl sm:text-3xl font-extrabold mt-1 text-amber-500">14 Active</p>
          <div className="flex items-center space-x-1 text-amber-500 text-[10px] mt-1.5 font-mono">
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>Immediate review warranted</span>
          </div>
        </div>
      </div>

      {/* Main CRO Layout split */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Exposure analysis & Live alarms */}
        <div className="lg:col-span-2 space-y-6">
          {/* Sector Allocation card */}
          <div className={`p-6 rounded-2xl border ${darkMode ? "bg-[#151F32] border-[#1E293B]" : "bg-white border-slate-200"} shadow-sm`}>
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 mb-4">
              Sector Exposure Allocation
            </h3>
            
            <div className="space-y-4">
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between items-center font-medium">
                  <span>FMCG Distribution & Micro-Retail</span>
                  <span className="font-mono font-bold">42% (₹18.98 Cr)</span>
                </div>
                <div className="w-full h-2 bg-slate-500/10 rounded-full overflow-hidden">
                  <div className="h-full bg-indigo-600 rounded-full" style={{ width: "42%" }} />
                </div>
              </div>

              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between items-center font-medium">
                  <span>Light Automotive Manufacturing</span>
                  <span className="font-mono font-bold">30% (₹13.56 Cr)</span>
                </div>
                <div className="w-full h-2 bg-slate-500/10 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 rounded-full" style={{ width: "30%" }} />
                </div>
              </div>

              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between items-center font-medium">
                  <span>Agro-Processing & Agribusiness</span>
                  <span className="font-mono font-bold">28% (₹12.65 Cr)</span>
                </div>
                <div className="w-full h-2 bg-slate-500/10 rounded-full overflow-hidden">
                  <div className="h-full bg-amber-500 rounded-full" style={{ width: "28%" }} />
                </div>
              </div>
            </div>
          </div>

          {/* Early Warning system (EWS) triggers */}
          <div className={`p-6 rounded-2xl border ${darkMode ? "bg-[#151F32] border-[#1E293B]" : "bg-white border-slate-200"} shadow-sm`}>
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 mb-4 flex items-center space-x-1.5">
              <AlertTriangle className="w-4 h-4 text-amber-500 animate-bounce" />
              <span>Early Warning System alerts (EWS)</span>
            </h3>

            <div className="space-y-3">
              <div className={`p-3 rounded-xl border flex items-center justify-between text-xs ${darkMode ? "bg-[#1E293B]/40 border-slate-800" : "bg-slate-50 border-slate-100"}`}>
                <div>
                  <h4 className="font-bold text-slate-200">Sai Fast Foods (Dadar, Mumbai)</h4>
                  <p className="text-[10px] text-slate-500 mt-0.5">UPI Settlement daily inflows drop of 28% across last 14 days.</p>
                </div>
                <span className="px-2 py-0.5 rounded text-[8px] font-bold uppercase bg-amber-500/10 text-amber-500 border border-amber-500/20 font-mono">Medium</span>
              </div>

              <div className={`p-3 rounded-xl border flex items-center justify-between text-xs ${darkMode ? "bg-[#1E293B]/40 border-slate-800" : "bg-slate-50 border-slate-100"}`}>
                <div>
                  <h4 className="font-bold text-slate-200">Vedic Organics (Indore, MP)</h4>
                  <p className="text-[10px] text-slate-500 mt-0.5">GSTR-3B delayed filing spike observed (Delayed by 9 days average).</p>
                </div>
                <span className="px-2 py-0.5 rounded text-[8px] font-bold uppercase bg-rose-500/10 text-rose-500 border border-rose-500/20 font-mono">High</span>
              </div>
            </div>
          </div>
        </div>

        {/* Policy Sandbox Panel */}
        <div className="space-y-6">
          <div className={`p-6 rounded-2xl border ${darkMode ? "bg-[#151F32] border-[#1E293B]" : "bg-white border-slate-200"} shadow-sm`}>
            <div className="flex items-center space-x-2 border-b border-slate-500/10 pb-4 mb-4">
              <Sliders className="w-5 h-5 text-indigo-500" />
              <div>
                <h3 className="font-bold text-sm">Policy Parameter Sandbox</h3>
                <p className="text-[10px] text-slate-500 font-mono">Simulate risk boundaries</p>
              </div>
            </div>

            <div className="space-y-5 text-xs">
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-slate-400">Min GST compliance score</span>
                  <span className="font-mono font-bold text-indigo-400">{minGstScore}</span>
                </div>
                <input
                  type="range"
                  min={50}
                  max={95}
                  value={minGstScore}
                  onChange={(e) => setMinGstScore(parseInt(e.target.value))}
                  className="w-full h-1 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                />
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-slate-400">Average balance multiplier</span>
                  <span className="font-mono font-bold text-indigo-400">{mabFactor.toFixed(1)}x</span>
                </div>
                <input
                  type="range"
                  min={1.0}
                  max={3.0}
                  step={0.1}
                  value={mabFactor}
                  onChange={(e) => setMabFactor(parseFloat(e.target.value))}
                  className="w-full h-1 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                />
              </div>

              <div className="pt-4 border-t border-slate-500/10 space-y-3">
                <div className="flex justify-between items-center text-[10px] font-mono text-slate-500">
                  <span>Simulated Approval Rate</span>
                  <span className="font-bold text-emerald-400">{simApprovalRate}%</span>
                </div>
                <div className="flex justify-between items-center text-[10px] font-mono text-slate-500">
                  <span>Simulated NPA Default Rate</span>
                  <span className="font-bold text-rose-500">{simDefaultRate}%</span>
                </div>
              </div>
            </div>
          </div>

          {/* PPT Pitch deck CTA */}
          <div className="p-6 rounded-2xl bg-gradient-to-tr from-indigo-900 via-indigo-950 to-slate-950 border border-indigo-500/30 shadow-lg text-slate-200">
            <span className="px-2 py-0.5 rounded text-[8px] font-bold uppercase bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 font-mono">
              Presentation Master Deck
            </span>
            <h3 className="text-lg font-extrabold mt-3 leading-tight">Prepare Your Credit Presentation</h3>
            <p className="text-xs text-indigo-200 mt-2 leading-relaxed">
              Open the document manager workspace to review, revise, and download slide markdown codes for your loan presentation PPT!
            </p>
            <button
              onClick={onNavigateToDocs}
              className="mt-4 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 shadow"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Open Document Manager</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
