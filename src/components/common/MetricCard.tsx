import React from 'react';
import { LucideIcon, TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface MetricCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  iconColor?: string;
  trend?: 'up' | 'down' | 'neutral';
  trendValue?: string;
  onClick?: () => void;
  className?: string;
  glow?: 'blue' | 'purple' | 'emerald' | 'amber' | 'rose' | 'cyan';
}

export const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  subtitle,
  icon: Icon,
  iconColor = 'text-blue-400',
  trend,
  trendValue,
  onClick,
  className = '',
  glow
}) => {
  const glowClasses = {
    blue: 'hover:border-blue-500/40 hover:shadow-[0_0_25px_rgba(59,130,246,0.15)]',
    purple: 'hover:border-purple-500/40 hover:shadow-[0_0_25px_rgba(139,92,246,0.15)]',
    emerald: 'hover:border-emerald-500/40 hover:shadow-[0_0_25px_rgba(16,185,129,0.15)]',
    amber: 'hover:border-amber-500/40 hover:shadow-[0_0_25px_rgba(245,158,11,0.15)]',
    rose: 'hover:border-rose-500/40 hover:shadow-[0_0_25px_rgba(244,63,94,0.15)]',
    cyan: 'hover:border-cyan-500/40 hover:shadow-[0_0_25px_rgba(6,182,212,0.15)]'
  }[glow || 'blue'];

  return (
    <div 
      onClick={onClick}
      className={`glass-panel rounded-2xl p-5 transition-all duration-200 ${glowClasses} ${onClick ? 'cursor-pointer hover:-translate-y-1' : ''} ${className}`}
    >
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-medium uppercase tracking-wider text-slate-400">{title}</span>
        <div className={`p-2 rounded-xl bg-slate-800/80 border border-slate-700/50 ${iconColor}`}>
          <Icon className="w-5 h-5" />
        </div>
      </div>

      <div className="flex items-baseline justify-between">
        <div className="text-2xl lg:text-3xl font-bold tracking-tight text-white font-display">
          {value}
        </div>
        {trend && (
          <div className={`flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-md ${
            trend === 'up' 
              ? 'text-emerald-400 bg-emerald-500/10 border border-emerald-500/20' 
              : trend === 'down' 
                ? 'text-rose-400 bg-rose-500/10 border border-rose-500/20' 
                : 'text-slate-400 bg-slate-500/10 border border-slate-500/20'
          }`}>
            {trend === 'up' && <TrendingUp className="w-3.5 h-3.5" />}
            {trend === 'down' && <TrendingDown className="w-3.5 h-3.5" />}
            {trend === 'neutral' && <Minus className="w-3.5 h-3.5" />}
            <span>{trendValue}</span>
          </div>
        )}
      </div>

      {subtitle && (
        <p className="mt-2 text-xs text-slate-400 line-clamp-1">{subtitle}</p>
      )}
    </div>
  );
};
