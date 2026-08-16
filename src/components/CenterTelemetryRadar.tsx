import React from 'react';
import { Activity, TrendingDown, TrendingUp, AlertTriangle, ShieldCheck, UserCheck, CheckCircle2, Ticket } from 'lucide-react';
import { CustomerAccount } from '../types/ipc';

interface CenterTelemetryRadarProps {
  account: CustomerAccount;
}

export const CenterTelemetryRadar: React.FC<CenterTelemetryRadarProps> = ({ account }) => {
  const maxDau = Math.max(...account.dau_trend_30d, 1);
  const minDau = Math.min(...account.dau_trend_30d);
  const firstDau = account.dau_trend_30d[0] || 1;
  const lastDau = account.dau_trend_30d[account.dau_trend_30d.length - 1] || 1;
  const dropPct = Math.round(((lastDau - firstDau) / firstDau) * 100);

  return (
    <div className="flex-1 bg-[#04060a] flex flex-col overflow-y-auto p-6 space-y-6">
      {/* Account Telemetry Overview Banner */}
      <div className="bg-[#0a0f1c] border border-[#1d2c4b] rounded-2xl p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-[#1d2c4b] pb-4">
          <div>
            <div className="flex items-center gap-3">
              <h2 className="text-xl font-bold text-white tracking-tight">{account.company_name}</h2>
              <span className={`px-2.5 py-0.5 rounded-full text-xs font-mono font-bold uppercase border ${
                account.risk_level === 'critical_risk'
                  ? 'bg-[#dc2626]/20 text-[#dc2626] border-[#dc2626]/40'
                  : account.risk_level === 'moderate_risk'
                  ? 'bg-[#f59e0b]/20 text-[#f59e0b] border-[#f59e0b]/40'
                  : 'bg-[#10b981]/20 text-[#10b981] border-[#10b981]/40'
              }`}>
                {account.risk_level.replace('_', ' ')}
              </span>
            </div>
            <p className="text-xs text-[#94a3b8] font-mono mt-1">
              Account ID: <code className="text-white">{account.id}</code> • CSM: <strong className="text-white">{account.csm_assigned}</strong>
            </p>
          </div>

          <div className="text-right">
            <div className="text-2xl font-bold font-mono text-white">${account.arr_value.toLocaleString()}</div>
            <span className="text-xs font-mono text-[#f59e0b]">Annual Contract Value (ARR)</span>
          </div>
        </div>

        {/* 3 Metrics Cards */}
        <div className="grid grid-cols-3 gap-4 text-xs font-mono">
          <div className="bg-[#04060a] p-4 rounded-xl border border-[#1d2c4b] space-y-1">
            <span className="text-[#94a3b8]">Overall Health Score</span>
            <div className="flex items-center justify-between">
              <span className={`text-2xl font-bold ${
                account.current_health_score < 40 ? 'text-[#dc2626]' : account.current_health_score < 70 ? 'text-[#f59e0b]' : 'text-[#10b981]'
              }`}>
                {account.current_health_score}/100
              </span>
              <span className="text-[11px] text-[#94a3b8]">Target: &gt; 80</span>
            </div>
          </div>

          <div className="bg-[#04060a] p-4 rounded-xl border border-[#1d2c4b] space-y-1">
            <span className="text-[#94a3b8]">30-Day DAU Trajectory</span>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-2xl font-bold">
                {dropPct < 0 ? (
                  <span className="text-[#dc2626] flex items-center gap-1">
                    <TrendingDown className="w-5 h-5" />
                    {dropPct}%
                  </span>
                ) : (
                  <span className="text-[#10b981] flex items-center gap-1">
                    <TrendingUp className="w-5 h-5" />
                    +{dropPct}%
                  </span>
                )}
              </div>
              <span className="text-[11px] text-[#94a3b8]">{firstDau} → {lastDau} DAU</span>
            </div>
          </div>

          <div className="bg-[#04060a] p-4 rounded-xl border border-[#1d2c4b] space-y-1">
            <span className="text-[#94a3b8]">Renewal Countdown</span>
            <div className="flex items-center justify-between">
              <span className="text-2xl font-bold text-[#06b6d4]">
                {account.renewal_date}
              </span>
              <span className="text-[11px] text-[#94a3b8]">Auto-Renew Watch</span>
            </div>
          </div>
        </div>
      </div>

      {/* 30-Day Behavioral Telemetry Sparkline & Bar Chart */}
      <div className="bg-[#0a0f1c] border border-[#1d2c4b] rounded-2xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-[#06b6d4]" />
            <h3 className="font-bold text-xs uppercase tracking-wider text-white">
              30-Day Daily Active User (DAU) Telemetry Radar
            </h3>
          </div>
          <span className="text-xs font-mono text-[#94a3b8]">Ingested via Port 8084</span>
        </div>

        {/* Interactive 30-Day Bars */}
        <div className="h-44 bg-[#04060a] rounded-xl border border-[#1d2c4b] p-4 flex items-end justify-between gap-1.5">
          {account.dau_trend_30d.map((val, idx) => {
            const heightPercent = Math.max(8, Math.round((val / maxDau) * 100));
            const barColor =
              account.risk_level === 'critical_risk' && idx > 20
                ? 'bg-[#dc2626] hover:bg-[#ef4444]'
                : account.risk_level === 'moderate_risk'
                ? 'bg-[#f59e0b] hover:bg-[#fbbf24]'
                : 'bg-[#06b6d4] hover:bg-[#22d3ee]';

            return (
              <div key={idx} className="flex-1 flex flex-col items-center gap-1 group relative">
                <div
                  style={{ height: `${heightPercent}%` }}
                  className={`w-full rounded-t transition-all cursor-pointer ${barColor}`}
                />
                {/* Tooltip on hover */}
                <div className="absolute -top-9 opacity-0 group-hover:opacity-100 bg-[#121b2f] text-white text-[10px] font-mono px-2 py-1 rounded shadow-lg border border-[#1d2c4b] pointer-events-none transition-all z-20 whitespace-nowrap">
                  Day {idx + 1}: {val} DAU
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex items-center justify-between text-[11px] font-mono text-[#94a3b8] pt-1">
          <span>30 Days Ago ({firstDau} Active Users)</span>
          <span className="text-[#06b6d4]">● Daily Telemetry Pulse</span>
          <span>Today ({lastDau} Active Users)</span>
        </div>
      </div>

      {/* Diagnostics Risk Factors */}
      <div className="bg-[#0a0f1c] border border-[#1d2c4b] rounded-2xl p-6 space-y-3">
        <h4 className="font-bold text-xs uppercase tracking-wider text-white">Root-Cause Telemetry Breakdown</h4>
        <div className="grid grid-cols-2 gap-3 text-xs">
          <div className="p-3.5 bg-[#04060a] border border-[#1d2c4b] rounded-xl flex items-start gap-3">
            <UserCheck className="w-4 h-4 text-[#f59e0b] shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-white">Primary Champion Engagement</span>
              <p className="text-[11px] text-[#94a3b8] mt-0.5">
                {account.primary_contact_name} ({account.primary_contact_email})
              </p>
            </div>
          </div>

          <div className="p-3.5 bg-[#04060a] border border-[#1d2c4b] rounded-xl flex items-start gap-3">
            <Ticket className="w-4 h-4 text-[#dc2626] shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-white">Support Ticket Sentiment</span>
              <p className="text-[11px] text-[#94a3b8] mt-0.5">
                {account.risk_level === 'critical_risk' ? '2 open blockers unresolved > 5 days' : 'Zero open high-severity tickets'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
