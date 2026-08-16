# Comprehensive User Guide & Technical Manual: Customer Churn Early Warning System (`Crimson Retention Radar`)

Welcome to the comprehensive documentation manual for **Crimson Retention Radar** (Predictive SaaS Churn Forecasting, Multi-Signal Product Telemetry Ingestion, Dynamic Health Scoring, and Automated Retention Playbook Orchestrator Workstation).

---

## 1. Executive Overview & Problem Solved

Subscription SaaS companies lose millions in ARR because customer churn is recognized only after cancellation notices or payment failures occur. Underlying signals (declining daily active usage, unassigned user seats, sudden increases in support ticket frustration, or champion executive turnover) manifest weeks before the actual cancellation.

**Crimson Retention Radar** protects revenue with:
1. **Multi-Signal Telemetry Ingestion**: Aggregates login frequency, feature usage depth, license utilization, and support sentiment into a unified account health graph.
2. **Predictive Churn Risk Engine**: Calculates a composite Churn Risk Score ($0 \rightarrow 100\%$) and classifies accounts into *Healthy, Monitoring, High Risk, or Imminent Churn*.
3. **Automated Intervention Playbooks**: Triggers targeted CSM outreach, discount incentives, executive alignment calls, and training sessions.
4. **Interactive Cohort ARR Preservation Radar**: Visualizes saved revenue and retention cohort trajectories in real time.

---

## 2. System Architecture & Churn Prediction Flow

```mermaid
graph TD
    A["Telemetry Signals (Product Analytics, CRM, Helpdesk)"] --> B["Multi-Signal Normalizer & Feature Weight Engine"]
    B --> C["Predictive Churn Risk Scorer & Anomaly Detector"]
    C --> D["Account Health Warehouse (SQLite WAL)"]
    D --> E["Automated Retention Playbook Trigger"]
    E --> F["React 19 Tri-Zone Retention Cockpit"]
    F --> G["1-Click CSM Intervention / Executive Outreach Dispatcher"]
```

---

## 3. Tri-Zone UI Command Center Breakdown

```
+------------------------------------------------------------------------------------------------+
|  CRIMSON RETENTION RADAR v2.0  [🟢 Monitored ARR: $8.4M] [⚠️ At-Risk ARR: $420k] [🛡️ Saved: $1.2M]|
+----------------------+---------------------------------------+---------------------------------+
|  ZONE 1: RISK QUEUE  |  ZONE 2: ACCOUNT TELEMETRY & SIGNALS  |  ZONE 3: INTERVENTION PLAYBOOK  |
|                      |                                       |                                 |
|  🚨 [At-Risk Accounts|  Account: Apex Logistics ($84,000 ARR)|  [Recommended Retention Action] |
|  • Apex Log ($84k)   |  Churn Probability: 88% [CRITICAL 🔴] |  Playbook: "Champion Departed"  |
|    [Risk: 88% / P0]  |  Days to Renewal: 45 Days             |                                 |
|  • FinFlow ($120k)   |                                       |  AI Intervention Pitch:         |
|    [Risk: 74% / P1]  |  Detected Churn Triggers:             |  "Hi Marcus,                    |
|  • CloudScale ($35k) |  1. 🔴 Active Users down 64% MoM      |   I noticed Sarah transitioned  |
|    [Risk: 42% / P2]  |  2. 🔴 0 Logins from VP / Champion    |   roles last week. We'd love to |
|                      |  3. ⚠️ 3 Support Tickets regarding API|   schedule an executive briefing|
|  📊 [Risk Tiers]     |                                       |   to ensure zero disruption..." |
|  • Critical: 4 Accts |  [ 90-Day Product Usage Trend Graph ] |                                 |
|  • Moderate: 12      |  [ View Historical Contract Terms ]   |  [⚡ 1-Click Send CSM Outreach] |
|  • Healthy: 180      |                                       |  [ 🎁 Offer Annual Renewal Disc]|
+----------------------+---------------------------------------+---------------------------------+
```

---

## 4. Database Schema & Data Models

```sql
CREATE TABLE IF NOT EXISTS customer_accounts (
    id TEXT PRIMARY KEY,
    company_name TEXT NOT NULL,
    arr_value REAL NOT NULL,
    renewal_date DATE NOT NULL,
    health_score INTEGER NOT NULL, -- 0 to 100
    churn_probability REAL NOT NULL, -- 0.0 to 1.0
    risk_tier TEXT NOT NULL DEFAULT 'healthy', -- 'healthy', 'monitoring', 'high_risk', 'critical'
    assigned_csm TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_accounts_risk ON customer_accounts(churn_probability DESC);

CREATE TABLE IF NOT EXISTS retention_playbooks (
    id TEXT PRIMARY KEY,
    account_id TEXT NOT NULL REFERENCES customer_accounts(id) ON DELETE CASCADE,
    playbook_name TEXT NOT NULL,
    action_type TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'pending',
    executed_at DATETIME,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

---

## 5. Tauri Native IPC Command API

| Command | Request Payload | Return Type |
| :--- | :--- | :--- |
| `get_churn_risk_queue` | `{}` | `Vec<CustomerAccount>` |
| `calculate_account_health`| `{ account_id: String }` | `HealthScoreReport` |
| `trigger_retention_playbook`| `{ account_id: String, playbook_id: String }` | `PlaybookResult` |
