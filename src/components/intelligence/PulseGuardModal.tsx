import React from 'react';
import { PulseGuardEvaluation } from '../../types';
import { 
  ShieldCheck, 
  ShieldAlert, 
  ShieldX, 
  CheckCircle2, 
  AlertCircle, 
  ArrowRight, 
  X, 
  Sparkles, 
  Scale, 
  History, 
  Layers, 
  FileCheck 
} from 'lucide-react';
import { ArchetypeBadge } from '../common/ArchetypeBadge';

interface PulseGuardModalProps {
  evaluation: PulseGuardEvaluation | null;
  isOpen: boolean;
  onClose: () => void;
}

export const PulseGuardModal: React.FC<PulseGuardModalProps> = ({
  evaluation,
  isOpen,
  onClose
}) => {
  if (!isOpen || !evaluation) return null;

  const getDecisionBadge = (decision: string) => {
    switch (decision) {
      case 'Validated':
        return {
          icon: ShieldAlert,
          bg: 'bg-rose-500/20 text-rose-300 border-rose-500/40',
          title: 'Validated Signal (Alert Dispatched)'
        };
      case 'Suppressed':
        return {
          icon: ShieldCheck,
          bg: 'bg-purple-500/20 text-purple-300 border-purple-500/40',
          title: 'Suppressed by Context (Silent Contributor Protection)'
        };
      case 'Downgraded':
      default:
        return {
          icon: ShieldCheck,
          bg: 'bg-blue-500/20 text-blue-300 border-blue-500/40',
          title: 'Downgraded (Normal Fluctuation)'
        };
    }
  };

  const badgeConfig = getDecisionBadge(evaluation.finalDecision);
  const DecisionIcon = badgeConfig.icon;

  const pipelineSteps = [
    {
      title: "Step 1: Significance Check",
      desc: "Evaluates whether the delta exceeds statistical confidence threshold (>15%).",
      check: evaluation.checks.significance,
      icon: Scale
    },
    {
      title: "Step 2: Multi-Period History Check",
      desc: "Cross-checks trend persistence over multiple weekly cycles vs isolated blip.",
      check: evaluation.checks.history,
      icon: History
    },
    {
      title: "Step 3: Workload & Async Context Check",
      desc: "Inspects offsetting code commits, PRs, and async deliverables (Silent Contributor guard).",
      check: evaluation.checks.context,
      icon: Layers
    },
    {
      title: "Step 4: Domain-Specific Operating Rules",
      desc: "Applies customized domain metric weights and weekly cadence standards.",
      check: evaluation.checks.domainRules,
      icon: FileCheck
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="glass-panel w-full max-w-3xl rounded-3xl p-6 lg:p-8 border border-slate-700/80 shadow-2xl relative max-h-[90vh] overflow-y-auto">
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3.5 mb-6">
          <div className="p-3 rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 text-white shadow-glow-purple">
            <ShieldCheck className="w-7 h-7" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-bold text-white font-display">PulseGuard™ Safety Verification Pipeline</h2>
              <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-400 border border-blue-500/30">
                Decision Protection Layer
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Subject: <strong className="text-white">{evaluation.entityName}</strong> • Initial Raw Signal: <span className="text-slate-300">{evaluation.initialSignal}</span>
            </p>
          </div>
        </div>

        {/* 5-Step Pipeline Visualizer */}
        <div className="space-y-4 my-6">
          {pipelineSteps.map((step, idx) => {
            const StepIcon = step.icon;
            return (
              <div 
                key={idx} 
                className="p-4 rounded-2xl bg-slate-800/50 border border-slate-700/60 flex items-start gap-4 transition-all hover:bg-slate-800/80"
              >
                <div className="p-2.5 rounded-xl bg-slate-700/60 text-cyan-400 mt-0.5">
                  <StepIcon className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-white">{step.title}</h3>
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-md border border-emerald-500/20">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Passed
                    </div>
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5">{step.desc}</p>
                  <div className="mt-2 text-xs font-mono text-slate-300 bg-slate-900/60 p-2 rounded-lg border border-slate-700/40">
                    → {step.check.details}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Final Step: Decision Outcome Card */}
        <div className={`p-5 rounded-2xl border ${badgeConfig.bg} mt-6`}>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <DecisionIcon className="w-5 h-5" />
              <span className="text-sm font-bold tracking-wide uppercase">{badgeConfig.title}</span>
            </div>
            <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-white/10 text-white">
              {evaluation.confidenceScore}% Confidence
            </span>
          </div>

          <p className="text-xs leading-relaxed text-slate-200 mt-2">
            {evaluation.reason}
          </p>

          {evaluation.resolvedClassification && (
            <div className="flex items-center gap-2 mt-4 pt-3 border-t border-white/10">
              <span className="text-xs text-slate-300">Resolved Classification:</span>
              <ArchetypeBadge archetype={evaluation.resolvedClassification} size="sm" />
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between mt-6 text-xs text-slate-400">
          <span>Evaluated at {new Date(evaluation.timestamp).toLocaleTimeString()}</span>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-medium transition-colors"
          >
            Close Pipeline Inspector
          </button>
        </div>
      </div>
    </div>
  );
};
