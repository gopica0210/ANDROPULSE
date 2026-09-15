import React, { useState } from 'react';
import { useData } from '../services/dataStore';
import { 
  BellRing, 
  AlertTriangle, 
  ShieldCheck, 
  Check, 
  Filter, 
  Search, 
  ArrowRight, 
  X,
  Sparkles 
} from 'lucide-react';
import { StatusBadge } from '../components/common/StatusBadge';
import { PulseGuardModal } from '../components/intelligence/PulseGuardModal';
import { evaluatePulseGuard } from '../intelligence/pulseGuard';
import { PulseGuardEvaluation } from '../types';

interface AlertsPageProps {
  onSelectMember?: (memberId: string) => void;
  onSelectDomain?: (domainId: string) => void;
  onNavigateTab?: (tab: any) => void;
}

export const AlertsPage: React.FC<AlertsPageProps> = ({
  onSelectMember,
  onSelectDomain,
  onNavigateTab
}) => {
  const { alerts, members, dismissAlert } = useData();
  const [selectedSeverity, setSelectedSeverity] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedEvaluation, setSelectedEvaluation] = useState<PulseGuardEvaluation | null>(null);
  const [isPulseGuardModalOpen, setIsPulseGuardModalOpen] = useState(false);

  const filteredAlerts = alerts.filter(a => {
    if (selectedSeverity !== 'all' && a.severity !== selectedSeverity) return false;
    if (selectedStatus !== 'all' && a.status !== selectedStatus) return false;
    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      return (
        a.title.toLowerCase().includes(q) ||
        a.whyExplanation.toLowerCase().includes(q) ||
        a.entityName.toLowerCase().includes(q) ||
        a.type.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const handleInspectPulseGuard = (entityId: string) => {
    const member = members.find(m => m.memberId === entityId);
    if (member) {
      const evalResult = evaluatePulseGuard(member);
      setSelectedEvaluation(evalResult);
      setIsPulseGuardModalOpen(true);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-rose-400 mb-1">
            <BellRing className="w-4 h-4 text-rose-400" />
            <span>EARLY-WARNING INTELLIGENCE SYSTEM</span>
          </div>
          <h1 className="text-2xl lg:text-3xl font-extrabold text-white font-display">
            Pulse Alerts Stream ({alerts.length} Evaluated Signals)
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Validated engagement anomalies, silent contributor recognitions, and domain task alerts.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-400">Total Active:</span>
          <span className="text-xs font-bold text-white px-2.5 py-1 rounded-full bg-rose-500/20 border border-rose-500/30">
            {alerts.filter(a => a.status === 'New').length} New Alerts
          </span>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="glass-panel rounded-2xl p-4 border border-slate-700/60 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative w-full md:max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search alerts by title, member, domain..."
            className="w-full pl-10 pr-4 py-2 rounded-xl glass-input text-xs"
          />
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto">
          <select
            value={selectedSeverity}
            onChange={(e) => setSelectedSeverity(e.target.value)}
            className="px-3 py-2 rounded-xl glass-input text-xs font-semibold text-slate-200"
          >
            <option value="all" className="bg-slate-900">All Severities</option>
            <option value="Critical" className="bg-slate-900">Critical</option>
            <option value="High" className="bg-slate-900">High</option>
            <option value="Moderate" className="bg-slate-900">Moderate</option>
            <option value="Positive" className="bg-slate-900">Positive</option>
            <option value="Info" className="bg-slate-900">Info (Silent Contributor)</option>
          </select>

          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="px-3 py-2 rounded-xl glass-input text-xs font-semibold text-slate-200"
          >
            <option value="all" className="bg-slate-900">All Statuses</option>
            <option value="New" className="bg-slate-900">New</option>
            <option value="Dismissed" className="bg-slate-900">Dismissed</option>
            <option value="Suppressed" className="bg-slate-900">Suppressed</option>
          </select>
        </div>
      </div>

      {/* Alerts Stream List */}
      <div className="space-y-4">
        {filteredAlerts.map(alert => (
          <div 
            key={alert.alertId}
            className={`glass-panel rounded-3xl p-6 border transition-all ${
              alert.status === 'Dismissed' 
                ? 'opacity-60 border-slate-800 bg-slate-900/40' 
                : alert.severity === 'High' || alert.severity === 'Critical'
                  ? 'border-rose-500/40 shadow-[0_0_20px_rgba(244,63,94,0.1)]'
                  : alert.severity === 'Positive'
                    ? 'border-emerald-500/40 shadow-glow-emerald'
                    : 'border-slate-700/60'
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-3">
              <div>
                <div className="flex items-center gap-2.5">
                  <StatusBadge status={alert.severity} size="md" />
                  <h3 className="text-base font-bold text-white font-display">{alert.title}</h3>
                </div>
                <span className="text-xs text-slate-400 mt-1 block">
                  Target: <strong className="text-slate-200">{alert.entityName}</strong> ({alert.type})
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-blue-500/10 text-cyan-300 border border-blue-500/20">
                  {alert.confidence}% Confidence
                </span>
              </div>
            </div>

            {/* Why Explanation */}
            <div className="my-3 p-4 rounded-2xl bg-slate-900/60 border border-slate-800 text-xs leading-relaxed text-slate-300">
              <span className="text-[11px] font-bold text-blue-400 uppercase tracking-wider block mb-1">
                Root Cause & Signal Why
              </span>
              <p>{alert.whyExplanation}</p>
            </div>

            {/* Recommended Action */}
            <div className="p-3.5 rounded-2xl bg-blue-950/30 border border-blue-900/40 my-3 text-xs">
              <span className="text-[11px] font-bold text-cyan-300 uppercase tracking-wider block mb-0.5">
                Recommended Decision
              </span>
              <p className="text-white font-medium">{alert.recommendedAction}</p>
            </div>

            {/* Footer Buttons */}
            <div className="flex flex-wrap items-center justify-between gap-3 mt-4 pt-3 border-t border-slate-700/40">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => handleInspectPulseGuard(alert.entityId)}
                  className="text-xs text-purple-300 hover:text-purple-200 font-semibold flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-purple-500/10 border border-purple-500/30 transition-all"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-purple-400" />
                  <span>PulseGuard Validation: {alert.pulseGuardStatus}</span>
                </button>
              </div>

              <div className="flex items-center gap-2">
                {alert.status === 'New' && (
                  <button
                    onClick={() => dismissAlert(alert.alertId)}
                    className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white text-xs font-medium transition-colors"
                  >
                    Dismiss
                  </button>
                )}

                {onNavigateTab && (
                  <button
                    onClick={() => onNavigateTab('action-center')}
                    className="px-4 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-glow-cyan flex items-center gap-1.5 transition-all"
                  >
                    <span>Action Center</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}

        {filteredAlerts.length === 0 && (
          <div className="glass-panel rounded-3xl p-12 text-center text-xs text-slate-400">
            <ShieldCheck className="w-8 h-8 text-emerald-400 mx-auto mb-3" />
            <p className="text-sm font-semibold text-white">No alerts match the selected filters.</p>
            <p className="text-xs text-slate-500 mt-1">PulseGuard is actively guarding all 6 domains in real time.</p>
          </div>
        )}
      </div>

      {/* PulseGuard Pipeline Modal */}
      <PulseGuardModal
        evaluation={selectedEvaluation}
        isOpen={isPulseGuardModalOpen}
        onClose={() => setIsPulseGuardModalOpen(false)}
      />
    </div>
  );
};
