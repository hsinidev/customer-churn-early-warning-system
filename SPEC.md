# Customer Churn Early-Warning & Retention Radar (`50-customer-churn-early-warning-system`)

**Application ID**: `50`  
**Domain**: Customer Success Engineering, Product Telemetry, Behavioral Health Scoring & Churn Prevention  
**Architecture**: Tauri v2 (Rust Backend + Native Windows WebView2) + React 19 (TypeScript + Tailwind CSS)

---

## 🎨 1. Unique Visual Identity & Design System

### Theme: "Crimson Radar (Customer Health & Churn Prevention Cockpit)"
Designed to feel like a high-stakes customer success command center and early-warning defense radar, featuring deep crimson and amber telemetry signals on carbon navy surfaces, interactive usage drop-off sparklines, and 1-click customer retention playbooks.

- **Primary Color Palette**:
  - `bg-base`: `#04060a` (Deep Churn Radar Void)
  - `surface-radar`: `#0a0f1c` (Dark Telemetry Canvas)
  - `surface-card`: `#121b2f` (Elevated Account & Risk Card)
  - `accent-crimson`: `#dc2626` (Critical Churn Hazard / Urgent Save Red)
  - `accent-amber`: `#f59e0b` (Product Usage Decline Warning)
  - `accent-emerald`: `#10b981` (High Health / Expansion Opportunity Green)
  - `accent-cyan`: `#06b6d4` (Product Activity Sparkline Signal)
  - `border-radar`: `#1d2c4b` (Subtle 1px Grid Line)
  - `text-primary`: `#f8fafc` (Pure White)
  - `text-secondary`: `#94a3b8` (Muted Steel Gray)

- **Typography & Font System**:
  - Primary UI Font: `Plus Jakarta Sans`, `Inter`, sans-serif
  - Monospace Telemetry Font: `JetBrains Mono` (for ARR values `$24,000.00`, usage drop percentages `-65.4%`, and health scores `28/100`)
  - Risk Badges: High-visibility hexagonal pills (`🔴 CRITICAL CHURN RISK`, `🟠 MODERATE AT-RISK`, `🟢 EXPANSION READY`)

- **Window Layout & Structure (Churn Prevention Operations Deck)**:
  - **Zone 1 (Top At-Risk Pipeline & ARR Hero Bar - 72px fixed)**:
    - Revenue at Risk: At-Risk ARR (`$84,200`), Critical Accounts (`6 Accounts`), Recovered ARR This Quarter (`$142,500`), Average Time to Intervention (`< 4 hours`).
    - Quick Action: `⚡ Run Fleet-Wide Health Re-Score`, `🚨 Dispatch Urgent Slack Alerts for Critical Accounts`.
  - **Zone 2 (Left At-Risk Customer Accounts Queue - 460px fixed)**:
    - Account Risk Rows: Company Name/Logo, ARR Value, Health Score Pill (`28/100 Hazard`), Primary Risk Factor (`"DAU dropped 65% in last 14 days"`), and Assigned Customer Success Manager (CSM).
  - **Zone 3 (Right Product Telemetry Drop-off Radar & Save Playbook - Fluid Flex-1)**:
    - 30-Day Behavioral Drop-off Graph: Visualizes daily active user counts, login frequency, and core feature usage.
    - AI Retention Save Playbook: Analyzes root-cause behavior and drafts a bespoke re-engagement proposal for the account executive.
    - 1-Click Action Hub: `Schedule Executive Check-In`, `Draft Re-Engagement Email to Founder`, `Flag in Salesforce / HubSpot`.

---

## 💼 2. Business Problem & Solution Architecture

### Business Problem
B2B SaaS companies lose hundreds of thousands in Net Revenue Retention (NRR) because churn is discovered too late—when the customer sends a cancellation email or disables auto-renew. By that time, team usage has already died and saving the account is nearly impossible.

### Operational Solution
A native desktop early-warning radar that ingests product analytics webhooks in real-time in Rust (Segment, PostHog, Mixpanel), tracks behavioral usage drop-offs in local SQLite, calculates weighted customer health scores (`< 15ms`), and generates tailored AI save playbooks before customers ever request cancellation.

