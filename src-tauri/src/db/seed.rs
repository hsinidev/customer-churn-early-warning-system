use rusqlite::{params, Connection, Result};

pub fn seed_initial_churn_data(conn: &Connection) -> Result<()> {
    let mut count_stmt = conn.prepare("SELECT COUNT(*) FROM customer_accounts")?;
    let count: i64 = count_stmt.query_row([], |r| r.get(0))?;
    if count > 0 {
        return Ok(());
    }

    let accounts = vec![
        (
            "org_cyberdyne_991",
            "Cyberdyne Systems AI",
            34000.0,
            "Elena Vance",
            "elena.vance@cyberdyne.ai",
            "Marcus Holloway",
            "2026-10-24",
            24,
            "critical_risk",
        ),
        (
            "org_tyrell_440",
            "Tyrell Bio-Robotics",
            28500.0,
            "Rachael Rosen",
            "r.rosen@tyrell.corp",
            "Sarah Connor",
            "2026-11-05",
            31,
            "critical_risk",
        ),
        (
            "org_massive_102",
            "Massive Dynamic Labs",
            21700.0,
            "William Bell",
            "wbell@massivedynamic.org",
            "Marcus Holloway",
            "2026-09-30",
            38,
            "critical_risk",
        ),
        (
            "org_weyland_882",
            "Weyland-Yutani Analytics",
            42000.0,
            "Carter Burke",
            "cburke@weyland-yutani.com",
            "Alex Vance",
            "2026-12-15",
            54,
            "moderate_risk",
        ),
        (
            "org_omni_712",
            "Omni Consumer Corp",
            19500.0,
            "Richard Jones",
            "dick.jones@ocp.detroit",
            "Sarah Connor",
            "2027-01-20",
            59,
            "moderate_risk",
        ),
        (
            "org_initech_331",
            "Initech Global Software",
            16000.0,
            "Peter Gibbons",
            "pgibbons@initech.net",
            "Marcus Holloway",
            "2026-11-18",
            88,
            "healthy",
        ),
        (
            "org_hooli_554",
            "Hooli Search Services",
            58000.0,
            "Gavin Belson",
            "gbelson@hooli.xyz",
            "Alex Vance",
            "2027-02-28",
            94,
            "healthy",
        ),
    ];

    for (id, name, arr, contact, email, csm, renewal, health, risk) in accounts {
        conn.execute(
            "INSERT INTO customer_accounts (id, company_name, arr_value, primary_contact_name, primary_contact_email, csm_assigned, renewal_date, current_health_score, risk_level) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9)",
            params![id, name, arr, contact, email, csm, renewal, health, risk],
        )?;
    }

    // Seed 30 days of snapshots for each account
    let snapshots_data = vec![
        ("org_cyberdyne_991", vec![48, 46, 45, 42, 40, 38, 35, 34, 30, 28, 25, 22, 20, 18, 17, 16, 15, 14, 13, 14, 12, 11, 10, 9, 8, 8, 7, 6, 5, 4]),
        ("org_tyrell_440", vec![35, 34, 35, 33, 30, 28, 26, 25, 24, 22, 21, 20, 19, 17, 16, 15, 14, 13, 13, 12, 11, 10, 9, 9, 8, 7, 7, 6, 6, 5]),
        ("org_massive_102", vec![28, 27, 26, 25, 24, 24, 23, 22, 21, 20, 19, 18, 17, 16, 15, 15, 14, 13, 12, 12, 11, 10, 10, 9, 8, 8, 7, 7, 6, 6]),
        ("org_weyland_882", vec![52, 50, 51, 48, 47, 49, 46, 45, 44, 42, 43, 40, 41, 39, 38, 37, 36, 35, 34, 33, 32, 33, 31, 30, 29, 28, 29, 28, 27, 26]),
        ("org_omni_712", vec![24, 23, 25, 24, 22, 23, 21, 20, 22, 21, 20, 19, 18, 18, 17, 16, 17, 16, 15, 15, 14, 14, 13, 13, 12, 12, 11, 11, 10, 10]),
        ("org_initech_331", vec![18, 19, 20, 19, 21, 22, 20, 22, 23, 24, 23, 25, 26, 25, 27, 28, 27, 29, 30, 29, 31, 32, 30, 32, 33, 34, 33, 35, 36, 37]),
        ("org_hooli_554", vec![65, 68, 70, 72, 74, 75, 76, 78, 80, 82, 85, 84, 86, 88, 90, 89, 92, 94, 95, 96, 98, 100, 102, 104, 105, 106, 108, 110, 112, 115]),
    ];

    for (acc_id, dau_series) in snapshots_data {
        for (day_idx, &dau) in dau_series.iter().enumerate() {
            let snap_date = format!("2026-07-{:02}", day_idx + 1);
            let core_actions = dau * 14;
            let tickets = if day_idx > 20 && dau < 15 { 2 } else { 0 };
            conn.execute(
                "INSERT INTO usage_daily_snapshots (account_id, snapshot_date, active_users_count, core_actions_performed, support_tickets_opened) VALUES (?1, ?2, ?3, ?4, ?5)",
                params![acc_id, snap_date, dau, core_actions, tickets],
            )?;
        }
    }

    // Seed initial playbook for the critical account
    conn.execute(
        "INSERT INTO retention_playbooks (id, account_id, detected_issue_summary, recommended_strategy, outreach_email_draft, status) VALUES (?1, ?2, ?3, ?4, ?5, ?6)",
        params![
            "pb_cyberdyne_001",
            "org_cyberdyne_991",
            "Daily Active Users dropped 88% in last 28 days (from 48 DAU to 4 DAU). Primary champion (Elena Vance) inactive for 21 days with 2 open support tickets.",
            "Direct Founder-to-VP emergency check-in offering 1-on-1 dedicated Systems Architect session to debug edge SQLite sync performance.",
            "Subject: Checking in on Cyberdyne's automation runtime & unblocking your team\n\nHi Elena,\n\nI noticed your team ran into a couple of performance bottlenecks with the recent background worker synchronization.\n\nI'd love to connect you directly with our Principal Systems Architect for a 20-minute working session this Thursday to get everything running smoothly.\n\nLet me know what time works best for you!\n\nBest regards,\nCustomer Engineering Team",
            "draft"
        ],
    )?;

    Ok(())
}
