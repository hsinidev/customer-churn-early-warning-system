import React, { useState } from 'react';
import { Bot, Send, Copy, Check, Sparkles, ShieldAlert, Mail, ArrowRight, Play } from 'lucide-react';
import { CustomerAccount } from '../types/ipc';

interface RightRetentionPlaybookProps {
  account: CustomerAccount;
  onGeneratePlaybook: (strategy: string, emailDraft: string) => void;
  onDispatchCampaign: () => void;
}

export const RightRetentionPlaybook: React.FC<RightRetentionPlaybookProps> = ({
  account,
  onGeneratePlaybook,
  onDispatchCampaign,
}) => {
  const [copied, setCopied] = useState(false);
  const playbook = account.playbook;

  const defaultStrategy = `Offer complimentary 1-on-1 technical architecture review with Founding Systems Architect to resolve background worker synchronization blockers.`;
  const defaultDraft = `Subject: Quick check-in regarding ${account.company_name}'s automation performance\n\nHi ${account.primary_contact_name.split(' ')[0]},\n\nI noticed your team ran into a couple of performance bottlenecks with the recent background worker synchronization.\n\nI'd love to connect you directly with our Principal Systems Architect for a 20-minute working session this Thursday to get everything running smoothly.\n\nLet me know what time works best for you!\n\nBest regards,\nCustomer Engineering Team`;

  const handleSynthesize = () => {
    onGeneratePlaybook(defaultStrategy, defaultDraft);
  };

  const handleCopy = () => {
    if (playbook?.outreach_email_draft) {
      navigator.clipboard.writeText(playbook.outreach_email_draft);
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    }
  };

  return (
    <div className="w-[420px] bg-[#0a0f1c] border-l border-[#1d2c4b] flex flex-col shrink-0 overflow-y-auto p-5 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#1d2c4b] pb-4">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[#dc2626]" />
          <h3 className="font-bold text-xs uppercase tracking-wider text-white">AI Retention Save Playbook</h3>
        </div>
        {playbook ? (
          <span className={`px-2 py-0.5 rounded text-[11px] font-mono uppercase font-bold border ${
            playbook.status === 'dispatched'
              ? 'bg-[#10b981]/20 text-[#10b981] border-[#10b981]/40'
              : 'bg-[#f59e0b]/20 text-[#f59e0b] border-[#f59e0b]/40'
          }`}>
            {playbook.status}
          </span>
        ) : (
          <span className="text-[11px] font-mono text-[#94a3b8]">Ready to Synthesize</span>
        )}
      </div>

      {/* Playbook Content */}
      {playbook ? (
        <div className="space-y-4">
          {/* Strategy Card */}
          <div className="p-4 bg-[#121b2f] border border-[#1d2c4b] rounded-xl space-y-2">
            <div className="flex items-center gap-2 text-white text-xs font-bold">
              <Bot className="w-4 h-4 text-[#06b6d4]" />
              <span>Recommended Intervention Strategy</span>
            </div>
            <p className="text-xs text-[#94a3b8] leading-relaxed">
              {playbook.recommended_strategy}
            </p>
          </div>

          {/* Email Draft Box */}
          <div className="p-4 bg-[#04060a] border border-[#1d2c4b] rounded-xl space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-white text-xs font-bold">
                <Mail className="w-4 h-4 text-[#f59e0b]" />
                <span>Executive Outreach Email</span>
              </div>
              <button
                onClick={handleCopy}
                className="flex items-center gap-1 text-[11px] font-mono text-[#06b6d4] hover:text-white transition-all cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied!' : 'Copy Draft'}</span>
              </button>
            </div>

            <textarea
              readOnly
              value={playbook.outreach_email_draft}
              className="w-full bg-[#0a0f1c] border border-[#1d2c4b] rounded-lg p-3 text-xs font-mono text-[#f8fafc] leading-relaxed resize-none focus:outline-none"
              rows={8}
            />
          </div>

          {/* Action Buttons */}
          <div className="space-y-2 pt-2">
            {playbook.status !== 'dispatched' ? (
              <button
                onClick={onDispatchCampaign}
                className="w-full flex items-center justify-center gap-2 py-2.5 bg-[#dc2626] hover:bg-[#b91c1c] text-white text-xs font-bold rounded-xl shadow-lg shadow-red-950/40 transition-all cursor-pointer active:scale-95"
              >
                <Send className="w-4 h-4" />
                <span>Dispatch Outreach via Mailgun & Log CRM</span>
              </button>
            ) : (
              <div className="w-full flex items-center justify-center gap-2 py-2.5 bg-[#10b981]/20 text-[#10b981] border border-[#10b981]/40 rounded-xl text-xs font-mono font-bold">
                <Check className="w-4 h-4" />
                <span>Outreach Dispatched & Tracked in Salesforce</span>
              </div>
            )}

            <button
              onClick={() => alert(`Scheduled priority 1-on-1 technical review for ${account.company_name} with Solutions Architect on Google Calendar.`)}
              className="w-full flex items-center justify-center gap-2 py-2 bg-[#121b2f] hover:bg-[#1d2c4b] text-white text-xs font-semibold rounded-xl border border-[#1d2c4b] transition-all cursor-pointer"
            >
              <span>Schedule VIP Working Session</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="p-6 bg-[#121b2f] border border-[#1d2c4b] rounded-2xl text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-[#dc2626]/20 border border-[#dc2626]/40 flex items-center justify-center text-[#dc2626] mx-auto">
            <Sparkles className="w-6 h-6 animate-bounce" />
          </div>
          <div>
            <h4 className="font-bold text-sm text-white">No Active Playbook</h4>
            <p className="text-xs text-[#94a3b8] mt-1 leading-relaxed">
              Synthesize a tailored retention recovery plan using local AI analysis of {account.company_name}'s usage drop-off patterns.
            </p>
          </div>

          <button
            onClick={handleSynthesize}
            className="w-full flex items-center justify-center gap-2 py-2.5 bg-[#dc2626] hover:bg-[#b91c1c] text-white text-xs font-bold rounded-xl shadow-lg shadow-red-950/40 transition-all cursor-pointer active:scale-95"
          >
            <Bot className="w-4 h-4" />
            <span>Synthesize AI Save Playbook</span>
          </button>
        </div>
      )}

      {/* Historical Save Metrics */}
      <div className="p-4 bg-[#04060a] border border-[#1d2c4b] rounded-xl space-y-2 text-xs font-mono">
        <span className="text-[#94a3b8] font-bold">Fleet Retention Playbook Stats:</span>
        <div className="flex items-center justify-between text-[#10b981]">
          <span>Playbook Success Rate:</span>
          <strong>84.2%</strong>
        </div>
        <div className="flex items-center justify-between text-[#06b6d4]">
          <span>Avg Saves / Month:</span>
          <strong>$47,500 ARR</strong>
        </div>
      </div>
    </div>
  );
};
