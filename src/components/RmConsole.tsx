import React, { useState } from "react";
import { UserProfile, MsmeProfile } from "../types";
import { Users, FileInput, Plus, CheckCircle2, ChevronRight, Share2, Landmark } from "lucide-react";

interface RmConsoleProps {
  darkMode: boolean;
  currentUser: UserProfile;
}

const INITIAL_PIPELINE = [
  { id: "PIPE-3021", name: "Balaji Grocery", owner: "Ramesh Patil", amount: 200000, status: "Pending Consent", progress: 25 },
  { id: "PIPE-3022", name: "Om Electricals", owner: "Sanjay Shah", amount: 500000, status: "Fetched (Auditing)", progress: 60 },
  { id: "PIPE-3023", name: "Anand Sweet Home", owner: "Anand Gupta", amount: 400000, status: "Underwriter Review", progress: 85 },
  { id: "PIPE-3024", name: "Royal Hair Salon", owner: "Zuber Qureshi", amount: 150000, status: "Sanctioned (Ready)", progress: 100 }
];

export default function RmConsole({ darkMode, currentUser }: RmConsoleProps) {
  const [pipeline, setPipeline] = useState(INITIAL_PIPELINE);
  
  // Onboarding form states
  const [businessName, setBusinessName] = useState("");
  const [ownerName, setOwnerName] = useState("");
  const [udyam, setUdyam] = useState("");
  const [amount, setAmount] = useState("");
  const [phone, setPhone] = useState("");

  const handleOnboardSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!businessName || !ownerName || !udyam) return;

    const newCase = {
      id: `PIPE-${Math.floor(1000 + Math.random() * 9000)}`,
      name: businessName,
      owner: ownerName,
      amount: parseInt(amount) || 200000,
      status: "Consent Sent",
      progress: 20
    };

    setPipeline([newCase, ...pipeline]);
    setBusinessName("");
    setOwnerName("");
    setUdyam("");
    setAmount("");
    setPhone("");
    alert(`Consent request successfully dispatched to ${newCase.name} via SMS and Account Aggregator!`);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Onboarding Form */}
      <div className={`lg:col-span-2 p-6 rounded-2xl border ${darkMode ? "bg-[#151F32] border-[#1E293B]" : "bg-white border-slate-200"} shadow-sm`}>
        <div className="flex items-center space-x-2 border-b border-slate-500/10 pb-4 mb-4">
          <FileInput className="w-5 h-5 text-indigo-500" />
          <div>
            <h2 className="text-lg font-bold">Onboard New Micro-Merchant</h2>
            <p className="text-xs text-slate-500">Initiate alternate-data consent links directly on the field.</p>
          </div>
        </div>

        <form onSubmit={handleOnboardSubmit} className="space-y-4 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="font-bold text-slate-400 uppercase font-mono">Business Registered Name</label>
              <input
                type="text"
                required
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                placeholder="e.g. Balaji Stores"
                className={`w-full p-2.5 rounded-xl border outline-none focus:border-indigo-500 ${
                  darkMode ? "bg-slate-900 border-slate-800 text-white" : "bg-slate-50 border-slate-200 text-slate-950"
                }`}
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-400 uppercase font-mono">Business Owner Name</label>
              <input
                type="text"
                required
                value={ownerName}
                onChange={(e) => setOwnerName(e.target.value)}
                placeholder="e.g. Ramesh Patil"
                className={`w-full p-2.5 rounded-xl border outline-none focus:border-indigo-500 ${
                  darkMode ? "bg-slate-900 border-slate-800 text-white" : "bg-slate-50 border-slate-200 text-slate-950"
                }`}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="font-bold text-slate-400 uppercase font-mono">Udyam Registration No.</label>
              <input
                type="text"
                required
                value={udyam}
                onChange={(e) => setUdyam(e.target.value)}
                placeholder="e.g. UDYAM-MH-20-XXXXX"
                className={`w-full p-2.5 rounded-xl border outline-none focus:border-indigo-500 ${
                  darkMode ? "bg-slate-900 border-slate-800 text-white" : "bg-slate-50 border-slate-200 text-slate-950"
                }`}
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-400 uppercase font-mono">Mobile Number (AA / UPI Linked)</label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="e.g. +91 98765 43210"
                className={`w-full p-2.5 rounded-xl border outline-none focus:border-indigo-500 ${
                  darkMode ? "bg-slate-900 border-slate-800 text-white" : "bg-slate-50 border-slate-200 text-slate-950"
                }`}
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="font-bold text-slate-400 uppercase font-mono">Requested Overdraft Capital (INR)</label>
            <input
              type="number"
              required
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="e.g. 300000"
              className={`w-full p-2.5 rounded-xl border outline-none focus:border-indigo-500 ${
                darkMode ? "bg-slate-900 border-slate-800 text-white" : "bg-slate-50 border-slate-200 text-slate-950"
              }`}
            />
          </div>

          <div className="p-4 rounded-xl border border-dashed border-slate-500/10 space-y-2">
            <h4 className="font-bold text-[10px] uppercase font-mono tracking-wider text-slate-500">Channels to request consent:</h4>
            <div className="grid grid-cols-2 gap-3 text-[10px] text-slate-400">
              <div className="flex items-center space-x-2">
                <input type="checkbox" defaultChecked disabled className="rounded accent-indigo-600" />
                <span>Account Aggregator (Bank Inflows)</span>
              </div>
              <div className="flex items-center space-x-2">
                <input type="checkbox" defaultChecked disabled className="rounded accent-indigo-600" />
                <span>GSTN Portal (Invoice Ledger)</span>
              </div>
              <div className="flex items-center space-x-2">
                <input type="checkbox" defaultChecked disabled className="rounded accent-indigo-600" />
                <span>UPI Terminals (Velocity)</span>
              </div>
              <div className="flex items-center space-x-2">
                <input type="checkbox" defaultChecked disabled className="rounded accent-indigo-600" />
                <span>EPFO (Payroll stability)</span>
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl text-xs uppercase tracking-wider shadow flex items-center justify-center space-x-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>Send Secure Consent request Link</span>
          </button>
        </form>
      </div>

      {/* Referrals Pipeline */}
      <div className={`p-6 rounded-2xl border ${darkMode ? "bg-[#151F32] border-[#1E293B]" : "bg-white border-slate-200"} shadow-sm`}>
        <div className="flex items-center space-x-2 border-b border-slate-500/10 pb-4 mb-4">
          <Users className="w-5 h-5 text-indigo-500" />
          <div>
            <h2 className="text-base font-bold">Referral Pipelines</h2>
            <p className="text-xs text-slate-500">Track consent processes in real-time.</p>
          </div>
        </div>

        <div className="space-y-4">
          {pipeline.map(item => (
            <div key={item.id} className="space-y-1.5 text-xs">
              <div className="flex justify-between items-center font-medium">
                <div>
                  <h4 className="font-bold">{item.name}</h4>
                  <p className="text-[10px] text-slate-500">{item.owner} • INR {(item.amount / 100000).toFixed(1)}L</p>
                </div>
                <div className="text-right">
                  <span className={`px-2 py-0.5 rounded text-[8px] font-mono font-bold uppercase ${
                    item.progress === 100 ? "bg-emerald-500/10 text-emerald-500" : "bg-indigo-500/10 text-indigo-500"
                  }`}>
                    {item.status}
                  </span>
                </div>
              </div>

              <div className="w-full h-1.5 bg-slate-500/10 rounded-full overflow-hidden">
                <div
                  className={`h-full transition-all duration-300 ${
                    item.progress === 100 ? "bg-emerald-500" : "bg-indigo-600"
                  }`}
                  style={{ width: `${item.progress}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
