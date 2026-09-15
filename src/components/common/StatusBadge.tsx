import React from 'react';
import { AlertSeverity, TaskStatus, AlertStatus } from '../../types';

interface StatusBadgeProps {
  status: TaskStatus | AlertSeverity | AlertStatus | 'Planning' | 'Active' | 'Completed' | 'On Hold' | 'Verified' | 'Pending';
  size?: 'sm' | 'md';
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, size = 'md' }) => {
  const getStyle = () => {
    switch (status) {
      // Alert Severities
      case 'Critical':
        return 'bg-red-500/20 text-red-300 border-red-500/40 animate-pulse';
      case 'High':
        return 'bg-rose-500/20 text-rose-300 border-rose-500/30';
      case 'Moderate':
        return 'bg-amber-500/20 text-amber-300 border-amber-500/30';
      case 'Low':
        return 'bg-blue-500/20 text-blue-300 border-blue-500/30';
      case 'Positive':
        return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30';
      case 'Info':
        return 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30';

      // Task Statuses
      case 'Completed':
      case 'Verified':
        return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30';
      case 'Submitted':
      case 'Under Review':
        return 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30';
      case 'In Progress':
      case 'Active':
        return 'bg-blue-500/20 text-blue-300 border-blue-500/30';
      case 'Overdue':
        return 'bg-rose-500/20 text-rose-300 border-rose-500/30';
      case 'Planning':
      case 'Pending':
        return 'bg-amber-500/20 text-amber-300 border-amber-500/30';
      case 'Not Started':
      case 'On Hold':
      default:
        return 'bg-slate-700/50 text-slate-300 border-slate-600/50';
    }
  };

  const sizeClasses = size === 'sm' ? 'px-2 py-0.5 text-[10px]' : 'px-2.5 py-1 text-xs';

  return (
    <span className={`inline-flex items-center font-medium rounded-md border ${sizeClasses} ${getStyle()}`}>
      {status}
    </span>
  );
};
