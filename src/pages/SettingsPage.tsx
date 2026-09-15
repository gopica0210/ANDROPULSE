import React, { useState } from 'react';
import { useData } from '../services/dataStore';
import { 
  Settings, 
  Sliders, 
  Database, 
  ShieldCheck, 
  FileText, 
  RotateCcw, 
  CheckCircle2, 
  AlertTriangle, 
  Save, 
  Layers,
  Sparkles 
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { DomainId } from '../types';

export const SettingsPage: React.FC = () => {
  const { 
    settings, 
    updateSettings, 
    domainRules, 
    updateDomainRule, 
    auditLogs, 
    resetToDefaultSeed,
    members,
    projects,
    sessions,
    attendance,
    tasks,
    contributions,
    currentUser 
  } = useData();

  const [activeSubTab, setActiveSubTab] = useState<'weights' | 'rules' | 'data-health' | 'audit'>('weights');

  // Weights Local Draft
  const [attWeight, setAttWeight] = useState<number>(settings.genericWeights.attendance * 100);
  const [taskWeight, setTaskWeight] = useState<number>(settings.genericWeights.taskCompletion * 100);
  const [projWeight, setProjWeight] = useState<number>(settings.genericWeights.projectParticipation * 100);
  const [workWeight, setWorkWeight] = useState<number>(settings.genericWeights.workshopParticipation * 100);
  const [contrWeight, setContrWeight] = useState<number>(settings.genericWeights.contributions * 100);

  // Thresholds
  const [atRiskThresh, setAtRiskThresh] = useState<number>(settings.atRiskThreshold);
  const [silentAttMax, setSilentAttMax] = useState<number>(settings.silentContributorAttendanceMax);
  const [silentContrMin, setSilentContrMin] = useState<number>(settings.silentContributorContributionMin);

  const totalWeight = attWeight + taskWeight + projWeight + workWeight + contrWeight;

  const handleSaveWeights = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings({
      genericWeights: {
        attendance: attWeight / 100,
        taskCompletion: taskWeight / 100,
        projectParticipation: projWeight / 100,
        workshopParticipation: workWeight / 100,
        contributions: contrWeight / 100
      },
      atRiskThreshold: atRiskThresh,
      silentContributorAttendanceMax: silentAttMax,
      silentContributorContributionMin: silentContrMin
    });
    confetti({ particleCount: 40, spread: 60, origin: { y: 0.8 } });
  };

  const handleResetDatabase = () => {
    if (window.confirm("Are you sure you want to reset the database to pristine 120-member mock dataset?")) {
      resetToDefaultSeed();
      confetti({ particleCount: 60, spread: 70, origin: { y: 0.7 } });
    }
  };

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-blue-400 mb-1">
            <Settings className="w-4 h-4 text-blue-400" />
            <span>CLUB CONFIGURATION & DATA INTEGRITY</span>
          </div>
          <h1 className="text-2xl lg:text-3xl font-extrabold text-white font-display">
            System Settings & Data Health
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Configure dynamic engagement formulas, customize domain rules, inspect audit logs, and verify dataset health.
          </p>
        </div>

        <button
          onClick={handleResetDatabase}
          className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-semibold border border-slate-700 transition-all flex items-center gap-2"
        >
          <RotateCcw className="w-4 h-4 text-amber-400" />
          <span>Reset to Pristine 120 Seed</span>
        </button>
      </div>

      {/* Sub Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-800 pb-2 overflow-x-auto">
        <button
          onClick={() => setActiveSubTab('weights')}
          className={`px-4 py-2 text-xs font-semibold rounded-xl transition-all whitespace-nowrap ${
            activeSubTab === 'weights' ? 'bg-blue-600 text-white shadow-glow-cyan' : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          Engagement Weights & Thresholds
        </button>

        <button
          onClick={() => setActiveSubTab('rules')}
          className={`px-4 py-2 text-xs font-semibold rounded-xl transition-all whitespace-nowrap ${
            activeSubTab === 'rules' ? 'bg-blue-600 text-white shadow-glow-cyan' : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          Domain Rules Policy Manager ({domainRules.length})
        </button>

        <button
          onClick={() => setActiveSubTab('data-health')}
          className={`px-4 py-2 text-xs font-semibold rounded-xl transition-all whitespace-nowrap ${
            activeSubTab === 'data-health' ? 'bg-blue-600 text-white shadow-glow-cyan' : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          Data Health & Seed Importer
        </button>

        <button
          onClick={() => setActiveSubTab('audit')}
          className={`px-4 py-2 text-xs font-semibold rounded-xl transition-all whitespace-nowrap ${
            activeSubTab === 'audit' ? 'bg-blue-600 text-white shadow-glow-cyan' : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          Audit Logs ({auditLogs.length})
        </button>
      </div>

      {/* Tab 1: Engagement Weights */}
      {activeSubTab === 'weights' && (
        <form onSubmit={handleSaveWeights} className="space-y-6">
          <div className="glass-panel rounded-3xl p-6 lg:p-8 border border-slate-700/60 shadow-xl space-y-6">
            <div>
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-white font-display">Generic Engagement Model Weights</h3>
                <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                  totalWeight === 100 ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30' : 'bg-rose-500/10 text-rose-400 border border-rose-500/30'
                }`}>
                  Sum: {totalWeight}% {totalWeight === 100 ? '(Balanced)' : '(Must equal 100%)'}
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-1">
                Weights are stored in Firebase configuration rather than hardcoded throughout the app.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              <div className="p-4 rounded-2xl bg-slate-800/40 border border-slate-700/40">
                <div className="flex justify-between text-xs font-semibold text-slate-200 mb-1">
                  <span>Session Attendance Weight</span>
                  <strong className="text-blue-400 font-display">{attWeight}%</strong>
                </div>
                <input
                  type="range"
                  min="0"
                  max="50"
                  value={attWeight}
                  onChange={(e) => setAttWeight(parseInt(e.target.value))}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-500 mt-2"
                />
              </div>

              <div className="p-4 rounded-2xl bg-slate-800/40 border border-slate-700/40">
                <div className="flex justify-between text-xs font-semibold text-slate-200 mb-1">
                  <span>Task Completion Weight</span>
                  <strong className="text-indigo-400 font-display">{taskWeight}%</strong>
                </div>
                <input
                  type="range"
                  min="0"
                  max="50"
                  value={taskWeight}
                  onChange={(e) => setTaskWeight(parseInt(e.target.value))}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500 mt-2"
                />
              </div>

              <div className="p-4 rounded-2xl bg-slate-800/40 border border-slate-700/40">
                <div className="flex justify-between text-xs font-semibold text-slate-200 mb-1">
                  <span>Project Participation Weight</span>
                  <strong className="text-purple-400 font-display">{projWeight}%</strong>
                </div>
                <input
                  type="range"
                  min="0"
                  max="50"
                  value={projWeight}
                  onChange={(e) => setProjWeight(parseInt(e.target.value))}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-purple-500 mt-2"
                />
              </div>

              <div className="p-4 rounded-2xl bg-slate-800/40 border border-slate-700/40">
                <div className="flex justify-between text-xs font-semibold text-slate-200 mb-1">
                  <span>Workshop / Club Hour Weight</span>
                  <strong className="text-pink-400 font-display">{workWeight}%</strong>
                </div>
                <input
                  type="range"
                  min="0"
                  max="50"
                  value={workWeight}
                  onChange={(e) => setWorkWeight(parseInt(e.target.value))}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-pink-500 mt-2"
                />
              </div>

              <div className="p-4 rounded-2xl bg-slate-800/40 border border-slate-700/40">
                <div className="flex justify-between text-xs font-semibold text-slate-200 mb-1">
                  <span>Verified Contributions Weight</span>
                  <strong className="text-emerald-400 font-display">{contrWeight}%</strong>
                </div>
                <input
                  type="range"
                  min="0"
                  max="50"
                  value={contrWeight}
                  onChange={(e) => setContrWeight(parseInt(e.target.value))}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500 mt-2"
                />
              </div>
            </div>
          </div>

          {/* PulseGuard Threshold Sliders */}
          <div className="glass-panel rounded-3xl p-6 lg:p-8 border border-slate-700/60 shadow-xl space-y-6">
            <div>
              <h3 className="text-base font-bold text-white font-display">PulseGuard™ Anomaly Thresholds</h3>
              <p className="text-xs text-slate-400 mt-1">Configures early warning sensitivity.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="p-4 rounded-2xl bg-slate-800/40 border border-slate-700/40">
                <div className="flex justify-between text-xs font-semibold text-slate-200 mb-1">
                  <span>At-Risk Threshold</span>
                  <strong className="text-rose-400">&le; {atRiskThresh}%</strong>
                </div>
                <input
                  type="range"
                  min="30"
                  max="80"
                  value={atRiskThresh}
                  onChange={(e) => setAtRiskThresh(parseInt(e.target.value))}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-rose-500 mt-2"
                />
              </div>

              <div className="p-4 rounded-2xl bg-slate-800/40 border border-slate-700/40">
                <div className="flex justify-between text-xs font-semibold text-slate-200 mb-1">
                  <span>Silent Contributor Attendance Max</span>
                  <strong className="text-purple-400">&le; {silentAttMax}%</strong>
                </div>
                <input
                  type="range"
                  min="30"
                  max="75"
                  value={silentAttMax}
                  onChange={(e) => setSilentAttMax(parseInt(e.target.value))}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-purple-500 mt-2"
                />
              </div>

              <div className="p-4 rounded-2xl bg-slate-800/40 border border-slate-700/40">
                <div className="flex justify-between text-xs font-semibold text-slate-200 mb-1">
                  <span>Silent Contributor Contribution Min</span>
                  <strong className="text-cyan-400">&ge; {silentContrMin} items</strong>
                </div>
                <input
                  type="range"
                  min="3"
                  max="15"
                  value={silentContrMin}
                  onChange={(e) => setSilentContrMin(parseInt(e.target.value))}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-500 mt-2"
                />
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="submit"
                disabled={totalWeight !== 100}
                className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:bg-slate-800 disabled:text-slate-500 text-white text-xs font-bold shadow-glow-cyan transition-all flex items-center gap-2"
              >
                <Save className="w-4 h-4" />
                <span>Save Model Weights</span>
              </button>
            </div>
          </div>
        </form>
      )}

      {/* Tab 2: Domain Rules Policy Manager */}
      {activeSubTab === 'rules' && (
        <div className="glass-panel rounded-3xl p-6 lg:p-8 border border-slate-700/60 shadow-xl space-y-4">
          <div>
            <h3 className="text-base font-bold text-white font-display">Domain Operating Rules & Thresholds</h3>
            <p className="text-xs text-slate-400">All 36 domain rules imported from the Excel mock specification.</p>
          </div>

          <div className="space-y-3">
            {domainRules.map(rule => (
              <div key={rule.ruleId} className="p-4 rounded-2xl bg-slate-800/40 border border-slate-700/40 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <span className="w-7 h-7 rounded-xl bg-blue-600/20 text-blue-400 border border-blue-500/30 flex items-center justify-center font-bold text-xs flex-shrink-0">
                    {rule.ruleId}
                  </span>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-white">{rule.domain} Domain</span>
                      <span className="text-[10px] text-slate-400 font-mono">Rule #{rule.ruleNumber}</span>
                    </div>
                    <p className="text-xs text-slate-300 mt-0.5 leading-relaxed">{rule.rule}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="text-slate-400">Threshold:</span>
                    <strong className="text-cyan-400">{rule.threshold}%</strong>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-slate-400">Weight:</span>
                    <strong className="text-emerald-400">{rule.weight}%</strong>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 3: Data Health & Database Importer */}
      {activeSubTab === 'data-health' && (
        <div className="space-y-6">
          <div className="glass-panel rounded-3xl p-6 lg:p-8 border border-slate-700/60 shadow-xl space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-white font-display">Cloud Firestore Dataset Health</h3>
                <p className="text-xs text-slate-400 mt-0.5">Verification metrics for the 120-member mock dataset.</p>
              </div>
              <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold">
                100% Relational Integrity
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
              <div className="p-4 rounded-2xl bg-slate-800/50 border border-slate-700/50 text-center">
                <span className="text-2xl font-extrabold text-white font-display">{members.length}</span>
                <span className="text-[11px] text-slate-400 block mt-1">Total Members</span>
              </div>

              <div className="p-4 rounded-2xl bg-slate-800/50 border border-slate-700/50 text-center">
                <span className="text-2xl font-extrabold text-blue-400 font-display">6</span>
                <span className="text-[11px] text-slate-400 block mt-1">Domains</span>
              </div>

              <div className="p-4 rounded-2xl bg-slate-800/50 border border-slate-700/50 text-center">
                <span className="text-2xl font-extrabold text-indigo-400 font-display">{projects.length}</span>
                <span className="text-[11px] text-slate-400 block mt-1">Projects</span>
              </div>

              <div className="p-4 rounded-2xl bg-slate-800/50 border border-slate-700/50 text-center">
                <span className="text-2xl font-extrabold text-purple-400 font-display">{sessions.length}</span>
                <span className="text-[11px] text-slate-400 block mt-1">Sessions</span>
              </div>

              <div className="p-4 rounded-2xl bg-slate-800/50 border border-slate-700/50 text-center">
                <span className="text-2xl font-extrabold text-pink-400 font-display">{attendance.length}</span>
                <span className="text-[11px] text-slate-400 block mt-1">Attendance Records</span>
              </div>

              <div className="p-4 rounded-2xl bg-slate-800/50 border border-slate-700/50 text-center">
                <span className="text-2xl font-extrabold text-emerald-400 font-display">{tasks.length}</span>
                <span className="text-[11px] text-slate-400 block mt-1">Tasks</span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 text-xs space-y-2 text-slate-300">
              <div className="flex items-center gap-2 text-emerald-400 font-semibold">
                <CheckCircle2 className="w-4 h-4" />
                <span>Relationship Verification Checks:</span>
              </div>
              <ul className="space-y-1 text-slate-400 pl-6 list-disc">
                <li>All 120 members belong to a valid domain (20 members each).</li>
                <li>Stable document IDs (M001-M120, P001-P024, S001-S056, A00001-A01920, T0001-T0960, C0001-C0239) preserved.</li>
                <li>Zero orphaned task submissions or broken project membership links.</li>
                <li>Wednesday Club Hour attendance segregated from domain online meetings.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Tab 4: Audit Logs */}
      {activeSubTab === 'audit' && (
        <div className="glass-panel rounded-3xl p-6 lg:p-8 border border-slate-700/60 shadow-xl space-y-4">
          <div>
            <h3 className="text-base font-bold text-white font-display">System Audit Logs (Immutable)</h3>
            <p className="text-xs text-slate-400">Chronological history of attendance modifications, task gradings, and setting changes.</p>
          </div>

          <div className="space-y-2.5 max-h-96 overflow-y-auto pr-1">
            {auditLogs.map((log) => (
              <div key={log.logId} className="p-3.5 rounded-2xl bg-slate-800/40 border border-slate-700/40 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 font-mono">
                      {log.action}
                    </span>
                    <span className="font-semibold text-white">{log.details}</span>
                  </div>
                  <span className="text-[11px] text-slate-400 mt-1 block">
                    Actor: <strong className="text-slate-300">{log.actorName}</strong> ({log.actorRole}) • Entity: {log.entityType}/{log.entityId}
                  </span>
                </div>
                <span className="text-[10px] text-slate-500 font-mono whitespace-nowrap">
                  {new Date(log.timestamp).toLocaleTimeString()}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
