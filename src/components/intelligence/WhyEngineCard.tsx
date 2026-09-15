import React from 'react';
import { WhyAnalysis } from '../../types';
import { HelpCircle, TrendingUp, TrendingDown, Sparkles, ArrowRight } from 'lucide-react';

interface WhyEngineCardProps {
  analysis: WhyAnalysis;
  onDrillDown?: () => void;
}

export const WhyEngineCard: React.FC<WhyEngineCardProps> = ({
  analysis,
  onDrillDown
}) => {
  return (
    <div className="glass-panel rounded-3xl p-6 border border-slate-700/60 shadow-xl relative overflow-hidden">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/20">
            <HelpCircle className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white font-display">Why Engine™ Causal Breakdown</h3>
            <p className="text-xs text-slate-400">Subject: <strong className="text-slate-200">{analysis.entityName}</strong></p>
          </div>
        </div>

        <div className={`flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full border ${
          analysis.overallDeltaPercent >= 0 
            ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' 
            : 'bg-rose-500/10 border-rose-500/30 text-rose-400'
        }`}>
          {analysis.overallDeltaPercent >= 0 ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
          <span>{analysis.overallDeltaPercent >= 0 ? `+${analysis.overallDeltaPercent}%` : `${analysis.overallDeltaPercent}%`} Net Delta</span>
        </div>
      </div>

      {/* Main Factor Drivers List */}
      <div className="space-y-3 my-4">
        {analysis.factors.map((factor, idx) => {
          const isUp = factor.direction === 'up';
          return (
            <div key={idx} className="p-3 rounded-xl bg-slate-800/40 border border-slate-700/40 flex items-center justify-between text-xs">
              <div className="flex-1 pr-4">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-semibold text-slate-200">{factor.factor}</span>
                  <span className={`font-bold flex items-center gap-1 ${isUp ? 'text-emerald-400' : 'text-rose-400'}`}>
                    {isUp ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                    {factor.deltaPercent >= 0 ? `+${factor.deltaPercent}%` : `${factor.deltaPercent}%`}
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 line-clamp-1">{factor.explanation}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Natural Language Grounded Explanation */}
      <div className="p-4 rounded-2xl bg-gradient-to-r from-blue-950/40 to-indigo-950/40 border border-blue-900/50 mt-4">
        <div className="flex items-center gap-2 mb-1 text-xs font-semibold text-cyan-300">
          <Sparkles className="w-4 h-4 text-cyan-400" />
          <span>Synthesized Root-Cause Explanation</span>
        </div>
        <p className="text-xs text-slate-300 leading-relaxed">
          {analysis.summaryExplanation}
        </p>
      </div>

      {onDrillDown && (
        <button
          onClick={onDrillDown}
          className="mt-4 w-full py-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-xs font-medium text-blue-400 hover:text-blue-300 flex items-center justify-center gap-1.5 transition-colors border border-slate-700/50"
        >
          <span>Explore Detailed Activity Timelines</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  );
};
