import React, { useState } from 'react';
import { useData } from '../services/dataStore';
import { 
  ShieldCheck, 
  ShieldAlert, 
  Scale, 
  History, 
  Layers, 
  FileCheck, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight,
  Search,
  Filter
} from 'lucide-react';
import { evaluatePulseGuard } from '../intelligence/pulseGuard';
import { ArchetypeBadge } from '../components/common/ArchetypeBadge';
import { PulseGuardModal } from '../components/intelligence/PulseGuardModal';
import { Member, PulseGuardEvaluation } from '../types';

interface PulseGuardPageProps {
  onSelectMember?: (memberId: string) => void;
}

export const PulseGuardPage: React.FC<PulseGuardPageProps> = ({ onSelectMember }) => {
  const { members } = useData();
  const [selectedEvaluation, setSelectedEvaluation] = useState<PulseGuardEvaluation | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filterDecision, setFilterDecision] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');

  // Evaluate all members through PulseGuard pipeline
  const evaluations: Array<{ member: Member; evaluation: PulseGuardEvaluation }> = members.map(m => ({
    member: m,
    evaluation: evaluatePulseGuard(m)
  }));

  const filteredEvaluations = evaluations.filter(({ member, evaluation }) => {
    if (filterDecision !== 'all' && evaluation.finalDecision !== filterDecision) return false;
    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      return (
        member.name.toLowerCase().includes(q) ||
        member.memberId.toLowerCase().includes(q) ||
        member.domain.toLowerCase().includes(q) ||
        evaluation.reason.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const openInspector = (evaluation: PulseGuardEvaluation) => {
    setSelectedEvaluation(evaluation);
    setIsModalOpen(true);
  };

  const getDecisionStyle = (decision: string) => {
    switch (decision) {
      case 'Validated':
        return 'bg-rose-500/20 text-rose-300 border-rose-500/40';
      case 'Suppressed':
        return 'bg-purple-500/20 text-purple-300 border-purple-500/40';
      case 'Downgraded':
      default:
        return 'bg-blue-500/20 text-blue-300 border-blue-500/40';
    }
  };

  return (
    <div className="space-y-8 animate-fade-in pb-12">
      {/* Hero Header */}
      <div className="glass-panel rounded-3xl p-6 lg:p-8 border border-slate-700/60 shadow-2xl bg-gradient-to-r from-purple-950/40 via-indigo-950/40 to-slate-900/90">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-3 rounded-2xl bg-purple-600/30 text-purple-400 border border-purple-500/40 shadow-glow-purple">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl lg:text-3xl font-extrabold text-white font-display">
                PulseGuard™ Safety & Decision Layer
              </h1>
              <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                Active 24/7 Guard
              </span>
            </div>
            <p className="text-xs text-slate-300 mt-1 max-w-2xl leading-relaxed">
              The mandatory safety buffer between detection and alerting. Never alarms on an isolated low number without multi-pillar context and domain rule validation.
            </p>
          </div>
        </div>

        {/* 5-Step Pipeline Strip Graphic */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mt-6 pt-6 border-t border-slate-700/60 text-xs">
          <div className="p-3 rounded-2xl bg-slate-900/70 border border-slate-800">
            <span className="text-[10px] uppercase font-bold text-slate-500 block">Step 1</span>
            <span className="font-bold text-white block mt-0.5">Detect Signal</span>
            <span className="text-[11px] text-slate-400 mt-1 block">Identify delta anomaly</span>
          </div>

          <div className="p-3 rounded-2xl bg-slate-900/70 border border-slate-800">
            <span className="text-[10px] uppercase font-bold text-slate-500 block">Step 2</span>
            <span className="font-bold text-white block mt-0.5">Significance Check</span>
            <span className="text-[11px] text-slate-400 mt-1 block">Verify &gt;15% variance</span>
          </div>

          <div className="p-3 rounded-2xl bg-slate-900/70 border border-slate-800">
            <span className="text-[10px] uppercase font-bold text-slate-500 block">Step 3</span>
            <span className="font-bold text-white block mt-0.5">Multi-Period History</span>
            <span className="text-[11px] text-slate-400 mt-1 block">Confirm multi-week trend</span>
          </div>

          <div className="p-3 rounded-2xl bg-slate-900/70 border border-slate-800">
            <span className="text-[10px] uppercase font-bold text-slate-500 block">Step 4</span>
            <span className="font-bold text-white block mt-0.5">Workload & Context</span>
            <span className="text-[11px] text-slate-400 mt-1 block">Check code/PR buffers</span>
          </div>

          <div className="p-3 rounded-2xl bg-slate-900/70 border border-slate-800 col-span-2 md:col-span-1">
            <span className="text-[10px] uppercase font-bold text-slate-500 block">Step 5</span>
            <span className="font-bold text-white block mt-0.5">Final Decision</span>
            <span className="text-[11px] text-slate-400 mt-1 block">Validate / Suppress</span>
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="glass-panel rounded-2xl p-4 border border-slate-700/60 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative w-full md:max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search evaluations by member name, domain..."
            className="w-full pl-10 pr-4 py-2 rounded-xl glass-input text-xs"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto">
          {['all', 'Validated', 'Suppressed', 'Downgraded'].map(dec => (
            <button
              key={dec}
              onClick={() => setFilterDecision(dec)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all whitespace-nowrap ${
                filterDecision === dec
                  ? 'bg-blue-600 text-white shadow-glow-cyan'
                  : 'bg-slate-800/60 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-700/40'
              }`}
            >
              {dec === 'all' ? 'All Decisions' : dec}
            </button>
          ))}
        </div>
      </div>

      {/* Evaluations Stream */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredEvaluations.map(({ member, evaluation }) => (
          <div
            key={evaluation.evaluationId}
            className="glass-panel rounded-3xl p-5 border border-slate-700/60 hover:border-slate-600 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between gap-3 mb-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-white">{member.name}</span>
                    <span className="text-[10px] text-slate-500 font-mono">({member.memberId})</span>
                  </div>
                  <span className="text-xs text-slate-400">{member.domain} • {member.role}</span>
                </div>

                <span className={`px-2.5 py-1 rounded-full text-xs font-bold border ${getDecisionStyle(evaluation.finalDecision)}`}>
                  {evaluation.finalDecision}
                </span>
              </div>

              {/* Initial Signal vs Context */}
              <div className="my-3 p-3 rounded-2xl bg-slate-900/60 border border-slate-800 text-xs">
                <span className="text-[11px] font-semibold text-slate-400">Raw Anomaly Signal:</span>
                <p className="text-slate-200 font-mono text-[11px] mt-0.5">{evaluation.initialSignal}</p>
                <div className="mt-2 pt-2 border-t border-slate-800 text-slate-300 leading-relaxed text-[11px]">
                  {evaluation.reason}
                </div>
              </div>

              {/* 4 Check Pill Badges */}
              <div className="grid grid-cols-2 gap-2 text-[10px] font-semibold text-slate-300">
                <div className="p-2 rounded-xl bg-slate-800/40 border border-slate-700/40 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Significance</span>
                </div>
                <div className="p-2 rounded-xl bg-slate-800/40 border border-slate-700/40 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Multi-Cycle History</span>
                </div>
                <div className="p-2 rounded-xl bg-slate-800/40 border border-slate-700/40 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Async Workload</span>
                </div>
                <div className="p-2 rounded-xl bg-slate-800/40 border border-slate-700/40 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Domain Rules</span>
                </div>
              </div>
            </div>

            {/* Inspect Button */}
            <div className="mt-4 pt-3 border-t border-slate-700/40 flex items-center justify-between">
              <span className="text-xs text-slate-400">Confidence: <strong className="text-cyan-400">{evaluation.confidenceScore}%</strong></span>
              <button
                onClick={() => openInspector(evaluation)}
                className="px-3 py-1.5 rounded-xl bg-blue-600/20 hover:bg-blue-600/30 text-blue-300 border border-blue-500/30 text-xs font-bold flex items-center gap-1.5 transition-all"
              >
                <span>Inspect Pipeline</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Pipeline Modal */}
      <PulseGuardModal
        evaluation={selectedEvaluation}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
};
