import React from 'react';
import { PredictiveRisk } from '../../types';
import { TrendingUp, TrendingDown, Minus, ShieldCheck, AlertTriangle, ArrowRight } from 'lucide-react';

interface PredictionCardProps {
  prediction: PredictiveRisk;
  onOpenPulseGuard?: () => void;
}

export const PredictionCard: React.FC<PredictionCardProps> = ({
  prediction,
  onOpenPulseGuard
}) => {
  const getRiskStyle = (level: string) => {
    switch (level) {
      case 'High':
        return {
          bg: 'bg-rose-500/10 border-rose-500/30 text-rose-400',
          badge: 'bg-rose-500/20 text-rose-300 border-rose-500/40',
          glow: 'shadow-[0_0_20px_rgba(244,63,94,0.15)]'
        };
      case 'Moderate':
        return {
          bg: 'bg-amber-500/10 border-amber-500/30 text-amber-400',
          badge: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
          glow: 'shadow-[0_0_20px_rgba(245,158,11,0.15)]'
        };
      case 'Low':
      default:
        return {
          bg: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400',
          badge: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
          glow: 'shadow-[0_0_20px_rgba(16,185,129,0.15)]'
        };
    }
  };

  const riskStyle = getRiskStyle(prediction.riskLevel);

  return (
    <div className={`glass-panel rounded-3xl p-6 border border-slate-700/60 ${riskStyle.glow}`}>
      <div className="flex items-center justify-between mb-4">
        <div>
          <span className="text-xs uppercase tracking-wider font-semibold text-slate-400">Predictive Intelligence</span>
          <h3 className="text-base font-bold text-white font-display mt-0.5">{prediction.entityName}</h3>
        </div>

        <div className="flex items-center gap-2">
          <span className={`px-2.5 py-1 rounded-full border text-xs font-bold ${riskStyle.badge}`}>
            {prediction.riskLevel} Risk
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 my-4">
        <div className="p-3 rounded-xl bg-slate-800/50 border border-slate-700/40">
          <span className="text-[11px] text-slate-400">Direction Forecast</span>
          <div className="flex items-center gap-1.5 mt-1 font-semibold text-sm">
            {prediction.direction === 'Increasing' && <TrendingUp className="w-4 h-4 text-emerald-400" />}
            {prediction.direction === 'Declining' && <TrendingDown className="w-4 h-4 text-rose-400" />}
            {prediction.direction === 'Stable' && <Minus className="w-4 h-4 text-slate-400" />}
            <span className={prediction.direction === 'Increasing' ? 'text-emerald-400' : (prediction.direction === 'Declining' ? 'text-rose-400' : 'text-slate-300')}>
              {prediction.direction}
            </span>
          </div>
        </div>

        <div className="p-3 rounded-xl bg-slate-800/50 border border-slate-700/40">
          <span className="text-[11px] text-slate-400">Signal Confidence</span>
          <div className="text-sm font-bold text-white mt-1">
            {prediction.confidencePercent}% Grounded
          </div>
        </div>
      </div>

      {/* Contributing Signals */}
      <div className="mt-3">
        <span className="text-xs font-semibold text-slate-300">Contributing Signals:</span>
        <ul className="mt-2 space-y-1.5 text-xs text-slate-400">
          {prediction.signals.map((sig, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <span className="text-blue-400 font-bold">•</span>
              <span>{sig}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Recommended Intervention */}
      <div className="mt-4 p-3.5 rounded-xl bg-blue-950/30 border border-blue-900/40">
        <span className="text-[11px] font-semibold text-blue-300 uppercase tracking-wider">Recommended Intervention</span>
        <p className="text-xs text-slate-200 mt-1 font-medium">
          {prediction.recommendedIntervention}
        </p>
      </div>

      {onOpenPulseGuard && (
        <button
          onClick={onOpenPulseGuard}
          className="mt-4 w-full py-2 rounded-xl bg-slate-800/70 hover:bg-slate-700 text-xs font-semibold text-cyan-400 flex items-center justify-center gap-1.5 transition-colors border border-slate-700/40"
        >
          <ShieldCheck className="w-4 h-4" />
          <span>Inspect in PulseGuard Safety Pipeline</span>
        </button>
      )}
    </div>
  );
};
