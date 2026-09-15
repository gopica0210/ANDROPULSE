import React from 'react';
import { TrendingUp, TrendingDown, Minus, Activity } from 'lucide-react';

interface HealthGaugeProps {
  score: number;
  previousScore?: number;
  deltaPercent?: number;
  trend?: 'Increasing' | 'Stable' | 'Declining';
  title?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const HealthGauge: React.FC<HealthGaugeProps> = ({
  score,
  previousScore = 75.8,
  deltaPercent = 0,
  trend = 'Stable',
  title = 'Club Health Score',
  size = 'lg'
}) => {
  // Stroke parameters for semi-circular arc
  const strokeWidth = size === 'lg' ? 14 : 10;
  const radius = size === 'lg' ? 90 : 65;
  const circumference = Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  const getColor = (s: number) => {
    if (s >= 80) return { stroke: '#10b981', text: 'text-emerald-400', badge: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400', label: 'Optimal' };
    if (s >= 70) return { stroke: '#3b82f6', text: 'text-blue-400', badge: 'bg-blue-500/10 border-blue-500/30 text-blue-400', label: 'Strong' };
    if (s >= 60) return { stroke: '#f59e0b', text: 'text-amber-400', badge: 'bg-amber-500/10 border-amber-500/30 text-amber-400', label: 'Moderate' };
    return { stroke: '#f43f5e', text: 'text-rose-400', badge: 'bg-rose-500/10 border-rose-500/30 text-rose-400', label: 'Needs Attention' };
  };

  const colorConfig = getColor(score);

  return (
    <div className="flex flex-col items-center justify-center relative">
      <div className="relative flex items-center justify-center">
        <svg 
          width={radius * 2 + strokeWidth * 2 + 20} 
          height={radius + strokeWidth + 25} 
          className="overflow-visible"
        >
          {/* Background Arc */}
          <path
            d={`M ${strokeWidth + 10} ${radius + strokeWidth + 10} A ${radius} ${radius} 0 0 1 ${radius * 2 + strokeWidth + 10} ${radius + strokeWidth + 10}`}
            fill="none"
            stroke="#1e293b"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
          />

          {/* Active Colored Score Arc */}
          <path
            d={`M ${strokeWidth + 10} ${radius + strokeWidth + 10} A ${radius} ${radius} 0 0 1 ${radius * 2 + strokeWidth + 10} ${radius + strokeWidth + 10}`}
            fill="none"
            stroke={colorConfig.stroke}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className="transition-all duration-1000 ease-out"
          />
        </svg>

        {/* Center Score Display */}
        <div className="absolute bottom-2 flex flex-col items-center">
          <span className={`text-4xl lg:text-5xl font-extrabold tracking-tight font-display ${colorConfig.text}`}>
            {score}
          </span>
          <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wider mt-0.5">
            / 100 Index
          </span>
        </div>
      </div>

      <div className="flex items-center gap-3 mt-3">
        <div className={`px-2.5 py-1 rounded-full border text-xs font-semibold ${colorConfig.badge}`}>
          {colorConfig.label}
        </div>

        {deltaPercent !== 0 && (
          <div className={`flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-md ${
            deltaPercent > 0 
              ? 'text-emerald-400 bg-emerald-500/10 border border-emerald-500/20' 
              : 'text-rose-400 bg-rose-500/10 border border-rose-500/20'
          }`}>
            {deltaPercent > 0 ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
            <span>{deltaPercent > 0 ? `+${deltaPercent}%` : `${deltaPercent}%`} vs prev</span>
          </div>
        )}
      </div>
    </div>
  );
};
