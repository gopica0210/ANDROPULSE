import React from 'react';
import { DomainHealthMetrics } from '../../intelligence/analyticsEngine';
import { TrendingUp, TrendingDown, ArrowRight } from 'lucide-react';

interface DomainComparisonBarProps {
  domainHealths: DomainHealthMetrics[];
  onSelectDomain?: (domainId: string) => void;
}

export const DomainComparisonBar: React.FC<DomainComparisonBarProps> = ({
  domainHealths,
  onSelectDomain
}) => {
  return (
    <div className="space-y-4">
      {domainHealths.map((d) => {
        const getBarColor = (score: number) => {
          if (score >= 80) return 'from-emerald-500 to-teal-400';
          if (score >= 74) return 'from-blue-500 to-cyan-400';
          if (score >= 70) return 'from-indigo-500 to-purple-400';
          return 'from-amber-500 to-rose-400';
        };

        return (
          <div 
            key={d.domainId}
            onClick={() => onSelectDomain && onSelectDomain(d.domainId)}
            className="p-3.5 rounded-xl bg-slate-800/40 border border-slate-700/50 hover:border-slate-600 hover:bg-slate-800/70 transition-all cursor-pointer group"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2.5">
                <span className="text-sm font-semibold text-white group-hover:text-blue-400 transition-colors">
                  {d.domainName}
                </span>
                <span className="text-xs text-slate-400">({d.memberCount} members)</span>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1 text-xs">
                  {d.deltaPercent >= 0 ? (
                    <span className="text-emerald-400 flex items-center gap-0.5 font-medium">
                      <TrendingUp className="w-3 h-3" /> +{d.deltaPercent}%
                    </span>
                  ) : (
                    <span className="text-rose-400 flex items-center gap-0.5 font-medium">
                      <TrendingDown className="w-3 h-3" /> {d.deltaPercent}%
                    </span>
                  )}
                </div>
                <span className="text-sm font-bold text-white font-display">{d.healthScore}</span>
                <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-white transition-colors" />
              </div>
            </div>

            {/* Progress Bar with Gradient */}
            <div className="w-full bg-slate-700/50 rounded-full h-2.5 overflow-hidden">
              <div 
                className={`h-full rounded-full bg-gradient-to-r ${getBarColor(d.healthScore)} transition-all duration-700`}
                style={{ width: `${d.healthScore}%` }}
              />
            </div>

            {/* Sub metrics strip */}
            <div className="grid grid-cols-4 gap-2 mt-2.5 pt-2 border-t border-slate-700/30 text-[11px] text-slate-400">
              <div>Att: <strong className="text-slate-200 font-semibold">{d.avgAttendance}%</strong></div>
              <div>Tasks: <strong className="text-slate-200 font-semibold">{d.avgTaskCompletion}%</strong></div>
              <div>Projects: <strong className="text-slate-200 font-semibold">{d.avgProjectParticipation}%</strong></div>
              <div>Contr: <strong className="text-slate-200 font-semibold">{d.totalContributions}</strong></div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
