# Aarohan AI: MSME Financial Health Card

### Multi-Agent Alternate-Data Credit Intelligence Platform for NTC and NTB MSMEs

Aarohan AI is an advanced, multi-agent AI platform designed to bridge the massive credit gap for New-to-Credit (NTC) and New-to-Bank (NTB) Micro, Small, and Medium Enterprises (MSMEs). By aggregating alternate, consent-based digital footprints (GST, UPI, Account Aggregator, EPFO) and deploying a specialized multi-agent network, the platform generates a dynamic, lender-ready **Financial Health Card** optimized for modern Digital Public Infrastructure (DPI) rails like ULI and OCEN.

---

## 📋 Table of Contents

1. [Idea Summary](https://www.google.com/search?q=%231-idea-summary)
2. [Innovation & Core Features](https://www.google.com/search?q=%232-innovation--core-features)
3. [Opportunities & Market Differentiation](https://www.google.com/search?q=%233-opportunities--market-differentiation)
4. [Comprehensive Feature Set](https://www.google.com/search?q=%234-comprehensive-feature-set)
5. [Process Flow & System Diagrams](https://www.google.com/search?q=%235-process-flow--system-diagrams)
6. [Prototypal Wireframes](https://www.google.com/search?q=%236-prototypal-wireframes)
7. [Architecture of the Solution](https://www.google.com/search?q=%237-architecture-of-the-solution)
8. [Technology Stack](https://www.google.com/search?q=%238-technology-stack)
9. [Cost & Implementation Roadmap](https://www.google.com/search?q=%239-cost--implementation-roadmap)
10. [Comparative Analysis & Benchmarking](https://www.google.com/search?q=%2310-comparative-analysis--benchmarking)
11. [Risk Management & Responsible AI](https://www.google.com/search?q=%2311-risk-management--responsible-ai)

---

## 1. Idea Summary

India’s MSME credit gap persists because a large segment of New-to-Credit (NTC) and New-to-Bank (NTB) enterprises do not maintain audited financials, formal balance sheets, or deep bureau histories, even when they have strong business activity through GST, UPI, payroll, and banking trails. Traditional underwriting therefore excludes viable borrowers, raises rejection rates, increases acquisition cost per good borrower, and limits portfolio diversification for lenders.

**Aarohan AI** is a multi-agent AI platform that creates a dynamic **MSME Financial Health Card** using alternate and consented data from Account Aggregator (AA), GST, UPI, EPFO, banking feeds, bureau, and ecosystem signals. Instead of relying only on historical documents, the platform measures business health through cash-flow quality, revenue consistency, tax discipline, counterparty diversity, payroll stability, banking behavior, and fraud-risk triangulation.

The output is a lender-ready digital health card with:

* A multidimensional financial health score.


* Explainable strengths and weaknesses.


* Risk flags and early warning indicators.


* Eligibility matching against lender policy.


* OCEN/ULI-ready decision artifacts for near real-time credit assessment.



This makes Aarohan AI not just a scoring engine, but a **credit operating system for alternate-data MSME lending**.

---

## 2. Innovation & Core Features

### 2.1 Core Innovation: Multi-Agent Credit Fabric

The proposed solution replaces monolithic, document-led underwriting with a **multi-agent credit intelligence fabric**. Each agent performs a specialized assessment, and the orchestrator fuses their findings into a final decision layer.

### 2.2 Key Innovation Themes

* **Agentic Underwriting Instead of Static Scoring:** Rather than one opaque score, Aarohan AI uses specialized agents (Consent, GST, UPI, Cash-Flow, Payroll, Fraud, Policy, and Explainability) to act as a digital team of credit analysts.


* **Cross-Network Financial Truthing:** The platform cross-checks GST sales vs. bank inflows, UPI settlement patterns vs. declared turnover, and EPFO payroll regularity vs. business scale to sharply improve confidence for thin-file enterprises.


* **Near Real-Time Health Monitoring:** Continuously refreshes borrower health using high-frequency signals like revenue velocity drops, delayed GST filing, cash concentration spikes, and payroll irregularities.


* **Explainable Credit Intelligence:** Every score is converted into plain-language lender rationale (e.g., *"GST reported sales align with bank credits at 96%"*).


* **Embedded Portfolio Intelligence:** Supports post-disbursal monitoring, portfolio segmentation, sectoral concentration alerts, and EWS-driven collections prioritization.



---

## 3. Opportunities & Market Differentiation

The opportunity exists because consented financial data-sharing through the AA framework is formally structured, regulated, and growing, providing a practical foundation for alternate-data underwriting models that are faster and more inclusive than branch-led document workflows.

### 3.1 Unique Value Highlights

| Area | Traditional Lending | Aarohan AI |
| --- | --- | --- |
| **Data basis** | Audited financials, bureau, collateral

 | Alternate, consented, transaction-led business reality

 |
| **Decision speed** | Days to weeks

 | Minutes for pre-assessment, hours for reviewed sanction

 |
| **Suitability for NTC/NTB** | Poor

 | Designed specifically for NTC/NTB MSMEs

 |
| **Explainability** | Manual notes, fragmented

 | Structured AI rationale and risk narrative

 |
| **Fraud visibility** | Late, manual

 | Cross-source anomaly detection

 |
| **Post-loan monitoring** | Limited

 | Continuous EWS and behavior refresh

 |

---

## 4. Comprehensive Feature Set

### 4.1 Data Acquisition and Consent Layer

* AA-based consent manager integration for bank data retrieval.
* GST data ingestion for turnover, filing regularity, tax discipline, and invoice consistency.


* UPI/merchant acquiring feed ingestion for ticket size, daily frequency, and intramonth cash rhythm.


* EPFO/payroll ingestion for employee continuity and formal workforce proxy.


* Consent expiry and purpose-limited access management with source confidence scoring.

### 4.2 Multi-Agent Intelligence Layer

* **Identity & Consent Agent:** Validates entity, consent scope, and source readiness.


* **GST Intelligence Agent:** Analyzes turnover quality, tax regularity, and B2B/B2C mix.


* **Cash-Flow Agent:** Evaluates inflow/outflow volatility, seasonality, and free cash trends.


* **UPI Velocity Agent:** Tracks business rhythm, settlement pulses, and peak-day concentrations.


* **Payroll Stability Agent:** Tracks employee consistency and operating continuity.


* **Fraud & Anomaly Agent:** Detects circularity, mismatches, and synthetic spikes.


* **Policy Match & Explainability Agents:** Evaluates lender appetite fit and generates score rationale.



### 4.3 Financial Health Card Engine

* **Score Dimensions:** Cash-Flow Strength, Revenue Stability, Compliance Discipline, Counterparty Diversity, Banking Consistency, Workforce Stability, and Fraud/Integrity Confidence.
* **Output Types:** Composite score (0 to 1000), risk grades (A-D), credit readiness status, recommended products, suggested limits/tenure bands, and mandatory review triggers.

---

## 5. Process Flow & System Diagrams

### 5.1 Process Flow Diagram

```mermaid
flowchart TD
    A[MSME applies via Bank/LSP App] --> B[Consent capture]
    B --> C[AA / GST / UPI / EPFO / Bank / Bureau data fetch]
    C --> D[Data normalization and quality checks]
    D --> E[Agent Orchestrator]
    
    subgraph Multi-Agent Layer
    E --> E1[GST Intelligence Agent]
    E --> E2[UPI Velocity Agent]
    E --> E3[Cash Flow Agent]
    E --> E4[Payroll Stability Agent]
    E --> E5[Fraud & Anomaly Agent]
    E --> E6[Policy Match Agent]
    E --> E7[Explainability Agent]
    end

    E1 --> F[Feature Store + Risk Graph]
    E2 --> F
    E3 --> F
    E4 --> F
    E5 --> F
    E6 --> F
    E7 --> F

    F --> G[Financial Health Card Engine]
    G --> H[Composite Score + Risk Tier + Explanation]
    H --> I[Bank/NBFC Decision Engine]
    I --> J[Approve / Review / Reject / Offer Alternatives]
    J --> K[Post-disbursal monitoring and EWS]

```

### 5.2 Use Case Diagram

```mermaid
flowchart LR
    MSME[MSME Borrower]
    UW[Bank Underwriter]
    RM[Relationship Manager]
    LSP[LSP / Fintech Partner]
    SYS[Aarohan AI Platform]

    MSME -->|Give consent / apply| SYS
    LSP -->|Submit application| SYS
    SYS -->|Generate health card| UW
    SYS -->|Provide case summary| RM
    UW -->|Approve / review / reject| SYS
    SYS -->|Offer terms / next steps| MSME
    SYS -->|Monitor portfolio| UW

```

---

## 6. Prototypal Wireframes

### 6.1 Lender Underwriter Dashboard

```text
 --------------------------------------------------------------------------------
| Aarohan AI | Underwriter Console | Case ID: MSME-20418                        |
 --------------------------------------------------------------------------------
| Borrower: Shree Traders     Sector: FMCG Distribution   Geography: Pune       |
| Score: 812 / 1000           Grade: A-                  Status: Low-Moderate   |
 --------------------------------------------------------------------------------
| Health Dimensions                                                              |
| Cash Flow      84 | Compliance 91 | UPI Velocity 79 | Payroll 74 | Fraud 88   |
 --------------------------------------------------------------------------------
| [ Trend Lines / Monthly Inflow-Outflow / Seasonality Heatmap Visualizations ] |
 --------------------------------------------------------------------------------
| AI Summary                                                                     |
| - GST and bank credits aligned at 96.8%                                        |
| - Strong recurring inflows across 7 months                                     |
| - Moderate buyer concentration risk: top 2 counterparties = 58% inflows        |
| - No abnormal payroll shock detected                                           |
 --------------------------------------------------------------------------------
| Recommended Action: Approve with monitored line / soft concentration covenant   |
| Suggested Limit: ₹8L - ₹12L     Suggested Tenure: 9-12 months                  |
 --------------------------------------------------------------------------------

```

---

## 7. Architecture of the Solution

### 7.1 Logical Architecture

```mermaid
flowchart TD
    UI[Web / Mobile / Underwriter UI] --> APIGW[API Gateway]

    APIGW --> CONSENT[Consent & Identity Service]
    APIGW --> ORCH[Agent Orchestrator]
    APIGW --> DEC[Decision Engine]
    APIGW --> MON[Monitoring & EWS Engine]

    CONSENT --> DPI[DPI Integration Layer]
    DPI --> AA[Account Aggregator]
    DPI --> GST[GST / GSTN Connectors]
    DPI --> UPI[UPI / Merchant Acquirer Connectors]
    DPI --> EPFO[EPFO Connectors]
    DPI --> BUREAU[Bureau / CKYC / KYC Connectors]

    ORCH --> AG1[GST Agent]
    ORCH --> AG2[Cash Flow Agent]
    ORCH --> AG3[UPI Agent]
    ORCH --> AG4[Payroll Agent]
    ORCH --> AG5[Fraud Graph Agent]
    ORCH --> AG6[Policy Match Agent]
    ORCH --> AG7[Explainability Agent]

    AG1 --> FS[Feature Store]
    AG2 --> FS
    AG3 --> FS
    AG4 --> FS
    AG5 --> GRAPH[Graph DB]
    AG6 --> POLICY[Policy Rules Store]
    AG7 --> XAI[Explanation Store]

    FS --> SCORE[Scoring & Health Card Engine]
    GRAPH --> SCORE
    POLICY --> SCORE
    SCORE --> DEC
    DEC --> MON
    MON --> ALERTS[Alerting / Case Review / Portfolio Console]

```

### 7.2 Security and Governance Controls

* Explicit consent capture and purpose-bound data access logging.
* Encryption in transit and at rest with PII masking for analyst views.
* Model versioning, challenger tracking, and full decision audit trails.

---

## 8. Technology Stack

* **Front End:** Next.js, React, TypeScript, Tailwind CSS, Shadcn UI, Recharts/D3.
* **Backend & Orchestration:** Python (FastAPI), Kafka/RabbitMQ, Temporal/Airflow, LangGraph/AutoGen orchestration patterns.


* **Data & Storage:** PostgreSQL, Redis, Feast (Feature Store), Neo4j (Graph analytics for circular trade detection).


* **AI / ML Stack:** XGBoost / LightGBM, Time-series forecasting models, LLMs (for statement interpretation and case summarization).


* **Integrations:** AA Rails, GSTN Connectors, EPFO APIs, OCEN/ULI Adapter Layers.



---

## 9. Cost & Implementation Roadmap

### 9.1 Budget Estimation (INR)

| Phase | Scope | Estimated Cost (INR) |
| --- | --- | --- |
| **Prototype** | Core UI, score engine mockups, sample agents, demo dashboards | ₹18L - ₹30L |
| **Pilot MVP** | Real connectors, health card engine, rule-based decision engine, security baseline | ₹45L - ₹85L |
| **Production Pilot** | Core integration with 1-2 lenders, compliance hardening, model governance | ₹1.2Cr - ₹2.5Cr |

### 9.2 Phased Roadmap

* **Phase 1: Prototype (Weeks 1-8):** Build borrower onboarding, simulate alternate data ingestion channels, develop 4-5 core agents, and output the baseline health card dashboard.


* **Phase 2: Pilot MVP (Weeks 9-18):** Connect production sandboxes, launch the complete composite scoring engine, introduce macro sector benchmarks, and test underwriter co-pilot summaries.


* **Phase 3: Production Pilot (Weeks 19-32):** Integrate with lender LOS/LMS systems, implement strict audit logs, add dynamic collection triggers, and launch live shadow-mode portfolios.



---

## 10. Comparative Analysis & Benchmarking

### 10.1 Process Benchmark

| Parameter | Traditional MSME Credit | Aarohan AI |
| --- | --- | --- |
| **Primary inputs** | Financial statements, collateral, bureau

 | AA, GST, UPI, EPFO, bank flows, behavior signals

 |
| **MSME effort** | High paperwork

 | Digital consent-led onboarding |
| **Turnaround** | 7-14 days

 | Minutes for initial card, hours for assisted sanction

 |
| **Thin-file handling** | Weak

 | Core use case

 |
| **Monitoring** | Periodic

 | Continuous EWS alerts

 |

---

## 11. Risk Management & Responsible AI

Aarohan AI is built around institutional governance frameworks to ensure bank-grade compliance and transparency:

* **Explainability-by-Design:** Every automated decision or dynamic line adjustment generates an adverse action reason code and a structured text memo for compliance audits.
* **Fairness & Bias Mitigations:** Continuous bias checks evaluate decision equity across regional cohorts, gender-owned enterprises, and localized micro-sectors.
* **Data Minimization:** Features strictly follow purpose-bound architecture. Borrower data accesses expire automatically based on the signed consent artifact.

---

Aarohan AI transforms MSME lending from document scarcity to data intelligence, serving as the bridge between financial inclusion and credit prudence.