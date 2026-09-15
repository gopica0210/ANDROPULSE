import React from 'react';
import { Users, CheckCircle, FileText, UploadCloud, Award, ArrowDown } from 'lucide-react';

interface FunnelStep {
  label: string;
  count: number;
  icon: any;
  color: string;
  bg: string;
}

interface ConversionFunnelProps {
  registeredCount?: number;
  attendedCount?: number;
  resourceAccessedCount?: number;
  submittedCount?: number;
  completedCount?: number;
  sessionTitle?: string;
}

export const ConversionFunnel: React.FC<ConversionFunnelProps> = ({
  registeredCount = 20,
  attendedCount = 17,
  resourceAccessedCount = 15,
  submittedCount = 13,
  completedCount = 12,
  sessionTitle = "Session Learning Funnel"
}) => {
  const steps: FunnelStep[] = [
    { label: "Registered", count: registeredCount, icon: Users, color: "text-blue-400", bg: "from-blue-600 to-indigo-600" },
    { label: "Attended", count: attendedCount, icon: CheckCircle, color: "text-indigo-400", bg: "from-indigo-600 to-purple-600" },
    { label: "Accessed Resource", count: resourceAccessedCount, icon: FileText, color: "text-purple-400", bg: "from-purple-600 to-pink-600" },
    { label: "Submitted Task", count: submittedCount, icon: UploadCloud, color: "text-pink-400", bg: "from-pink-600 to-rose-600" },
    { label: "Completed Task", count: completedCount, icon: Award, color: "text-emerald-400", bg: "from-emerald-600 to-teal-600" },
  ];

  return (
    <div className="glass-panel rounded-2xl p-5 border border-slate-700/60">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-sm font-bold text-white font-display">{sessionTitle}</h3>
          <p className="text-xs text-slate-400">Conversion from session enrollment to practical milestone mastery.</p>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold">
          {Math.round((completedCount / registeredCount) * 100)}% Overall Yield
        </div>
      </div>

      <div className="space-y-3">
        {steps.map((step, idx) => {
          const Icon = step.icon;
          const widthPercent = Math.max(30, (step.count / registeredCount) * 100);
          const prevCount = idx > 0 ? steps[idx - 1].count : registeredCount;
          const stepConversion = Math.round((step.count / prevCount) * 100);

          return (
            <div key={idx} className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <Icon className={`w-4 h-4 ${step.color}`} />
                  <span className="font-semibold text-slate-200">{step.label}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-white">{step.count} members</span>
                  {idx > 0 && (
                    <span className="text-[11px] text-slate-400">({stepConversion}% step conv)</span>
                  )}
                </div>
              </div>

              <div className="w-full bg-slate-800/80 rounded-xl h-3 p-0.5 overflow-hidden border border-slate-700/40">
                <div
                  className={`h-full rounded-lg bg-gradient-to-r ${step.bg} transition-all duration-700`}
                  style={{ width: `${widthPercent}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
