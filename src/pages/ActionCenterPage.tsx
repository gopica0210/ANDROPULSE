import React, { useState } from 'react';
import { useData } from '../services/dataStore';
import { 
  Zap, 
  Search, 
  Filter, 
  CheckCircle2, 
  Clock, 
  Sparkles, 
  Send, 
  ArrowRight 
} from 'lucide-react';
import { ActionCenterCard } from '../components/intelligence/ActionCenterCard';

interface ActionCenterPageProps {
  onSelectMember?: (memberId: string) => void;
  onSelectDomain?: (domainId: string) => void;
}

export const ActionCenterPage: React.FC<ActionCenterPageProps> = ({
  onSelectMember,
  onSelectDomain
}) => {
  const { recommendations } = useData();
  const [selectedPriority, setSelectedPriority] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredRecommendations = recommendations.filter(r => {
    if (selectedPriority !== 'all' && r.priority !== selectedPriority) return false;
    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      return (
        r.title.toLowerCase().includes(q) ||
        r.issue.toLowerCase().includes(q) ||
        r.targetName.toLowerCase().includes(q) ||
        r.recommendation.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const pendingCount = recommendations.filter(r => !r.actionTaken).length;
  const completedCount = recommendations.filter(r => r.actionTaken).length;

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-blue-400 mb-1">
            <Zap className="w-4 h-4 text-cyan-400" />
            <span>DECISION-SUPPORT ACTION CENTER</span>
          </div>
          <h1 className="text-2xl lg:text-3xl font-extrabold text-white font-display">
            Action Center & Leadership Interventions
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Actionable interventions grounded in real Firebase activity metrics, reducing member dropouts.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1.5 rounded-xl bg-blue-500/10 border border-blue-500/30 text-blue-300 text-xs font-bold">
            {pendingCount} Actions Pending
          </span>
          <span className="px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-bold">
            {completedCount} Completed
          </span>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="glass-panel rounded-2xl p-4 border border-slate-700/60 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative w-full md:max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search recommendations by title, target, issue..."
            className="w-full pl-10 pr-4 py-2 rounded-xl glass-input text-xs"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto">
          {['all', 'Critical', 'High', 'Medium', 'Low'].map(prio => (
            <button
              key={prio}
              onClick={() => setSelectedPriority(prio)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all whitespace-nowrap ${
                selectedPriority === prio
                  ? 'bg-blue-600 text-white shadow-glow-cyan'
                  : 'bg-slate-800/60 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-700/40'
              }`}
            >
              {prio === 'all' ? 'All Priorities' : `${prio} Priority`}
            </button>
          ))}
        </div>
      </div>

      {/* Recommendations Stream */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredRecommendations.map(rec => (
          <ActionCenterCard
            key={rec.id}
            recommendation={rec}
            onSelectMember={onSelectMember}
            onSelectDomain={onSelectDomain}
          />
        ))}

        {filteredRecommendations.length === 0 && (
          <div className="col-span-full glass-panel rounded-3xl p-12 text-center text-xs text-slate-400">
            <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto mb-3" />
            <p className="text-sm font-semibold text-white">All recommended actions have been dispatched.</p>
            <p className="text-xs text-slate-500 mt-1">Check back as weekly activity feeds update.</p>
          </div>
        )}
      </div>
    </div>
  );
};
