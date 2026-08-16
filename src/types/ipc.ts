export interface RetentionPlaybook {
  id: string;
  detected_issue_summary: string;
  recommended_strategy: string;
  outreach_email_draft: string;
  status: 'draft' | 'dispatched' | 'saved' | 'churned';
}

export interface CustomerAccount {
  id: string;
  company_name: string;
  arr_value: number;
  primary_contact_name: string;
  primary_contact_email: string;
  csm_assigned: string;
  renewal_date: string;
  current_health_score: number;
  risk_level: 'healthy' | 'moderate_risk' | 'critical_risk';
  primary_reason: string;
  dau_trend_30d: number[];
  playbook?: RetentionPlaybook | null;
}

export interface ChurnOverviewMetrics {
  at_risk_arr: number;
  critical_accounts: number;
  recovered_arr_quarter: number;
  avg_intervention_hours: number;
  total_monitored_accounts: number;
  telemetry_stream_status: string;
}

export interface ChurnOverviewData {
  metrics: ChurnOverviewMetrics;
  accounts: CustomerAccount[];
}
