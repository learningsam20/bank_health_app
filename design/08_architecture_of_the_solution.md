# Solution Architecture

The Aarohan AI architecture is designed as a decoupled, multi-agent credit intelligence network. It is API-first, event-driven, and highly secure.

## 1. Multi-Tier System Topology

```mermaid
flowchart TD
    subgraph Presentation Layer
        UI[React/Vite Multi-Role SPA]
        Mobile[Responsive Progressive Web Client]
    end

    subgraph API & Orchestration Layer
        APIGW[Express Gateway]
        AUTH[RBAC Auth & API Key Proxy]
        ORCH[LangGraph/AutoGen multi-agent orchestrator]
    end

    subgraph Alternate Data & DPI Connectors
        AA[Account Aggregator connector]
        GSTN[GSTN GSTR-1/3B sync]
        UPI[UPI Merchant Settlement handler]
        EPFO[EPFO Workforce auditor]
    end

    subgraph Multi-Agent Intelligence Fabric
        AG1[GST Intelligence Agent]
        AG2[UPI Velocity Agent]
        AG3[Cash Flow Agent]
        AG4[Workforce Integrity Agent]
        AG5[Forensic Graph Fraud Agent]
        AG6[Policy Match Agent]
    end

    subgraph Core Engine Layer
        FS[Feature Store]
        GDB[Graph DB for circular trades]
        RUL[Policy & Rule Engine]
        XAI[Explainability & LLM Rationale Writer]
    end

    subgraph Persistence Layer
        DB[PostgreSQL Transaction Store]
        REDIS[Low-Latency Cache]
    end

    Presentation --> APIGW
    APIGW --> AUTH
    AUTH --> ORCH
    
    ORCH --> Alternate
    ORCH --> Multi-Agent
    
    Multi-Agent --> Core
    Core --> Persistence
```

---

## 2. Core Architectural Principles

### Principle A: Domain isolation
Each intelligence agent runs as an isolated functional routine. If the rules governing GST changes, only the *GST Intelligence Agent* is updated; the core calculation and other agents continue working without interruption.

### Principle B: Consent-Bound Execution
No data is ever requested or processed without a cryptographically signed consent token. Each API transaction is tagged with the corresponding consent ID, enabling comprehensive end-to-end auditability.

### Principle C: Hybrid Risk Modeling
The system combines:
* **Deterministic Rules**: Strict policy checklists (e.g., maximum leverage ratios, credit score cutoffs).
* **AI/ML Scoring**: Complex cash flow projections, payment frequency trend analysis, and sectoral benchmarking.
* **LLM Reasoning**: Translating numeric scores and raw metrics into explainable underwriter summaries.

---

## 3. Security and Governance Controls

1. **In-Transit and At-Rest Encryption**: All communication rails use TLS 1.3, and data vectors are encrypted using AES-256.
2. **PII Masking**: Personal identifiers (such as PAN, personal address) are masked from underwriters. Underwriters only see business-centric cash metrics.
3. **Purpose-Limited Access Logging**: Direct database accesses are recorded in write-once audit ledgers, preventing internal modification of borrower data.
4. **Model Drift Monitoring**: Measures the performance of cash flow projection models against actual repayment indices to prevent model deterioration over time.
