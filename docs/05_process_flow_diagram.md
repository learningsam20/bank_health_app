# Process Flow Diagram

Below is the structured process flow representing the lifecycle of an application processed by Aarohan AI:

```mermaid
flowchart TD
    A[MSME Borrower] -->|Applies on Bank or LSP App| B[Consent Capture Manager]
    B -->|Sends secure consent request| C{Account Aggregator / GSTN / UPI / EPFO Rails}
    C -->|Approved by User| D[Consent Ingestion & Security Decryption]
    
    D -->|Feeds Raw JSON streams| E[Agent Orchestrator Engine]
    
    subgraph Multi-Agent Intelligence Fabric
        E --> E1[GST Intelligence Agent]
        E --> E2[UPI Velocity Agent]
        E --> E3[Cash Flow Strength Agent]
        E --> E4[Payroll Stability Agent]
        E --> E5[Fraud & Forensic Agent]
        E --> E6[Benchmark Agent]
    end

    E1 -->|Revenue consistency| F[Normalized Feature Store]
    E2 -->|Daily cash velocity| F
    E3 -->|Monthly inflow/outflow ratios| F
    E4 -->|Workforce continuity| F
    E5 -->|Circular trade graph flags| F
    E6 -->|Sector benchmark positioning| F

    F --> G[Financial Health Card Engine]
    G -->|Computes multi-dimensional scores & ratings| H[Aarohan Scorecard Store]
    
    H --> I[Policy Match Agent]
    I -->|Checks bank credit parameters| J[Decision Core]
    
    J -->|Automatic Decision| K1[Auto-Approve / Limit Offer]
    J -->|High Potential Deviation| K2[Escalate to Underwriter Co-Pilot]
    J -->|Policy Fail| K3[Auto-Reject with Reason Codes]

    K2 -->|Generates full case memo| L[Bank Underwriter Review Console]
    L -->|Approved or Modified| K1
    
    K1 -->|Syncs to LMS| M[Disbursal & Active Monitoring]
    M -->|Triggers weekly refreshes| N[Continuous EWS Service]
    N -->|Flags anomalies| L
```

---

## Process Flow Key Milestones

1. **Consent Capturing**: In accordance with the RBI's AA specifications, data is only requested upon explicit approval of a purpose-limited and time-bound consent artifact.
2. **Asynchronous Orchestration**: Data from various APIs is fetched and normalized asynchronously, then dispatched to individual intelligence agents.
3. **Graph and Feature Storage**: Normalizing structured tables, time-series vectors, and graph linkages makes it easy to query multi-dimensional metrics.
4. **Underwriter Loop**: Borderline cases are automatically summarized by an LLM-powered agent to save hours of manual documentation.
