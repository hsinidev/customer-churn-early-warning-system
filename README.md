# Crimson Radar — Customer Churn Early-Warning & Retention Radar

<div align="center">

![Application ID](https://img.shields.io/badge/App%20ID-50-green?style=for-the-badge)
![Tauri v2](https://img.shields.io/badge/Tauri-v2.0-orange?style=for-the-badge&logo=tauri)
![Rust Backend](https://img.shields.io/badge/Rust-2021%20Edition-red?style=for-the-badge&logo=rust)
![React 19](https://img.shields.io/badge/React-19.0-blue?style=for-the-badge&logo=react)
![SQLite WAL](https://img.shields.io/badge/SQLite-Embedded%20WAL-003B57?style=for-the-badge&logo=sqlite)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

**Customer retention radar that ingests real-time product telemetry, tracks 30-day behavioral usage drop-offs in SQLite, calculates weighted health scores, and synthesizes tailored AI save playbooks.**

[Live Documentation](https://hsini.dev) • [Architecture Specification](./SPEC.md) • [Report Issue](https://github.com/hsinidev/50-customer-churn-early-warning-system/issues)

</div>

---

## ⚡ Overview

**Crimson Radar — Customer Churn Early-Warning & Retention Radar (`50-customer-churn-early-warning-system`)** is an enterprise-grade desktop automation application designed for **Customer Success Engineering, Behavioral Telemetry, Health Scoring & Churn Prevention**. Built with **Tauri v2**, an embedded **Rust backend**, **SQLite Write-Ahead Logging (`WAL`) local storage**, and a **React 19 + Tailwind CSS** frontend, this workstation operates completely offline with zero external server dependencies, providing sub-millisecond local latency, data privacy, and built-in multi-model AI orchestration (Google Gemini, OpenAI ChatGPT, and local Ollama).

---

## 🎨 Visual Identity & Design System

- **Theme**: Crimson Radar (Customer Health & Churn Prevention Cockpit)
- **Base Canvas (`bg-base`)**: `#04060a` — Deep dark desktop background.
- **Surface Elevation (`surface`)**: `#0a0f1c` — High-contrast container cards.
- **Primary Accent (`accent`)**: `#dc2626` — Focus indicators, active status badges, and telemetry sparklines.
- **Typography**: `Plus Jakarta Sans` & `Inter` for crisp UI controls, paired with `JetBrains Mono` for telemetry values, currency, and IDs.

---

## 🌟 Key Capabilities & Feature Highlights

- 🚨 Real-Time Churn Early Warning: Flags customer usage drop-offs and champion inactivity 30+ days before renewal dates.
- 📈 30-Day Behavioral Telemetry Sparklines: Visualizes Daily Active Users (DAU), core feature actions, and ticket sentiments.
- 🤖 AI Retention Save Playbook: Synthesizes personalized executive re-engagement emails with 1-click dispatch.
- 💰 Revenue-at-Risk Meter: Live telemetry tracking at-risk ARR, saved quarterly revenue, and intervention speed.
- 📦 Standalone Offline Desktop Host: Self-contained Windows executable with embedded SQLite database.

---

## 🏗️ Architecture & Data Flow

```mermaid
graph TD
    A["User Interaction / External Webhooks"] --> B["Tauri v2 Native Rust Core"]
    B --> C["Embedded SQLite WAL Database"]
    C --> D["Fast Query Engine & State Cache"]
    D --> E["Tauri IPC Command Channel"]
    E --> F["React 19 High-Density Operations Canvas"]
    F --> G["Universal Multi-Model AI Engine (Gemini / OpenAI / Ollama)"]
    G --> H["Automated Local Action Execution & Export"]
```

---

## 🗄️ Embedded Database Schema (`rusqlite`)

The application persists all state in a local SQLite database utilizing Write-Ahead Logging (`WAL`) mode for concurrent reads and sub-millisecond transactions:

| Table Name | Description |
| :--- | :--- |
| `customer_accounts` | Account IDs, company names, ARR values, primary contacts, CSMs, health scores, and risk levels |
| `usage_daily_snapshots` | Daily active user counts, core action volumes, and open support tickets |
| `retention_playbooks` | Detected issue summaries, recommended strategies, outreach email drafts, and statuses |

---

## 🔌 Tauri v2 Native IPC Command Interface

| Command | Purpose |
| :--- | :--- |
| `fetch_accounts_data` | Loads at-risk account queue, revenue-at-risk telemetry, and 30-day sparklines |
| `generate_retention_playbook` | AI-assisted generation of customized executive retention playbook |
| `dispatch_retention_campaign` | Dispatches retention outreach and records CRM tracking status |
| `rescore_fleet_health` | Re-evaluates health scores based on moving average usage data |

---

## 📦 Dual-Distribution Directory Structure

```text
apps/50-customer-churn-early-warning-system/dist/
├── desktop/
│   └── 50-customer-churn-early-warning-system.exe      # Standalone Portable Windows Binary (Embedded SQLite + UI Assets)
└── web/
    ├── index.html          # Minified SPA Web Production Entrypoint
    └── assets/             # Optimized CSS & JavaScript Chunks
```

---

## 🚀 Getting Started & Local Development

### Prerequisites
1. **Node.js & pnpm**: Node.js `v20+` and pnpm `v9+` (`npm install -g pnpm`)
2. **Rust Toolchain**: `rustup default stable-x86_64-pc-windows-msvc`
3. **C++ Build Tools**: Visual Studio 2022 C++ Build Tools (MSVC v143)
4. **WebView2 Runtime**: Installed natively on Windows 10/11

### 1. Launch in Development Mode
```bash
# From the repository root
pnpm --filter @apps/50-customer-churn-early-warning-system dev

# Or launch with Tauri native desktop window
pnpm --filter @apps/50-customer-churn-early-warning-system tauri dev
```

### 2. Build Web Distribution (VPS / Cloud Hosting)
```bash
pnpm --filter @apps/50-customer-churn-early-warning-system build
# Output will be located in apps/50-customer-churn-early-warning-system/dist/web/
```

### 3. Build Standalone Portable Desktop Executable
```bash
pnpm --filter @apps/50-customer-churn-early-warning-system exec tauri build --no-bundle
# Output standalone executable will be located in apps/50-customer-churn-early-warning-system/dist/desktop/50-customer-churn-early-warning-system.exe
```

---

## 🧠 Universal Multi-Model AI Engine

This application incorporates an in-app Multi-Model AI Engine allowing users to choose their preferred provider or run completely offline without an API key:

1. **Google Gemini**: High-speed cloud reasoning via `gemini-1.5-flash` or `gemini-1.5-pro`.
2. **OpenAI ChatGPT**: Flagship cloud reasoning via `gpt-4o-mini` or `gpt-4o`.
3. **Local Ollama (100% Offline & Private)**: Local LLM inference via `http://localhost:11434` (`llama3.2`, `deepseek-r1`, `mistral`, `qwen2.5`) for zero-token cost and complete privacy.

---

## 🛡️ License & Author

- **Author**: HSINI MOHAMED (<contact@hsini.dev>)
- **Repository**: [https://github.com/hsinidev/50-customer-churn-early-warning-system](https://github.com/hsinidev/50-customer-churn-early-warning-system)
- **License**: MIT License — Free for commercial and private use.
