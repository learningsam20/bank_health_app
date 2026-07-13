# Risk Management and Responsible AI

Building high-trust credit systems requires strict attention to algorithmic governance, regulatory compliance, and consumer protection. Aarohan AI is built around six core responsible AI principles.

## 1. Underwriting Explainability (No "Black-Box" Decisions)
* **Adverse Action Rationale**: If an application is rejected or a credit limit is reduced, the system automatically provides clear, actionable natural-language reasons (e.g., *"GSTR-3B filings delayed >15 days for 3 of the last 6 months"*).
* **Audit Trail Preservation**: All model weights, feature maps, and intermediate agent opinions are stored in write-once audit logs, allowing internal compliance teams or regulators to reconstruct any decision.

---

## 2. Dynamic Bias and Fairness Controls
* **Feature Masking**: Personal attributes such as gender, region, or personal credit history are masked during the multi-agent score computation to prevent systemic bias against micro-entrepreneur cohorts.
* **Regular Cohort Auditing**: Automated continuous testing checks for score variations across micro-segments (e.g., micro-retailers vs. agro-processing) to ensure the system remains fair and balanced.

---

## 3. Data Protection and User Sovereignty
* **DPDP Act Compliance**: Strictly adheres to the Digital Personal Data Protection Act, ensuring all data processing is:
  * **Consented**: Initiated by explicit user consent.
  * **Purpose-Limited**: Used exclusively to evaluate the specific credit request.
  * **Time-Bound**: Revoked automatically once the evaluation or loan tenure finishes.
* **On-Demand Data Purging**: Borrowers can easily request that their alternate data records be purged from intermediate scoring caches after loan closure.

---

## 4. Algorithmic Drift and Safety Controls
* **Champion-Challenger Testing**: Runs experimental underwriting cards in shadow mode alongside live models to test performance improvements without risking portfolio health.
* **Continuous Anomaly Filtering**: Real-time filters block outlier transactions (e.g., single massive UPI payments that deviate from the 3-month average) to prevent system gaming or artificial revenue inflation.
