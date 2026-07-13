import { UserProfile, MsmeProfile } from "./types";

export const DEMO_USERS: UserProfile[] = [
  {
    name: "Vikram Aditya",
    role: "underwriter",
    avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=120",
    email: "v.aditya@pragatibank.com",
    title: "Senior Credit Underwriter",
    institution: "Pragati Bank"
  },
  {
    name: "Rajesh Kumar",
    role: "borrower",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120",
    email: "rajesh@shreetraders.com",
    title: "Founder & Owner, Shree Traders",
    institution: "Shree Traders"
  },
  {
    name: "Neha Sen",
    role: "rm",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=120",
    email: "neha.sen@pragatibank.com",
    title: "MSME Relationship Manager",
    institution: "Pragati Bank"
  },
  {
    name: "Dr. Amit Roy",
    role: "cro",
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=120",
    email: "amit.roy@pragatibank.com",
    title: "Chief Risk Officer",
    institution: "Pragati Bank"
  }
];

export const MOCK_MSME_PROFILES: MsmeProfile[] = [
  {
    id: "MSME-20418",
    name: "Shree Traders",
    sector: "FMCG Distribution",
    owner: "Rajesh Kumar",
    location: "Pune, Maharashtra",
    established: "2018-04-12",
    udyam: "UDYAM-MH-20-0114856",
    gstin: "27AAAAA1111A1Z1",
    requestedAmount: 1500000,
    cashFlowRating: 88,
    complianceRating: 92,
    upiRating: 79,
    workforceRating: 74,
    fraudRating: 86,
    status: "ready",
    comments: "Merchant seeking inventory working capital overdraft to fund festive season inventory cycles.",
    scoreHistory: [
      { month: "Feb", score: 795 },
      { month: "Mar", score: 802 },
      { month: "Apr", score: 805 },
      { month: "May", score: 810 },
      { month: "Jun", score: 808 },
      { month: "Jul", score: 812 }
    ],
    complianceNotes: [
      "All GSTR-1 & GSTR-3B filed within standard grace periods over the last 12 months.",
      "Reconciliation match between GSTR-1 reported turnover and active bank inflows is at a stable 96.8%.",
      "No tax litigation or historical penalty actions listed on the GST portal."
    ],
    recentInflows: [
      { month: "Feb", inflow: 1420000, outflow: 1210000 },
      { month: "Mar", inflow: 1510000, outflow: 1300000 },
      { month: "Apr", inflow: 1620000, outflow: 1350000 },
      { month: "May", inflow: 1580000, outflow: 1290000 },
      { month: "Jun", inflow: 1490000, outflow: 1180000 },
      { month: "Jul", inflow: 1710000, outflow: 1420000 }
    ]
  },
  {
    id: "MSME-11590",
    name: "Apex Auto Parts",
    sector: "Light Automotive Manufacturing",
    owner: "Suresh Narayanan",
    location: "Ambattur, Chennai",
    established: "2014-06-25",
    udyam: "UDYAM-TN-02-0045612",
    gstin: "33BBBBB2222B2Z2",
    requestedAmount: 2500000,
    cashFlowRating: 72,
    complianceRating: 81,
    upiRating: 35,
    workforceRating: 95,
    fraudRating: 90,
    status: "review",
    comments: "Applying for purchase of secondary molding machinery. Thin bureau score but stable 24-staff payroll.",
    scoreHistory: [
      { month: "Feb", score: 745 },
      { month: "Mar", score: 750 },
      { month: "Apr", score: 762 },
      { month: "May", score: 758 },
      { month: "Jun", score: 765 },
      { month: "Jul", score: 768 }
    ],
    complianceNotes: [
      "Delayed GSTR-3B filings observed during March (delayed by 6 days). All other returns completed timely.",
      "Reconciliation check matches invoices at 92.4%.",
      "Firm has active EPFO filings confirming 24 employees with zero payment defaults."
    ],
    recentInflows: [
      { month: "Feb", inflow: 2800000, outflow: 2450000 },
      { month: "Mar", inflow: 2600000, outflow: 2300000 },
      { month: "Apr", inflow: 2950000, outflow: 2500000 },
      { month: "May", inflow: 3100000, outflow: 2700000 },
      { month: "Jun", inflow: 2850000, outflow: 2480000 },
      { month: "Jul", inflow: 3200000, outflow: 2750000 }
    ]
  },
  {
    id: "MSME-33410",
    name: "Vedic Organics",
    sector: "Agro-Processing",
    owner: "Priya Sharma",
    location: "Indore, Madhya Pradesh",
    established: "2020-09-01",
    udyam: "UDYAM-MP-23-0094185",
    gstin: "23CCCCC3333C3Z3",
    requestedAmount: 1800000,
    cashFlowRating: 82,
    complianceRating: 65,
    upiRating: 58,
    workforceRating: 68,
    fraudRating: 62,
    status: "review",
    comments: "Agribusiness buyer concentration risk: top 2 buyers represent 65% of overall sales.",
    scoreHistory: [
      { month: "Feb", score: 692 },
      { month: "Mar", score: 688 },
      { month: "Apr", score: 680 },
      { month: "May", score: 690 },
      { month: "Jun", score: 682 },
      { month: "Jul", score: 685 }
    ],
    complianceNotes: [
      "Filing delay spike: GSTR-3B was delayed by an average of 9 days across the current quarter.",
      "Sales concentration check shows extreme concentration in FMCG suppliers."
    ],
    recentInflows: [
      { month: "Feb", inflow: 1100000, outflow: 980000 },
      { month: "Mar", inflow: 1150000, outflow: 1020000 },
      { month: "Apr", inflow: 1200000, outflow: 1100000 },
      { month: "May", inflow: 1080000, outflow: 940000 },
      { month: "Jun", inflow: 990000, outflow: 920000 },
      { month: "Jul", inflow: 1300000, outflow: 1150000 }
    ]
  },
  {
    id: "MSME-44589",
    name: "Sai Fast Foods",
    sector: "Micro Food Retailer",
    owner: "Anil Mehta",
    location: "Dadar, Mumbai",
    established: "2021-11-15",
    udyam: "UDYAM-MH-20-0094181",
    gstin: "27DDDDD4444D4Z4",
    requestedAmount: 300000,
    cashFlowRating: 52,
    complianceRating: 74,
    upiRating: 96,
    workforceRating: 0,
    fraudRating: 88,
    status: "ready",
    comments: "Micro business. No formal corporate statements. UPI terminal settlement volume is exceptionally high.",
    scoreHistory: [
      { month: "Feb", score: 680 },
      { month: "Mar", score: 692 },
      { month: "Apr", score: 704 },
      { month: "May", score: 710 },
      { month: "Jun", score: 708 },
      { month: "Jul", score: 712 }
    ],
    complianceNotes: [
      "Operates under GST Composition scheme. Filings completed quarterly.",
      "High frequency UPI qr payments averaging over 190 items daily.",
      "EPFO is null as firm operates entirely via family staff."
    ],
    recentInflows: [
      { month: "Feb", inflow: 450000, outflow: 410000 },
      { month: "Mar", inflow: 480000, outflow: 430000 },
      { month: "Apr", inflow: 520000, outflow: 470000 },
      { month: "May", inflow: 510000, outflow: 450000 },
      { month: "Jun", inflow: 490000, outflow: 440000 },
      { month: "Jul", inflow: 560000, outflow: 490000 }
    ]
  }
];
