import React from 'react';
import { Database, Cpu, Radio, ShieldAlert } from 'lucide-react';

export const DeveloperFooter: React.FC = () => {
  return (
    <footer className="h-7 bg-[#0a0f1c] border-t border-[#1d2c4b] px-4 flex items-center justify-between text-[11px] font-mono text-[#94a3b8] shrink-0">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1.5 text-[#10b981]">
          <Radio className="w-3.5 h-3.5 animate-pulse" />
          <span>Telemetry Ingest: Port 8084 (Segment / PostHog Live)</span>
        </div>
        <div className="w-[1px] h-3.5 bg-[#1d2c4b]" />
        <div className="flex items-center gap-1.5">
          <Database className="w-3.5 h-3.5 text-[#dc2626]" />
          <span>rusqlite: churn_radar.db (WAL Mode)</span>
        </div>
        <div className="w-[1px] h-3.5 bg-[#1d2c4b]" />
        <div className="flex items-center gap-1.5">
          <ShieldAlert className="w-3.5 h-3.5 text-[#f59e0b]" />
          <span>Weighted Churn Risk Engine: Active</span>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <span>Scoring Latency: 12ms</span>
        <div className="w-[1px] h-3.5 bg-[#1d2c4b]" />
        <span className="text-[#dc2626]">Tauri v2 Native Desktop Host</span>
      </div>
    </footer>
  );
};
