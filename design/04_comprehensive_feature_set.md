# Comprehensive Feature Set

## Module 1: Consent & Alternate-Data Ingestion Layer
* **Consent Manager Integration**: Direct integration with the Account Aggregator network to fetch structured bank statement streams (FIP to FIU).
* **GSTN Ingestor**: Automated fetch of GSTR-1 (sales), GSTR-3B (tax paid), GSTR-2A/2B (purchases), and GSTR-9 (annual filing) summaries.
* **UPI Velocity Ingestion**: Daily merchant acquirer feeds capturing transaction counts, peak hours, ticketing distributions, and merchant refund ratios.
* **EPFO Payroll Logs Connector**: Pulls employer payroll stability logs, employee headcount retention trends, and formal wage trends.
* **E-Way Bills & Utility Pulls**: Dynamic fetching of transit documents, electricity/telecom bills, and device telemetry to confirm physical operations.

---

## Module 2: Multi-Agent Credit Assessment Engine
The platform orchestrates ten specialized AI agents:
1. **Consent & Identity Agent**: Verifies KYC, Udyam registration, GSTIN ownership, and consent legitimacy.
2. **GST Intelligence Agent**: Analyzes top counterparty sales, invoice timing patterns, and compliance regularity.
3. **Cash Flow Strength Agent**: Evaluates monthly average balances, debt-to-inflow metrics, and seasonal volatility.
4. **UPI Terminal Velocity Agent**: Computes daily receipt counts, intraday peaks, ticket sizes, and customer churn.
5. **Payroll Stability Agent**: Monitors workforce count retention and wage-outflow consistency.
6. **Forensic Anomaly & Fraud Agent**: Runs graph checks for circular trades, round-tripping, fake invoices, and synthetic accounts.
7. **Policy Match Agent**: Maps results against specific lender risk templates (e.g., Working Capital, Overdraft limits).
8. **Explainability Agent**: Generates underwriter summaries, strengths, risk warnings, and borrower-side score nudges.
9. **Sector Benchmark Agent**: Compares borrower metrics against industry cohorts.
10. **Portfolio Exposure Agent**: Tracks regional and industry concentration.

---

## Module 3: Underwriting & Decision Console
* **Credit Scoring (0-1000)**: Composite Financial Health rating across 6 core sub-dimensions.
* **AI Credit Co-Pilot**: Auto-generates formal sanction memos in markdown/PDF with detailed cash-flow commentary.
* **Pricing & Limit Suggestion**: Determines risk-adjusted limits and custom interest rates based on the alternate data profile.
* **Escalation & Override Flow**: Direct review queue with audit trails for borderline applications.

---

## Module 4: Monitoring, Lifecycle & EWS
* **Automated Periodic Refresh**: Re-fetches transaction and GST feeds weekly/monthly (subject to consent) to maintain score freshness.
* **Early Warning System (EWS)**: Immediately flags revenue drop-offs (>25%), delayed GST filings, spikes in cash withdrawals, or sudden headcount reductions.
* **Dynamic Line Updates**: Triggers pre-approved credit limit boosts when positive cash-flow milestones are hit.
