import React from "react";
import { DEMO_USERS } from "../data";
import { UserProfile, AppRole } from "../types";
import { ShieldCheck, User, Landmark, Users, Eye, HelpCircle } from "lucide-react";

interface LoginScreenProps {
  onLogin: (user: UserProfile) => void;
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
}

export default function LoginScreen({ onLogin, darkMode, setDarkMode }: LoginScreenProps) {
  const getRoleIcon = (role: AppRole) => {
    switch (role) {
      case "borrower":
        return <User className="w-5 h-5 text-emerald-500" />;
      case "underwriter":
        return <ShieldCheck className="w-5 h-5 text-indigo-500" />;
      case "rm":
        return <Users className="w-5 h-5 text-cyan-500" />;
      case "cro":
        return <Landmark className="w-5 h-5 text-amber-500" />;
    }
  };

  const getRoleDescription = (role: AppRole) => {
    switch (role) {
      case "borrower":
        return "Connect alternate transaction streams (GST, AA, UPI, EPFO), view your real-time score card, check matched offers, and consult with score nudgers.";
      case "underwriter":
        return "Evaluate borrowers using the multi-agent decision fabric, adjust line limits, and use the AI Underwriter Co-Pilot to generate ready credit appraisal memos.";
      case "rm":
        return "Onboard new MSMEs on-field, assist them through secure data consent flows, and monitor local application pipelines and statuses.";
      case "cro":
        return "Monitor macro portfolio metrics, sectoral concentrations, manage early warning triggers (EWS), and customize slide-deck markdown resources.";
    }
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? "bg-[#0B0F19] text-[#F1F5F9]" : "bg-[#F8FAFC] text-[#0F172A]"} flex flex-col justify-between p-6 sm:p-12`}>
      {/* Header */}
      <header className="flex justify-between items-center max-w-7xl w-full mx-auto">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-emerald-500 to-amber-500 p-0.5 shadow-lg flex items-center justify-center">
            <div className={`w-full h-full rounded-[10px] flex items-center justify-center font-bold text-lg ${darkMode ? "bg-[#151F32]" : "bg-white"}`}>
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 via-emerald-500 to-amber-500">A</span>
            </div>
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight">Aarohan AI</h1>
            <p className="text-xs text-gray-500 font-mono">MSME Credit Intelligence</p>
          </div>
        </div>

        <button
          onClick={() => setDarkMode(!darkMode)}
          className={`p-2 rounded-xl border transition-all ${darkMode ? "bg-[#151F32] border-[#1E293B] hover:bg-[#1E293B]" : "bg-white border-slate-200 hover:bg-slate-100"} shadow-sm text-sm font-medium flex items-center space-x-2`}
        >
          {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
        </button>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl w-full mx-auto my-12 text-center flex-1 flex flex-col justify-center">
        <div className="mb-10">
          <span className="px-4 py-1.5 rounded-full text-xs font-semibold font-mono tracking-wider uppercase bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
            Multi-Agent Alternate-Data Platform
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight mt-4 max-w-2xl mx-auto leading-tight">
            Bridging the MSME Credit Gap with alternate Data
          </h2>
          <p className="text-gray-500 mt-4 max-w-xl mx-auto text-sm sm:text-base">
            Evaluate credit-invisible New-to-Credit (NTC) and New-to-Bank (NTB) micro-enterprises securely using GST, Account Aggregator (AA), UPI, and EPFO.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left max-w-4xl mx-auto">
          {DEMO_USERS.map((user) => (
            <div
              key={user.role}
              onClick={() => onLogin(user)}
              className={`p-6 rounded-2xl border transition-all cursor-pointer group flex flex-col justify-between ${
                darkMode
                  ? "bg-[#151F32] border-[#1E293B] hover:border-indigo-500/40 hover:shadow-indigo-950/20"
                  : "bg-white border-slate-200 hover:border-indigo-500/30 hover:shadow-slate-200/50"
              } hover:shadow-xl`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-2.5 rounded-xl ${darkMode ? "bg-slate-800" : "bg-slate-100"}`}>
                    {getRoleIcon(user.role)}
                  </div>
                  <span className="text-xs font-mono font-bold tracking-wider uppercase text-slate-500 group-hover:text-indigo-500 transition-colors">
                    Explore UX →
                  </span>
                </div>

                <div className="flex items-center space-x-3 mb-3">
                  <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full border border-indigo-500/30 object-cover" />
                  <div>
                    <h3 className="font-bold text-lg leading-tight group-hover:text-indigo-500 transition-colors">
                      {user.name}
                    </h3>
                    <p className="text-xs text-slate-400 font-medium">
                      {user.title} ({user.institution || "Internal"})
                    </p>
                  </div>
                </div>

                <p className={`text-xs sm:text-sm ${darkMode ? "text-slate-400" : "text-slate-600"} leading-relaxed`}>
                  {getRoleDescription(user.role)}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-500/10 flex items-center justify-between text-xs font-mono">
                <span className="text-slate-500">Active Role</span>
                <span className={`px-2.5 py-1 rounded font-bold uppercase ${
                  user.role === "borrower" ? "bg-emerald-500/10 text-emerald-500" :
                  user.role === "underwriter" ? "bg-indigo-500/10 text-indigo-500" :
                  user.role === "rm" ? "bg-cyan-500/10 text-cyan-500" :
                  "bg-amber-500/10 text-amber-500"
                }`}>
                  {user.role}
                </span>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="max-w-7xl w-full mx-auto border-t border-slate-500/10 pt-6 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-500 font-mono">
        <p>© 2026 Aarohan AI Credit Intelligence. All rights reserved.</p>
        <p className="flex items-center space-x-2 mt-4 sm:mt-0">
          <span>RBI Account Aggregator & DPI Compliant</span>
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block animate-pulse"></span>
        </p>
      </footer>
    </div>
  );
}
