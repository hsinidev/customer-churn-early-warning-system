import React, { useState } from 'react';
import { AlertCircle, AlertTriangle, CheckCircle, Users, DollarSign, Calendar, Filter } from 'lucide-react';
import { CustomerAccount } from '../types/ipc';

interface LeftAccountQueueProps {
  accounts: CustomerAccount[];
  selectedAccountId: string;
  onSelectAccount: (id: string) => void;
}

export const LeftAccountQueue: React.FC<LeftAccountQueueProps> = ({
  accounts,
  selectedAccountId,
  onSelectAccount,
}) => {
  const [filter, setFilter] = useState<'all' | 'critical' | 'moderate' | 'healthy'>('all');

  const filteredAccounts = accounts.filter((acc) => {
    if (filter === 'critical') return acc.risk_level === 'critical_risk';
    if (filter === 'moderate') return acc.risk_level === 'moderate_risk';
    if (filter === 'healthy') return acc.risk_level === 'healthy';
    return true;
  });

  return (
    <div className="w-[460px] bg-[#0a0f1c] border-r border-[#1d2c4b] flex flex-col shrink-0">
      {/* Header & Filter Controls */}
      <div className="p-4 border-b border-[#1d2c4b] space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-[#dc2626]" />
            <h2 className="text-xs font-bold uppercase tracking-wider text-white">At-Risk Account Queue</h2>
          </div>
          <span className="text-xs font-mono text-[#94a3b8]">{accounts.length} Accounts Monitored</span>
        </div>

        {/* Filter Pills */}
        <div className="grid grid-cols-4 gap-1.5 bg-[#04060a] p-1 rounded-lg border border-[#1d2c4b] text-[11px] font-mono">
          <button
            onClick={() => setFilter('all')}
            className={`py-1 rounded text-center transition-all cursor-pointer ${
              filter === 'all' ? 'bg-[#121b2f] text-white font-bold' : 'text-[#94a3b8] hover:text-white'
            }`}
          >
            All ({accounts.length})
          </button>
          <button
            onClick={() => setFilter('critical')}
            className={`py-1 rounded text-center transition-all cursor-pointer ${
              filter === 'critical' ? 'bg-[#dc2626]/20 text-[#dc2626] font-bold border border-[#dc2626]/40' : 'text-[#94a3b8] hover:text-white'
            }`}
          >
            Critical ({accounts.filter(a => a.risk_level === 'critical_risk').length})
          </button>
          <button
            onClick={() => setFilter('moderate')}
            className={`py-1 rounded text-center transition-all cursor-pointer ${
              filter === 'moderate' ? 'bg-[#f59e0b]/20 text-[#f59e0b] font-bold border border-[#f59e0b]/40' : 'text-[#94a3b8] hover:text-white'
            }`}
          >
            Warn ({accounts.filter(a => a.risk_level === 'moderate_risk').length})
          </button>
          <button
            onClick={() => setFilter('healthy')}
            className={`py-1 rounded text-center transition-all cursor-pointer ${
              filter === 'healthy' ? 'bg-[#10b981]/20 text-[#10b981] font-bold border border-[#10b981]/40' : 'text-[#94a3b8] hover:text-white'
            }`}
          >
            Good ({accounts.filter(a => a.risk_level === 'healthy').length})
          </button>
        </div>
      </div>

      {/* Accounts List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {filteredAccounts.map((acc) => {
          const isSelected = acc.id === selectedAccountId;

          const badgeColor =
            acc.risk_level === 'critical_risk'
              ? 'bg-[#dc2626]/20 text-[#dc2626] border-[#dc2626]/40'
              : acc.risk_level === 'moderate_risk'
              ? 'bg-[#f59e0b]/20 text-[#f59e0b] border-[#f59e0b]/40'
              : 'bg-[#10b981]/20 text-[#10b981] border-[#10b981]/40';

          return (
            <div
              key={acc.id}
              onClick={() => onSelectAccount(acc.id)}
              className={`p-4 rounded-xl border cursor-pointer transition-all ${
                isSelected
                  ? 'bg-[#121b2f] border-[#dc2626] shadow-lg shadow-red-950/20'
                  : 'bg-[#04060a] border-[#1d2c4b] hover:border-[#2d4270]'
              }`}
            >
              {/* Top Row: Company & Health Pill */}
              <div className="flex items-start justify-between gap-2 mb-2">
                <div>
                  <h3 className="font-bold text-sm text-white tracking-tight leading-tight">{acc.company_name}</h3>
                  <p className="text-[11px] text-[#94a3b8] font-mono">Contact: {acc.primary_contact_name} ({acc.csm_assigned})</p>
                </div>
                <div className={`px-2 py-0.5 rounded-md text-xs font-mono font-bold border ${badgeColor} shrink-0`}>
                  {acc.current_health_score}/100
                </div>
              </div>

              {/* Middle Row: Primary Trigger */}
              <p className="text-xs text-[#94a3b8] line-clamp-2 mb-3 bg-[#0a0f1c] p-2 rounded-lg border border-[#1d2c4b]/60">
                ⚠️ {acc.primary_reason}
              </p>

              {/* Bottom Row: ARR & Renewal */}
              <div className="flex items-center justify-between text-xs font-mono text-[#94a3b8] pt-2 border-t border-[#1d2c4b]">
                <div className="flex items-center gap-1 text-white font-bold">
                  <DollarSign className="w-3.5 h-3.5 text-[#06b6d4]" />
                  <span>${acc.arr_value.toLocaleString()} ARR</span>
                </div>
                <div className="flex items-center gap-1 text-[11px]">
                  <Calendar className="w-3 h-3 text-[#f59e0b]" />
                  <span>Renews: {acc.renewal_date}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
