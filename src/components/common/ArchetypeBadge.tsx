import React from 'react';
import { Archetype } from '../../types';
import { 
  Crown, 
  Hammer, 
  BookOpen, 
  HeartHandshake, 
  Sparkles, 
  AlertTriangle, 
  ShieldCheck, 
  Award 
} from 'lucide-react';

interface ArchetypeBadgeProps {
  archetype: Archetype;
  size?: 'sm' | 'md' | 'lg';
  showIcon?: boolean;
}

export const ArchetypeBadge: React.FC<ArchetypeBadgeProps> = ({ 
  archetype, 
  size = 'md', 
  showIcon = true 
}) => {
  const getBadgeConfig = (type: Archetype) => {
    switch (type) {
      case 'Core Member':
        return {
          icon: Crown,
          bg: 'bg-amber-500/15 border-amber-500/30 text-amber-300',
          glow: 'shadow-[0_0_12px_rgba(245,158,11,0.2)]'
        };
      case 'Builder':
        return {
          icon: Hammer,
          bg: 'bg-blue-500/15 border-blue-500/30 text-blue-300',
          glow: 'shadow-[0_0_12px_rgba(59,130,246,0.2)]'
        };
      case 'Learner':
        return {
          icon: BookOpen,
          bg: 'bg-emerald-500/15 border-emerald-500/30 text-emerald-300',
          glow: 'shadow-[0_0_12px_rgba(16,185,129,0.2)]'
        };
      case 'Silent Contributor':
        return {
          icon: ShieldCheck,
          bg: 'bg-purple-500/15 border-purple-500/30 text-purple-300',
          glow: 'shadow-[0_0_12px_rgba(139,92,246,0.2)]'
        };
      case 'Emerging':
        return {
          icon: Sparkles,
          bg: 'bg-cyan-500/15 border-cyan-500/30 text-cyan-300',
          glow: 'shadow-[0_0_12px_rgba(6,182,212,0.2)]'
        };
      case 'At Risk':
        return {
          icon: AlertTriangle,
          bg: 'bg-rose-500/15 border-rose-500/30 text-rose-300 animate-pulse',
          glow: 'shadow-[0_0_12px_rgba(244,63,94,0.3)]'
        };
      case 'Mentor':
        return {
          icon: Award,
          bg: 'bg-indigo-500/15 border-indigo-500/30 text-indigo-300',
          glow: 'shadow-[0_0_12px_rgba(99,102,241,0.2)]'
        };
      case 'Contributor':
      default:
        return {
          icon: HeartHandshake,
          bg: 'bg-teal-500/15 border-teal-500/30 text-teal-300',
          glow: 'shadow-[0_0_12px_rgba(20,184,166,0.2)]'
        };
    }
  };

  const config = getBadgeConfig(archetype);
  const IconComponent = config.icon;

  const sizeClasses = {
    sm: 'text-xs px-2 py-0.5 gap-1',
    md: 'text-xs px-2.5 py-1 gap-1.5 font-medium',
    lg: 'text-sm px-3.5 py-1.5 gap-2 font-semibold'
  }[size];

  return (
    <span className={`inline-flex items-center rounded-full border ${config.bg} ${config.glow} ${sizeClasses} backdrop-blur-md transition-all duration-200`}>
      {showIcon && <IconComponent className={size === 'sm' ? 'w-3 h-3' : (size === 'lg' ? 'w-4 h-4' : 'w-3.5 h-3.5')} />}
      <span>{archetype}</span>
    </span>
  );
};
