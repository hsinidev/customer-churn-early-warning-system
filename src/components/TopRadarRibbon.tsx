import React from 'react';
import { Radar, AlertTriangle, RefreshCw, Send, Sliders, ShieldAlert } from 'lucide-react';
import { ChurnOverviewMetrics } from '../types/ipc';

interface TopRadarRibbonProps {
  metrics: ChurnOverviewMetrics;
  onRescoreFleet: () => void;
  onDispatchSlackAlerts: () => void;
  onOpenAISettings: () => void;
}

export const TopRadarRibbon: React.FC<TopRadarRibbonProps> = ({
  metrics,
  onRescoreFleet,
  onDispatchSlackAlerts,
  onOpenAISettings,
}) => {
  return (
    <div className="h-[72px] bg-[#0a0f1c] border-b border-[#1d2c4b] px-6 flex items-center justify-between shrink-0">
      {/* Left: App Title & Status */}
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 rounded-xl bg-[#dc2626]/20 border border-[#dc2626]/50 flex items-center justify-center text-[#dc2626] relative">
          <Radar className="w-5 h-5 animate-spin" style={{ animationDuration: '6s' }} />
          <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-[#dc2626] animate-ping" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-bold text-white text-base tracking-tight">Crimson Radar & Retention Cockpit</h1>
            <span className="px-2 py-0.5 rounded-full text-xs font-mono bg-[#dc2626]/20 text-[#dc2626] border border-[#dc2626]/40 flex items-center gap-1">
              <ShieldAlert className="w-3 h-3" />
              <span>{metrics.critical_accounts} Critical Accounts</span>
            </span>
          </div>
          <p className="text-xs text-[#94a3b8] font-mono">
            Telemetry Stream: <span className="text-[#10b981]">{metrics.telemetry_stream_status}</span>
          </p>
        </div>
      </div>

      {/* Center: Live Revenue Telemetry Meters */}
      <div className="hidden lg:flex items-center gap-6 bg-[#04060a] px-5 py-2 rounded-lg border border-[#1d2c4b] text-xs font-mono">
        <div>
          <span className="text-[#94a3b8]">At-Risk ARR: </span>
          <strong className="text-[#dc2626]">${metrics.at_risk_arr.toLocaleString()}</strong>
        </div>
        <span className="text-[#1d2c4b]">•</span>
        <div>
          <span className="text-[#94a3b8]">Saved ARR (Q3): </span>
          <strong className="text-[#10b981]">${metrics.recovered_arr_quarter.toLocaleString()}</strong>
        </div>
        <span className="text-[#1d2c4b]">•</span>
        <div>
          <span className="text-[#94a3b8]">Avg Intervention: </span>
          <strong className="text-[#f59e0b]">&lt; {metrics.avg_intervention_hours}h</strong>
        </div>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-3">
        <button
          onClick={onRescoreFleet}
          className="flex items-center gap-1.5 px-3 py-2 bg-[#121b2f] hover:bg-[#1d2c4b] text-[#f8fafc] text-xs font-semibold rounded-lg border border-[#1d2c4b] transition-all cursor-pointer active:scale-95"
          title="Re-calculate moving average drop-offs across fleet"
        >
          <RefreshCw className="w-3.5 h-3.5 text-[#06b6d4]" />
          <span>Re-Score Fleet</span>
        </button>

        <button
          onClick={onDispatchSlackAlerts}
          className="flex items-center gap-1.5 px-3.5 py-2 bg-[#dc2626] hover:bg-[#b91c1c] text-white text-xs font-semibold rounded-lg shadow-lg shadow-red-950/40 transition-all cursor-pointer active:scale-95"
        >
          <Send className="w-3.5 h-3.5" />
          <span>Dispatch Urgent Slack Alert</span>
        </button>

        <button
          onClick={onOpenAISettings}
          className="p-2 bg-[#121b2f] hover:bg-[#1d2c4b] text-[#94a3b8] hover:text-white rounded-lg border border-[#1d2c4b] transition-all cursor-pointer"
          title="AI Model Engine Settings"
        >
          <Sliders className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
