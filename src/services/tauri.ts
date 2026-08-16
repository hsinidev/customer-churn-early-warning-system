import { ChurnOverviewData, CustomerAccount } from '../types/ipc';

export const INITIAL_CHURN_DATA: ChurnOverviewData = {
  metrics: {
    at_risk_arr: 84200.0,
    critical_accounts: 3,
    recovered_arr_quarter: 142500.0,
    avg_intervention_hours: 3.8,
    total_monitored_accounts: 7,
    telemetry_stream_status: 'ONLINE (Port 8084)',
  },
  accounts: [
    {
      id: 'org_cyberdyne_991',
      company_name: 'Cyberdyne Systems AI',
      arr_value: 34000.0,
      primary_contact_name: 'Elena Vance',
      primary_contact_email: 'elena.vance@cyberdyne.ai',
      csm_assigned: 'Marcus Holloway',
      renewal_date: '2026-10-24',
      current_health_score: 24,
      risk_level: 'critical_risk',
      primary_reason: 'DAU dropped from 48 to 4 in last 30 days; 2 open tickets',
      dau_trend_30d: [48, 46, 45, 42, 40, 38, 35, 34, 30, 28, 25, 22, 20, 18, 17, 16, 15, 14, 13, 14, 12, 11, 10, 9, 8, 8, 7, 6, 5, 4],
      playbook: {
        id: 'pb_cyberdyne_001',
        detected_issue_summary: 'Daily Active Users dropped 88% in last 28 days (from 48 DAU to 4 DAU). Primary champion (Elena Vance) inactive for 21 days with 2 open support tickets.',
        recommended_strategy: 'Direct Founder-to-VP emergency check-in offering 1-on-1 dedicated Systems Architect session to debug edge SQLite sync performance.',
        outreach_email_draft: 'Subject: Checking in on Cyberdyne\'s automation runtime & unblocking your team\n\nHi Elena,\n\nI noticed your team ran into a couple of performance bottlenecks with the recent background worker synchronization.\n\nI\'d love to connect you directly with our Principal Systems Architect for a 20-minute working session this Thursday to get everything running smoothly.\n\nLet me know what time works best for you!\n\nBest regards,\nCustomer Engineering Team',
        status: 'draft',
      },
    },
    {
      id: 'org_tyrell_440',
      company_name: 'Tyrell Bio-Robotics',
      arr_value: 28500.0,
      primary_contact_name: 'Rachael Rosen',
      primary_contact_email: 'r.rosen@tyrell.corp',
      csm_assigned: 'Sarah Connor',
      renewal_date: '2026-11-05',
      current_health_score: 31,
      risk_level: 'critical_risk',
      primary_reason: 'DAU dropped from 35 to 5; API rate limit warnings',
      dau_trend_30d: [35, 34, 35, 33, 30, 28, 26, 25, 24, 22, 21, 20, 19, 17, 16, 15, 14, 13, 13, 12, 11, 10, 9, 9, 8, 7, 7, 6, 6, 5],
      playbook: null,
    },
    {
      id: 'org_massive_102',
      company_name: 'Massive Dynamic Labs',
      arr_value: 21700.0,
      primary_contact_name: 'William Bell',
      primary_contact_email: 'wbell@massivedynamic.org',
      csm_assigned: 'Marcus Holloway',
      renewal_date: '2026-09-30',
      current_health_score: 38,
      risk_level: 'critical_risk',
      primary_reason: 'Core workflow actions fell 62% month-over-month',
      dau_trend_30d: [28, 27, 26, 25, 24, 24, 23, 22, 21, 20, 19, 18, 17, 16, 15, 15, 14, 13, 12, 12, 11, 10, 10, 9, 8, 8, 7, 7, 6, 6],
      playbook: null,
    },
    {
      id: 'org_weyland_882',
      company_name: 'Weyland-Yutani Analytics',
      arr_value: 42000.0,
      primary_contact_name: 'Carter Burke',
      primary_contact_email: 'cburke@weyland-yutani.com',
      csm_assigned: 'Alex Vance',
      renewal_date: '2026-12-15',
      current_health_score: 54,
      risk_level: 'moderate_risk',
      primary_reason: 'Login frequency down 35%; upcoming contract renewal in 4 months',
      dau_trend_30d: [52, 50, 51, 48, 47, 49, 46, 45, 44, 42, 43, 40, 41, 39, 38, 37, 36, 35, 34, 33, 32, 33, 31, 30, 29, 28, 29, 28, 27, 26],
      playbook: null,
    },
    {
      id: 'org_omni_712',
      company_name: 'Omni Consumer Corp',
      arr_value: 19500.0,
      primary_contact_name: 'Richard Jones',
      primary_contact_email: 'dick.jones@ocp.detroit',
      csm_assigned: 'Sarah Connor',
      renewal_date: '2027-01-20',
      current_health_score: 59,
      risk_level: 'moderate_risk',
      primary_reason: 'Key admin seat transferred; moderate activity decline',
      dau_trend_30d: [24, 23, 25, 24, 22, 23, 21, 20, 22, 21, 20, 19, 18, 18, 17, 16, 17, 16, 15, 15, 14, 14, 13, 13, 12, 12, 11, 11, 10, 10],
      playbook: null,
    },
    {
      id: 'org_initech_331',
      company_name: 'Initech Global Software',
      arr_value: 16000.0,
      primary_contact_name: 'Peter Gibbons',
      primary_contact_email: 'pgibbons@initech.net',
      csm_assigned: 'Marcus Holloway',
      renewal_date: '2026-11-18',
      current_health_score: 88,
      risk_level: 'healthy',
      primary_reason: 'Strong consistent product telemetry & engagement',
      dau_trend_30d: [18, 19, 20, 19, 21, 22, 20, 22, 23, 24, 23, 25, 26, 25, 27, 28, 27, 29, 30, 29, 31, 32, 30, 32, 33, 34, 33, 35, 36, 37],
      playbook: null,
    },
    {
      id: 'org_hooli_554',
      company_name: 'Hooli Search Services',
      arr_value: 58000.0,
      primary_contact_name: 'Gavin Belson',
      primary_contact_email: 'gbelson@hooli.xyz',
      csm_assigned: 'Alex Vance',
      renewal_date: '2027-02-28',
      current_health_score: 94,
      risk_level: 'healthy',
      primary_reason: 'Expansion candidate: 115 active DAU (+76% growth)',
      dau_trend_30d: [65, 68, 70, 72, 74, 75, 76, 78, 80, 82, 85, 84, 86, 88, 90, 89, 92, 94, 95, 96, 98, 100, 102, 104, 105, 106, 108, 110, 112, 115],
      playbook: null,
    },
  ],
};