```mermaid
graph TD
    A["Product Telemetry Stream (Segment / PostHog)"] --> B["Rust Real-Time Event Ingestor"]
    B --> C["Behavioral Usage Analyzer (DAU, Feature Clicks, Logins)"]
    C --> D["Support Ticket Sentiment Ingest (Zendesk)"]
    C & D --> E["Weighted Churn Risk Scoring Engine (SQLite)"]
    E -->|"Health Score < 40"| F["Desktop Alarm & Urgent Slack Notification"]
    F --> G["LLM AI Customer Save Playbook Synthesizer"]
    G --> H["React 19 Crimson Radar Dashboard"]
    H -->|"1-Click Action"| I["Dispatch Personal Founder Check-In Email"]
```

---

## 🗄️ 3. Embedded Database Schema (`rusqlite`)

```sql
-- Local Embedded Database Schema: churn_radar.db
PRAGMA journal_mode = WAL;
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS customer_accounts (
    id TEXT PRIMARY KEY,                       -- e.g. "org_991823"
    company_name TEXT NOT NULL,
    arr_value REAL NOT NULL,
    primary_contact_name TEXT NOT NULL,
    primary_contact_email TEXT NOT NULL,
    csm_assigned TEXT NOT NULL,
    renewal_date DATE NOT NULL,
    current_health_score INTEGER NOT NULL,     -- 0 (Certain Churn) to 100 (Extremely Healthy)
    risk_level TEXT CHECK(risk_level IN ('healthy', 'moderate_risk', 'critical_risk')) NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS usage_daily_snapshots (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    account_id TEXT NOT NULL REFERENCES customer_accounts(id) ON DELETE CASCADE,
    snapshot_date DATE NOT NULL,
    active_users_count INTEGER NOT NULL,
    core_actions_performed INTEGER NOT NULL,
    support_tickets_opened INTEGER DEFAULT 0,
    UNIQUE(account_id, snapshot_date)
);

CREATE TABLE IF NOT EXISTS retention_playbooks (
    id TEXT PRIMARY KEY,                       -- UUID v4
    account_id TEXT NOT NULL REFERENCES customer_accounts(id) ON DELETE CASCADE,
    detected_issue_summary TEXT NOT NULL,      -- e.g. "Key champion left company; DAU dropped 65%"
    recommended_strategy TEXT NOT NULL,
    outreach_email_draft TEXT NOT NULL,
    status TEXT CHECK(status IN ('draft', 'dispatched', 'saved', 'churned')) DEFAULT 'draft',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_accounts_risk ON customer_accounts(risk_level, arr_value DESC);
```

---

## 🔌 4. Tauri v2 IPC Command Interface

### Rust Backend Commands (`src-tauri/src/commands.rs`)
```rust
use serde::{Deserialize, Serialize};
use tauri::command;

#[derive(Debug, Serialize, Deserialize)]
pub struct AtRiskAccountDTO {
    pub id: String,
    pub company_name: String,
    pub arr_value: f64,
    pub health_score: u8,
    pub risk_level: String,
    pub primary_reason: String,
    pub dau_trend_30d: Vec<u32>,
}

#[derive(Debug, Serialize, Deserialize)]
pub struct SavePlaybookDTO {
    pub account_id: String,
    pub strategy: String,
    pub email_subject: String,
    pub email_body: String,
}

#[command]
pub async fn get_at_risk_fleet() -> Result<Vec<AtRiskAccountDTO>, String> {
    // Computes moving average usage trends in SQLite and returns sorted at-risk accounts
    Ok(vec![])
}

#[command]
pub async fn generate_retention_playbook(account_id: String) -> Result<SavePlaybookDTO, String> {
    // Queries LLM to formulate tailored re-engagement playbook citing specific drop-off patterns
    Ok(SavePlaybookDTO {
        account_id,
        strategy: "Offer complimentary technical architecture review with founding engineer".into(),
        email_subject: "Quick check-in regarding Acme's automation performance".into(),
        email_body: "Hi Elena,\n\nNoticing your team had a few questions on the new Rust migration...".into(),
    })
}
```

