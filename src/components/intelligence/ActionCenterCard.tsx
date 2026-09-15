import React from 'react';
import { Recommendation } from '../../types';
import { useData } from '../../services/dataStore';
import { 
  CheckCircle, 
  Send, 
  AlertCircle, 
  Clock, 
  Sparkles, 
  Check, 
  ArrowRight 
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface ActionCenterCardProps {
  recommendation: Recommendation;
  onSelectMember?: (memberId: string) => void;
  onSelectDomain?: (domainId: string) => void;
}

export const ActionCenterCard: React.FC<ActionCenterCardProps> = ({
  recommendation,
  onSelectMember,
  onSelectDomain
}) => {
  const { actionRecommendation } = useData();

  const getPriorityStyle = (priority: string) => {
    switch (priority) {
      case 'Critical':
        return 'bg-red-500/20 text-red-300 border-red-500/40';
      case 'High':
        return 'bg-rose-500/20 text-rose-300 border-rose-500/40';
      case 'Medium':
        return 'bg-amber-500/20 text-amber-300 border-amber-500/40';
      case 'Low':
      default:
        return 'bg-blue-500/20 text-blue-300 border-blue-500/40';
    }
  };

  const handleExecute = () => {
    actionRecommendation(recommendation.id);
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.8 }
    });
  };

  return (
    <div className={`glass-panel rounded-3xl p-6 border transition-all ${
      recommendation.actionTaken 
        ? 'opacity-70 border-slate-700/40 bg-slate-900/40' 
        : 'border-slate-700/70 hover:border-blue-500/40 hover:shadow-glow-cyan'
    }`}>
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center gap-2">
          <span className={`px-2.5 py-1 rounded-full border text-[11px] font-bold uppercase tracking-wider ${getPriorityStyle(recommendation.priority)}`}>
            {recommendation.priority} Priority
          </span>
          <span className="text-xs text-slate-400 capitalize">
            Target: <strong className="text-slate-200">{recommendation.targetName}</strong>
          </span>
        </div>

        {recommendation.actionTaken && (
          <span className="flex items-center gap-1 text-xs font-semibold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/30">
            <Check className="w-3.5 h-3.5" /> Actioned
          </span>
        )}
      </div>

      <h4 className="text-base font-bold text-white font-display">
        {recommendation.title}
      </h4>

      <p className="text-xs text-slate-300 mt-2 font-medium">
        <strong className="text-rose-400">Issue:</strong> {recommendation.issue}
      </p>

      <div className="p-3.5 rounded-2xl bg-blue-950/30 border border-blue-900/40 my-3.5">
        <span className="text-[11px] font-bold text-cyan-300 uppercase tracking-wider">Recommended Action</span>
        <p className="text-xs text-white mt-1 leading-relaxed">
          {recommendation.recommendation}
        </p>
      </div>

      <p className="text-[11px] text-slate-400 italic">
        Rationale: {recommendation.reason}
      </p>

      <div className="flex items-center justify-between gap-3 mt-4 pt-3 border-t border-slate-700/40">
        {recommendation.targetType === 'member' && onSelectMember && (
          <button
            onClick={() => onSelectMember(recommendation.targetId)}
            className="text-xs text-slate-400 hover:text-white flex items-center gap-1 transition-colors"
          >
            <span>View Member Profile</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        )}

        {recommendation.targetType === 'domain' && onSelectDomain && recommendation.domainId && (
          <button
            onClick={() => onSelectDomain(recommendation.domainId!)}
            className="text-xs text-slate-400 hover:text-white flex items-center gap-1 transition-colors"
          >
            <span>Open Domain Dashboard</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        )}

        {!recommendation.actionTaken ? (
          <button
            onClick={handleExecute}
            className="ml-auto px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-semibold shadow-glow-cyan transition-all flex items-center gap-1.5"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Dispatch Action</span>
          </button>
        ) : (
          <button
            disabled
            className="ml-auto px-4 py-2 rounded-xl bg-slate-800 text-slate-500 text-xs font-medium cursor-not-allowed flex items-center gap-1.5"
          >
            <Check className="w-3.5 h-3.5" />
            <span>Completed</span>
          </button>
        )}
      </div>
    </div>
  );
};
