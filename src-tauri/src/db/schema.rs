pub const CREATE_SCHEMA_SQL: &str = r#"
PRAGMA journal_mode = WAL;
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS customer_accounts (
    id TEXT PRIMARY KEY,
    company_name TEXT NOT NULL,
    arr_value REAL NOT NULL,
    primary_contact_name TEXT NOT NULL,
    primary_contact_email TEXT NOT NULL,
    csm_assigned TEXT NOT NULL,
    renewal_date TEXT NOT NULL,
    current_health_score INTEGER NOT NULL,
    risk_level TEXT CHECK(risk_level IN ('healthy', 'moderate_risk', 'critical_risk')) NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS usage_daily_snapshots (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    account_id TEXT NOT NULL REFERENCES customer_accounts(id) ON DELETE CASCADE,
    snapshot_date TEXT NOT NULL,
    active_users_count INTEGER NOT NULL,
    core_actions_performed INTEGER NOT NULL,
    support_tickets_opened INTEGER DEFAULT 0,
    UNIQUE(account_id, snapshot_date)
);

CREATE TABLE IF NOT EXISTS retention_playbooks (
    id TEXT PRIMARY KEY,
    account_id TEXT NOT NULL REFERENCES customer_accounts(id) ON DELETE CASCADE,
    detected_issue_summary TEXT NOT NULL,
    recommended_strategy TEXT NOT NULL,
    outreach_email_draft TEXT NOT NULL,
    status TEXT CHECK(status IN ('draft', 'dispatched', 'saved', 'churned')) DEFAULT 'draft',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_accounts_risk ON customer_accounts(risk_level, arr_value DESC);
CREATE INDEX IF NOT EXISTS idx_snapshots_account ON usage_daily_snapshots(account_id, snapshot_date);
"#;
