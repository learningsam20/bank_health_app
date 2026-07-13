import React, { useState } from "react";
import { UserProfile, MsmeProfile } from "./types";
import { DEMO_USERS, MOCK_MSME_PROFILES } from "./data";
import LoginScreen from "./components/LoginScreen";
import BorrowerConsole from "./components/BorrowerConsole";
import UnderwriterConsole from "./components/UnderwriterConsole";
import RmConsole from "./components/RmConsole";
import CroConsole from "./components/CroConsole";
import DocManager from "./components/DocManager";
import { LogOut, Sun, Moon, Sparkles, BookOpen, User, Landmark, HelpCircle } from "lucide-react";

export default function App() {
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [darkMode, setDarkMode] = useState(true);
  const [activeTab, setActiveTab] = useState<"workspace" | "docs">("workspace");

  const handleLogin = (user: UserProfile) => {
    setCurrentUser(user);
    setActiveTab("workspace");
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  const renderConsoleForRole = () => {
    if (!currentUser) return null;

    switch (currentUser.role) {
      case "borrower":
        return (
          <BorrowerConsole
            darkMode={darkMode}
            currentUser={currentUser}
            initialProfile={MOCK_MSME_PROFILES[0]} // Shree Traders
          />
        );
      case "underwriter":
        return (
          <UnderwriterConsole
            darkMode={darkMode}
            currentUser={currentUser}
            initialProfiles={MOCK_MSME_PROFILES}
          />
        );
      case "rm":
        return (
          <RmConsole
            darkMode={darkMode}
            currentUser={currentUser}
          />
        );
      case "cro":
        return (
          <CroConsole
            darkMode={darkMode}
            currentUser={currentUser}
            onNavigateToDocs={() => setActiveTab("docs")}
          />
        );
      default:
        return null;
    }
  };

  if (!currentUser) {
    return (
      <LoginScreen
        onLogin={handleLogin}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />
    );
  }

  return (
    <div className={`min-h-screen transition-colors duration-300 flex flex-col justify-between ${
      darkMode ? "bg-[#0B0F19] text-[#F1F5F9]" : "bg-[#F8FAFC] text-[#0F172A]"
    }`}>
      {/* Dynamic Header */}
      <header className={`px-6 py-4 border-b ${
        darkMode ? "bg-[#111A2E] border-[#1E293B]" : "bg-white border-slate-200"
      } shadow-sm`}>
        <div className="max-w-7xl w-full mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          
          {/* Platform Identity */}
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 via-emerald-500 to-amber-500 p-0.5 shadow flex items-center justify-center">
              <div className={`w-full h-full rounded-[10px] flex items-center justify-center font-bold text-base ${darkMode ? "bg-[#151F32]" : "bg-white"}`}>
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 via-emerald-500 to-amber-500">A</span>
              </div>
            </div>
            <div>
              <h1 className="text-base font-bold tracking-tight">Aarohan AI</h1>
              <p className="text-[10px] text-slate-500 font-mono">Credit Intelligence Console</p>
            </div>
          </div>

          {/* Tab Navigation Workspace */}
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setActiveTab("workspace")}
              className={`px-4 py-2 rounded-xl text-xs font-bold font-mono tracking-wider uppercase transition-all flex items-center space-x-1.5 ${
                activeTab === "workspace"
                  ? "bg-[#4F46E5] text-white shadow-md"
                  : `${darkMode ? "text-slate-400 hover:text-slate-200" : "text-slate-600 hover:text-slate-900 bg-slate-50"}`
              }`}
            >
              <Landmark className="w-3.5 h-3.5" />
              <span>Credit Console</span>
            </button>

            <button
              onClick={() => setActiveTab("docs")}
              className={`px-4 py-2 rounded-xl text-xs font-bold font-mono tracking-wider uppercase transition-all flex items-center space-x-1.5 ${
                activeTab === "docs"
                  ? "bg-[#4F46E5] text-white shadow-md"
                  : `${darkMode ? "text-slate-400 hover:text-slate-200" : "text-slate-600 hover:text-slate-900 bg-slate-50"}`
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>PPT Deck Builder</span>
            </button>
          </div>

          {/* User Session Indicators */}
          <div className="flex items-center space-x-4 self-stretch md:self-auto justify-between border-t border-slate-500/10 md:border-t-0 pt-4 md:pt-0">
            <div className="flex items-center space-x-2">
              <img src={currentUser.avatar} alt={currentUser.name} className="w-8 h-8 rounded-full border border-indigo-500/30 object-cover" />
              <div>
                <p className="text-xs font-bold">{currentUser.name}</p>
                <p className="text-[10px] text-slate-500 capitalize">{currentUser.role} Account</p>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={() => setDarkMode(!darkMode)}
                className={`p-2 rounded-xl border transition-all ${
                  darkMode ? "bg-slate-800 border-slate-700 text-slate-300" : "bg-slate-50 border-slate-200 text-slate-600"
                }`}
              >
                {darkMode ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
              </button>
              <button
                onClick={handleLogout}
                className="p-2 rounded-xl bg-rose-600/10 hover:bg-rose-600/20 text-rose-500 border border-rose-500/20 transition-all flex items-center space-x-1 text-xs font-bold font-mono"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          </div>

        </div>
      </header>

      {/* Main Workspace Frame */}
      <main className="max-w-7xl w-full mx-auto p-6 sm:p-8 flex-1">
        {activeTab === "workspace" ? (
          <div className="space-y-6">
            <div className="flex justify-between items-center border-b border-slate-500/10 pb-3">
              <div>
                <h2 className="text-xl font-extrabold tracking-tight capitalize">
                  {currentUser.role === "borrower" ? "MSME Capital Dashboard" :
                   currentUser.role === "underwriter" ? "Lender Underwriting Desk" :
                   currentUser.role === "rm" ? "Field Referral Terminal" :
                   "Portfolio Risk Monitor"}
                </h2>
                <p className="text-xs text-slate-500">
                  Alternate-data analysis & credit assessment workspace.
                </p>
              </div>
              <span className={`px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase ${
                currentUser.role === "borrower" ? "bg-emerald-500/10 text-emerald-500" :
                currentUser.role === "underwriter" ? "bg-indigo-500/10 text-indigo-500" :
                currentUser.role === "rm" ? "bg-cyan-500/10 text-cyan-500" :
                "bg-amber-500/10 text-amber-500"
              }`}>
                Role: {currentUser.role}
              </span>
            </div>

            {renderConsoleForRole()}
          </div>
        ) : (
          <DocManager darkMode={darkMode} />
        )}
      </main>

      {/* Footer */}
      <footer className={`px-6 py-4 border-t text-xs text-slate-500 font-mono flex flex-col sm:flex-row justify-between items-center gap-4 ${
        darkMode ? "bg-[#0E1524] border-[#1E293B]" : "bg-slate-50 border-slate-200"
      }`}>
        <p>© 2026 Aarohan AI credit operating system. Multi-Agent Credit Appraisal Platform.</p>
        <p className="flex items-center space-x-2">
          <span>DPI Core Ingestion Sandbox is active</span>
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block animate-pulse"></span>
        </p>
      </footer>
    </div>
  );
}
