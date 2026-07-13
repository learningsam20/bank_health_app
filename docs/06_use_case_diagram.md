# Use Case Diagram

The use cases within Aarohan AI represent key workflows for borrower, lender, and administrator personas:

```mermaid
flowchart TD
    subgraph Users
        Borrower[MSME Borrower]
        RM[Relationship Manager]
        UW[Bank Underwriter]
        CRO[Portfolio Risk Manager / CRO]
    end

    subgraph Aarohan AI Platform Use Cases
        UC1[Submit Digital Loan Request]
        UC2[Grant Secure Financial Consent]
        UC3[Monitor Scoring Progress]
        UC4[Review Score Nudges to Improve Credit]
        
        UC5[Onboard Micro-Merchant App]
        UC6[Track Referral Pipeline]
        
        UC7[View Dynamic Health Card & Score]
        UC8[Trigger AI Underwriter Co-Pilot Memo]
        UC9[Adjust Sanction Terms & Limits]
        
        UC10[Monitor Aggregated Portfolio Health]
        UC11[Test Policies in Sandbox]
        UC12[Review Early Warning System Alerts]
    end

    Borrower --> UC1
    Borrower --> UC2
    Borrower --> UC3
    Borrower --> UC4

    RM --> UC5
    RM --> UC6

    UW --> UC7
    UW --> UC8
    UW --> UC9

    CRO --> UC10
    CRO --> UC11
    CRO --> UC12

    subgraph External DPI Ecosystem
        AA[Account Aggregator API]
        GSTN[GSTN Network]
        UPI[Merchant Networks]
    end

    UC2 -.->|Pulls data from| AA
    UC2 -.->|Pulls data from| GSTN
    UC2 -.->|Pulls data from| UPI
```

---

## Use Case Descriptions

### 1. MSME Borrower Workflow
* **Submit Loan Request**: Borrower registers with basic business details (Udyam, GSTIN, PAN).
* **Grant Financial Consent**: Authenticates sharing of bank statements and tax filings via AA.
* **Review Score Nudges**: Receives contextual suggestions on how to improve business health metrics.

### 2. Relationship Manager Workflow
* **Onboard Micro-Merchant**: Starts off-site onboarding for a thin-file merchant using a QR or link.
* **Track Referral Pipeline**: Direct pipeline dashboards to assist merchants in finishing the AA consent steps.

### 3. Bank Underwriter Workflow
* **View Dynamic Health Card**: Reviews a unified radar analysis of the MSME's operational parameters.
* **Trigger AI Memo**: Instantly generates a customized, policy-compliant underwriting note.

### 4. Portfolio Risk Manager Workflow
* **Aggregated Portfolio Health**: Tracks sectoral or geographical exposure trends.
* **Test Policies**: Simulates changing risk margins (e.g., "what happens if we reject any borrower with a GST filing delay >15 days?").