### TypeScript Client Bridge (`src/types/ipc.ts`)
```typescript
export interface AtRiskAccount {
  id: string;
  company_name: string;
  arr_value: number;
  health_score: number;
  risk_level: 'healthy' | 'moderate_risk' | 'critical_risk';
  primary_reason: string;
  dau_trend_30d: number[];
}

export interface SavePlaybook {
  account_id: string;
  strategy: string;
  email_subject: string;
  email_body: string;
}
```

---

## 🌐 5. External APIs, Product Analytics & Chat Hooks

| Integration | Protocol | Endpoint | Auth Mechanism |
| :--- | :--- | :--- | :--- |
| **PostHog / Mixpanel Events** | HTTPS REST / Webhook | `POST http://localhost:8084/telemetry/events` | API Token Validation |
| **Zendesk Support API** | HTTPS REST | `GET /api/v2/tickets.json` | `Basic {EMAIL}/token:{TOKEN}` |
| **Slack Critical Alert Bot** | HTTPS REST | `POST https://slack.com/api/chat.postMessage` | `Bearer {BOT_TOKEN}` |

---

## 📚 6. Documentation, GitHub References & Realistic Mock Data

### Official Documentation
- [PostHog Event Webhook Documentation](https://posthog.com/docs/webhooks) - *Streaming behavioral telemetry*
- [Customer Health Scoring Models](https://www.gainsight.com/glossary/customer-health-score/) - *Industry best practices*
- [Slack Block Kit Notifications](https://api.slack.com/block-kit) - *Urgent crisis alert formatting*

### Reference GitHub Repositories
- [PostHog/posthog](https://github.com/PostHog/posthog) - *Event analytics schema*
- [slackapi/node-slack-sdk](https://github.com/slackapi/node-slack-sdk) - *Slack messaging SDK*

### Realistic Churn Risk Mock Payload (`test_data/churn_risk.json`)
```json
{
  "account_id": "org_cyberdyne_991",
  "company_name": "Cyberdyne Systems",
  "arr_value": 24000.00,
  "renewal_date": "2026-11-15",
  "health_score": 28,
  "risk_assessment": {
    "risk_level": "critical_risk",
    "primary_triggers": [
      "Daily Active Users dropped 65% in the last 14 days (from 42 DAU to 14 DAU)",
      "Primary champion (Elena Vance) has not logged in for 21 days",
      "2 critical Zendesk support tickets marked unresolved for > 5 days"
    ]
  },
  "retention_playbook": {
    "recommended_strategy": "Direct Founder-to-VP outreach offering dedicated solutions engineer to resolve open support blockers",
    "email_draft": {
      "subject": "Checking in: Let's get your automation blockers resolved",
      "body": "Hi Elena,\n\nI noticed your team ran into a couple of blockers with the latest background runner deployment last week.\n\nI’d love to connect you directly with our Principal Systems Architect for a 20-minute working session this Thursday to get everything unblocked.\n\nLet me know what time works best for you!"
    }
  }
}
```

---

## 🚀 7. Core Features Checklist & Step-by-Step Milestones

- [ ] **Phase 1: Product Telemetry Ingestion Engine in Rust**:
  - Ingest usage events from PostHog, Mixpanel, and Segment via local webhook receiver on port `8084`.
  - Calculate 7-day, 14-day, and 30-day moving average activity trends in SQLite.
- [ ] **Phase 2: Dynamic Churn Health Scoring Algorithm**:
  - Score accounts from 0 to 100 based on login frequency, core feature events, and support sentiment.
- [ ] **Phase 3: Crimson Radar React 19 Frontend**:
  - Build real-time early-warning radar with at-risk revenue meters and risk badges.
  - Render interactive 30-day activity trend charts and account health gauges.
- [ ] **Phase 4: AI Retention Save Playbook Synthesizer**:
  - Analyze behavioral drop-off triggers and draft personalized executive re-engagement emails.
- [ ] **Phase 5: Urgent Desktop & Slack Notification Alarm**:
  - Fire Windows desktop chime and urgent Slack DM when an enterprise account drops into critical risk.
- [ ] **Phase 6: Revenue Retention Analytics**:
  - Track rescued ARR, expansion revenue, and Net Revenue Retention (NRR) improvements over time.

---

- [ ] **Phase 7: Universal AI Assistant & Hybrid Model Selector (Gemini / ChatGPT / Local Ollama)**:
  - Add in-app API key configuration drawer with secure local encrypted storage for Google Gemini (`GEMINI_API_KEY`) and OpenAI ChatGPT (`OPENAI_API_KEY`).
  - Provide zero-token offline local Ollama integration (`http://localhost:11434` e.g. `llama3.2`, `deepseek-r1`, `mistral`) for privacy-sensitive users without API keys.
  - Implement interactive AI copilot assistant panel providing domain-specific intelligence and automated suggestions.
- [ ] **Phase 8: Dual-Distribution Packaging (`web-dist` & `desktop-dist`)**:
  - Compile optimized `web-dist/` production bundle ready for VPS domain hosting behind Nginx / Cloudflare.
  - Package standalone portable `desktop-dist/windows/*.exe` single-file executable for instant distribution to clients with zero installer friction.
  - Generate `desktop-dist/macos/*.dmg` universal binary bundle for macOS users.

---

## 🛡️ 8. Performance Budget & Validation Protocol
- **Telemetry Ingestion**: Ingests and scores 10,000 product events in `< 80 ms` in Rust.
- **Memory Footprint**: `< 46 MB` RAM in active telemetry monitoring mode.
- **Early-Warning Guarantee**: Flags customer drop-off at least 30 days prior to contract renewal date.

---

## 🧠 9. Universal AI Engine & Hybrid Model Fallback Matrix

This application incorporates an in-app Multi-Model AI Engine allowing users to choose their preferred provider or run completely offline without an API key:

### 1. Supported AI Providers & Models
- **Google Gemini**:
  - Models: `gemini-1.5-flash` (Default ultra-fast), `gemini-1.5-pro` (Deep reasoning).
  - Auth: In-app API key input box (`AI Settings > Gemini API Key`) stored securely via local platform encryption.
- **OpenAI ChatGPT**:
  - Models: `gpt-4o-mini` (Cost-effective fast reasoning), `gpt-4o` (Flagship multimodal).
  - Auth: In-app API key input box (`AI Settings > OpenAI API Key`).
- **Local Ollama (100% Offline & Private)**:
  - Models: `llama3.2`, `deepseek-r1`, `mistral`, `qwen2.5`.
  - Endpoint: Configurable local URL (Default: `http://localhost:11434`).
  - Ideal for: Enterprise air-gapped security, zero-token cost, and private local data processing.

### 2. In-App AI Assistant & Settings Drawer
- **Model Selector Dropdown**: Switch between Gemini, OpenAI, and Ollama with 1 click.
- **Connection Health Check**: Live latency ping button testing the active API key or Ollama socket.
- **Domain AI Copilot Drawer**: Interactive side panel providing real-time recommendations, syntax checks, and automated task execution.

---

## 📦 10. Dual-Distribution Build & Packaging Protocol

To support both cloud VPS deployments and zero-install desktop distribution, the build pipeline outputs two distinct distribution artifacts:

### 1. Web Distribution (`dist/web-dist/`)
- **Target**: Cloud VPS / Dedicated Server / Shared Hosting via Custom Domain.
- **Artifacts**: Minified SPA production bundle (`index.html`, optimized JS/CSS chunks, static assets) + pre-configured `nginx-vps.conf` reverse proxy template.
- **Build Command**: `pnpm run build:web-dist`
- **Deployment**: Upload `dist/web-dist/50-customer-churn-early-warning-system/` to `/var/www/html/` or configure Nginx/Caddy with SSL.

### 2. Desktop Distribution (`dist/desktop-dist/`)
- **Target**: Standalone desktop executables for Windows and macOS users.
- **Artifacts**:
  - **Windows**: Single portable GUI executable (`50-customer-churn-early-warning-system.exe`) with embedded SQLite, native WebView2 bindings, and zero installer prerequisites.
  - **macOS**: Universal `.dmg` and `.app` bundles compatible with Apple Silicon (M1/M2/M3/M4) and Intel processors.
- **Build Command**: `pnpm run build:desktop-dist`
- **Distribution**: Share the single `.exe` or `.dmg` file directly with end-users for immediate double-click execution.
