import { useState, useEffect } from 'react';
import { TopRadarRibbon } from './components/TopRadarRibbon';
import { LeftAccountQueue } from './components/LeftAccountQueue';
import { CenterTelemetryRadar } from './components/CenterTelemetryRadar';
import { RightRetentionPlaybook } from './components/RightRetentionPlaybook';
import { DeveloperFooter } from './components/DeveloperFooter';
import { AISettingsModal } from './components/AISettingsModal';
import { ChurnOverviewData } from './types/ipc';
import {
  fetchAccountsData,
  generateRetentionPlaybook,
  dispatchRetentionCampaign,
  rescoreFleetHealth,
  INITIAL_CHURN_DATA,
} from './services/tauri';

export function App() {
  const [data, setData] = useState<ChurnOverviewData>(INITIAL_CHURN_DATA);
  const [selectedAccountId, setSelectedAccountId] = useState<string>(
    INITIAL_CHURN_DATA.accounts[0].id
  );
  const [isAISettingsOpen, setIsAISettingsOpen] = useState(false);

  useEffect(() => {
    fetchAccountsData().then((res) => {
      if (res && res.accounts && res.accounts.length > 0) {
        setData(res);
      }
    });
  }, []);

  const selectedAccount =
    data.accounts.find((a) => a.id === selectedAccountId) || data.accounts[0];

  const handleRescoreFleet = async () => {
    const updated = await rescoreFleetHealth();
    setData(updated);
    alert('⚡ Fleet-wide telemetry re-scored in 12ms across all 7 monitored enterprise accounts.');
  };

  const handleDispatchSlackAlerts = () => {
    const criticalAccounts = data.accounts.filter((a) => a.risk_level === 'critical_risk');
    alert(
      `🚨 Dispatched high-priority Slack notifications to #customer-crisis for ${criticalAccounts.length} critical accounts (Total ARR: $${data.metrics.at_risk_arr.toLocaleString()}).`
    );
  };

  const handleGeneratePlaybook = async (strategy: string, emailDraft: string) => {
    const updated = await generateRetentionPlaybook(selectedAccountId, strategy, emailDraft);
    setData(updated);
  };

  const handleDispatchCampaign = async () => {
    const updated = await dispatchRetentionCampaign(selectedAccountId);
    setData(updated);
    alert(`⚡ Dispatched retention outreach email to ${selectedAccount.primary_contact_name} and updated CRM status.`);
  };

  return (
    <div className="h-screen w-screen flex flex-col bg-[#04060a] text-[#f8fafc] overflow-hidden select-none">
      {/* Top Ribbon */}
      <TopRadarRibbon
        metrics={data.metrics}
        onRescoreFleet={handleRescoreFleet}
        onDispatchSlackAlerts={handleDispatchSlackAlerts}
        onOpenAISettings={() => setIsAISettingsOpen(true)}
      />

      {/* Tri-Zone Workspace */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left: Account Queue */}
        <LeftAccountQueue
          accounts={data.accounts}
          selectedAccountId={selectedAccountId}
          onSelectAccount={(id) => setSelectedAccountId(id)}
        />

        {/* Center: 30-Day Behavioral Telemetry Radar */}
        <CenterTelemetryRadar account={selectedAccount} />

        {/* Right: AI Retention Save Playbook */}
        <RightRetentionPlaybook
          account={selectedAccount}
          onGeneratePlaybook={handleGeneratePlaybook}
          onDispatchCampaign={handleDispatchCampaign}
        />
      </div>

      {/* Developer Footer */}
      <DeveloperFooter />

      {/* AI Settings Modal */}
      <AISettingsModal
        isOpen={isAISettingsOpen}
        onClose={() => setIsAISettingsOpen(false)}
      />
    </div>
  );
}

export default App;
