import React, { useState } from 'react';
import { useData } from '../services/dataStore';
import { 
  TrendingUp, 
  TrendingDown, 
  Minus, 
  Sparkles, 
  Search, 
  Filter, 
  ShieldCheck, 
  AlertTriangle,
  ArrowRight
} from 'lucide-react';
import { generateAllMemberPredictions } from '../intelligence/predictiveEngine';
import { evaluatePulseGuard } from '../intelligence/pulseGuard';
import { PredictionCard } from '../components/intelligence/PredictionCard';
import { PulseGuardModal } from '../components/intelligence/PulseGuardModal';
import { PulseGuardEvaluation } from '../types';

export const PredictionsPage: React.FC = () => {
  const { members } = useData();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRiskFilter, setSelectedRiskFilter] = useState<string>('all');
  const [selectedEvaluation, setSelectedEvaluation] = useState<PulseGuardEvaluation | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const predictions = generateAllMemberPredictions(members);

  const filteredPredictions = predictions.filter(p => {
    if (selectedRiskFilter !== 'all' && p.riskLevel !== selectedRiskFilter) return false;
    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      return (
        p.entityName.toLowerCase().includes(q) ||
        p.entityId.toLowerCase().includes(q) ||
        p.signals.some(s => s.toLowerCase().includes(q))
      );
    }
    return true;
  });

  const handleOpenPulseGuard = (memberId: string) => {
    const member = members.find(m => m.memberId === memberId);
    if (member) {
      setSelectedEvaluation(evaluatePulseGuard(member));
      setIsModalOpen(true);
    }
  };

  const highRiskCount = predictions.filter(p => p.riskLevel === 'High').length;
  const modRiskCount = predictions.filter(p => p.riskLevel === 'Moderate').length;
  const lowRiskCount = predictions.filter(p => p.riskLevel === 'Low').length;

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-cyan-400 mb-1">
            <TrendingUp className="w-4 h-4 text-cyan-400" />
            <span>EXPLAINABLE PREDICTIVE INTELLIGENCE</span>
          </div>
          <h1 className="text-2xl lg:text-3xl font-extrabold text-white font-display">
            Future Engagement Trajectory & Risk Forecast
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Estimates direction (Increasing, Stable, Declining) and detects early signals before dropouts occur.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-xl bg-rose-500/20 text-rose-300 border border-rose-500/30 text-xs font-semibold">
            {highRiskCount} High Risk
          </span>
          <span className="px-3 py-1 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-semibold">
            {modRiskCount} Moderate
          </span>
          <span className="px-3 py-1 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-semibold">
            {lowRiskCount} Stable/Low
          </span>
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
            placeholder="Search predictions by member name, signals..."
            className="w-full pl-10 pr-4 py-2 rounded-xl glass-input text-xs"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto">
          {['all', 'High', 'Moderate', 'Low'].map(lvl => (
            <button
              key={lvl}
              onClick={() => setSelectedRiskFilter(lvl)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all whitespace-nowrap ${
                selectedRiskFilter === lvl
                  ? 'bg-blue-600 text-white shadow-glow-cyan'
                  : 'bg-slate-800/60 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-700/40'
              }`}
            >
              {lvl === 'all' ? 'All Risk Levels' : `${lvl} Risk`}
            </button>
          ))}
        </div>
      </div>

      {/* Predictions Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredPredictions.map(p => (
          <PredictionCard
            key={p.entityId}
            prediction={p}
            onOpenPulseGuard={() => handleOpenPulseGuard(p.entityId)}
          />
        ))}
      </div>

      {/* PulseGuard Pipeline Modal */}
      <PulseGuardModal
        evaluation={selectedEvaluation}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
};
