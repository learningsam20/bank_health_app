export type AppRole = "borrower" | "underwriter" | "rm" | "cro";

export interface UserProfile {
  name: string;
  role: AppRole;
  avatar: string;
  email: string;
  title: string;
  institution?: string;
}

export interface MsmeProfile {
  id: string;
  name: string;
  sector: string;
  owner: string;
  location: string;
  established: string;
  udyam: string;
  gstin: string;
  requestedAmount: number;
  cashFlowRating: number; // 0-100
  complianceRating: number; // 0-100
  upiRating: number; // 0-100
  workforceRating: number; // 0-100
  fraudRating: number; // 0-100 (high is trust, low is risk)
  status: "ready" | "review" | "approved" | "rejected" | "submitted";
  scoreHistory?: { month: string; score: number }[];
  complianceNotes?: string[];
  recentInflows?: { month: string; inflow: number; outflow: number }[];
  comments?: string;
  finalDecisionMemo?: string;
}

export interface SlideDoc {
  id: string;
  title: string;
  content: string;
}

export interface ChatMessage {
  id: string;
  sender: "user" | "agent";
  agentId: string;
  text: string;
  timestamp: string;
}

export interface ScoreBreakdown {
  cashFlow: number;
  compliance: number;
  upi: number;
  workforce: number;
  forensic: number;
  composite: number;
}