export async function fetchAccountsData(): Promise<ChurnOverviewData> {
  if (typeof window !== 'undefined' && '__TAURI_INTERNALS__' in window) {
    try {
      const core = await import('@tauri-apps/api/core');
      return await core.invoke<ChurnOverviewData>('fetch_accounts_data');
    } catch (e) {
      console.warn('Tauri invoke fetch_accounts_data fallback:', e);
    }
  }
  return INITIAL_CHURN_DATA;
}

export async function generateRetentionPlaybook(
  accountId: string,
  strategy: string,
  emailDraft: string
): Promise<ChurnOverviewData> {
  if (typeof window !== 'undefined' && '__TAURI_INTERNALS__' in window) {
    try {
      const core = await import('@tauri-apps/api/core');
      return await core.invoke<ChurnOverviewData>('generate_retention_playbook', {
        accountId,
        strategy,
        emailDraft,
      });
    } catch (e) {
      console.warn('Tauri invoke generate_retention_playbook fallback:', e);
    }
  }
  return {
    ...INITIAL_CHURN_DATA,
    accounts: INITIAL_CHURN_DATA.accounts.map((acc) =>
      acc.id === accountId
        ? {
            ...acc,
            playbook: {
              id: `pb_${accountId}_${Date.now()}`,
              detected_issue_summary: `AI Retention Playbook generated for ${acc.company_name}.`,
              recommended_strategy: strategy,
              outreach_email_draft: emailDraft,
              status: 'draft',
            },
          }
        : acc
    ),
  };
}

export async function dispatchRetentionCampaign(accountId: string): Promise<ChurnOverviewData> {
  if (typeof window !== 'undefined' && '__TAURI_INTERNALS__' in window) {
    try {
      const core = await import('@tauri-apps/api/core');
      return await core.invoke<ChurnOverviewData>('dispatch_retention_campaign', { accountId });
    } catch (e) {
      console.warn('Tauri invoke dispatch_retention_campaign fallback:', e);
    }
  }
  return {
    ...INITIAL_CHURN_DATA,
    accounts: INITIAL_CHURN_DATA.accounts.map((acc) =>
      acc.id === accountId && acc.playbook
        ? { ...acc, playbook: { ...acc.playbook, status: 'dispatched' } }
        : acc
    ),
  };
}

export async function rescoreFleetHealth(): Promise<ChurnOverviewData> {
  if (typeof window !== 'undefined' && '__TAURI_INTERNALS__' in window) {
    try {
      const core = await import('@tauri-apps/api/core');
      return await core.invoke<ChurnOverviewData>('rescore_fleet_health');
    } catch (e) {
      console.warn('Tauri invoke rescore_fleet_health fallback:', e);
    }
  }
  return {
    ...INITIAL_CHURN_DATA,
    metrics: {
      ...INITIAL_CHURN_DATA.metrics,
      telemetry_stream_status: 'RESCORED_OK (Just Now)',
    },
  };
}
