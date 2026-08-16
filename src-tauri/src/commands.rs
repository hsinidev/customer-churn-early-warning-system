use crate::db::DatabaseState;
use serde_json::Value;
use tauri::State;

#[tauri::command]
pub async fn fetch_accounts_data(
    db: State<'_, DatabaseState>,
) -> Result<Value, String> {
    let conn = db.conn.lock().map_err(|e| e.to_string())?;
    crate::db::queries::get_churn_overview(&conn).map_err(|e| e.to_string())
}

#[tauri::command]
pub async fn generate_retention_playbook(
    account_id: String,
    strategy: String,
    email_draft: String,
    db: State<'_, DatabaseState>,
) -> Result<Value, String> {
    let conn = db.conn.lock().map_err(|e| e.to_string())?;
    crate::db::queries::generate_or_save_playbook(&conn, &account_id, &strategy, &email_draft).map_err(|e| e.to_string())?;
    crate::db::queries::get_churn_overview(&conn).map_err(|e| e.to_string())
}

#[tauri::command]
pub async fn dispatch_retention_campaign(
    account_id: String,
    db: State<'_, DatabaseState>,
) -> Result<Value, String> {
    let conn = db.conn.lock().map_err(|e| e.to_string())?;
    crate::db::queries::dispatch_playbook(&conn, &account_id).map_err(|e| e.to_string())?;
    crate::db::queries::get_churn_overview(&conn).map_err(|e| e.to_string())
}

#[tauri::command]
pub async fn rescore_fleet_health(
    db: State<'_, DatabaseState>,
) -> Result<Value, String> {
    let conn = db.conn.lock().map_err(|e| e.to_string())?;
    crate::db::queries::rescore_fleet(&conn).map_err(|e| e.to_string())?;
    crate::db::queries::get_churn_overview(&conn).map_err(|e| e.to_string())
}
