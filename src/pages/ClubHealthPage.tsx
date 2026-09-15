import React from 'react';
import { useData } from '../services/dataStore';
import { 
  HeartPulse, 
  TrendingUp, 
  TrendingDown, 
  ArrowUpRight, 
  ArrowDownRight, 
  CheckCircle, 
  AlertCircle, 
  Sparkles,
  Layers,
  Award
} from 'lucide-react';
import { HealthGauge } from '../components/charts/HealthGauge';
import { WhyEngineCard } from '../components/intelligence/WhyEngineCard';
import { DomainComparisonBar } from '../components/charts/DomainComparisonBar';

interface ClubHealthPageProps {
  onSelectDomain: (domainId: string) => void;
  onNavigateTab: (tab: any) => void;
}

export const ClubHealthPage: React.FC<ClubHealthPageProps> = ({
  onSelectDomain,
  onNavigateTab
}) => {
  const { clubHealth, members } = useData();

  const clubWhyAnalysis = {
    title: "Club Health Why Decomposition",
    entityName: "Entire Club (120 Members)",
    overallDeltaPercent: clubHealth.deltaPercent,
    factors: [
      {
        factor: "Task Milestone Execution",
        deltaPercent: parseFloat((clubHealth.avgTaskCompletion - 80).toFixed(1)),
        impactWeight: 25,
        direction: clubHealth.avgTaskCompletion >= 75 ? 'up' as const : 'down' as const,
        explanation: `Average task completion is ${clubHealth.avgTaskCompletion}% across 8 weekly challenge sets.`
      },
      {
        factor: "Project Milestone Progress",
        deltaPercent: parseFloat((clubHealth.avgProjectParticipation - 75).toFixed(1)),
        impactWeight: 25,
        direction: clubHealth.avgProjectParticipation >= 70 ? 'up' as const : 'down' as const,
        explanation: `24 active & completed projects maintain an average health index of ${clubHealth.avgProjectParticipation}%.`
      },
      {
        factor: "Session & Meeting Attendance",
        deltaPercent: parseFloat((clubHealth.avgAttendance - 75).toFixed(1)),
        impactWeight: 25,
        direction: clubHealth.avgAttendance >= 72 ? 'up' as const : 'down' as const,
        explanation: `Meeting attendance sits at ${clubHealth.avgAttendance}%, with strong Wednesday Club Hour turnouts.`
      },
      {
        factor: "Peer & Technical Contributions",
        deltaPercent: parseFloat((((clubHealth.totalContributions - 130) / 130) * 100).toFixed(1)),
        impactWeight: 25,
        direction: 'up' as const,
        explanation: `${clubHealth.totalContributions} verified contributions logged across code reviews, docs, and mentoring.`
      }
    ],
    summaryExplanation: `Club health is currently at ${clubHealth.currentScore}/100 index (${clubHealth.deltaPercent > 0 ? '+' : ''}${clubHealth.deltaPercent}% change). Strong technical contribution activity and high core retention stabilize performance against slight midterm submission variances.`
  };

  return (
    <div className="space-y-8 animate-fade-in pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-blue-400 mb-1">
            <HeartPulse className="w-4 h-4 text-emerald-400" />
            <span>EXPLAINABLE HEALTH INTELLIGENCE</span>
          </div>
          <h1 className="text-2xl lg:text-3xl font-extrabold text-white font-display">
            Club Health Analytics & Driver Breakdown
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Real-time composite health index calculated from source Firestore activity records.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="px-3.5 py-1.5 rounded-xl bg-blue-500/10 border border-blue-500/30 text-xs font-semibold text-blue-300">
            Baseline: 75.8 (Previous Period)
          </div>
        </div>
      </div>

      {/* Top Section: Health Gauge + Driver Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 glass-panel rounded-3xl p-6 lg:p-8 border border-slate-700/60 shadow-xl flex flex-col items-center justify-center text-center">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-2">Overall Club Health</h3>
          <HealthGauge 
            score={clubHealth.currentScore} 
            previousScore={clubHealth.previousScore}
            deltaPercent={clubHealth.deltaPercent}
            trend={clubHealth.trend}
          />
          <p className="text-xs text-slate-300 mt-6 max-w-sm">
            Health score is dynamically recomputed whenever attendance, task submissions, or verified contributions change in Firebase.
          </p>
        </div>

        <div className="lg:col-span-7">
          <WhyEngineCard analysis={clubWhyAnalysis} />
        </div>
      </div>

      {/* Positive vs Negative Drivers Strip */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Positive Drivers */}
        <div className="glass-panel rounded-3xl p-6 border border-emerald-500/30 bg-emerald-950/10 shadow-lg">
          <div className="flex items-center gap-2 mb-4">
            <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-400">
              <ArrowUpRight className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white font-display">Primary Positive Health Drivers</h3>
          </div>

          <ul className="space-y-3 text-xs text-slate-300">
            <li className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-800/40 border border-slate-700/40">
              <CheckCircle className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
              <div>
                <strong className="text-white">High Core Member Stability:</strong> 
                <span> {clubHealth.coreMembers} members ({Math.round((clubHealth.coreMembers / clubHealth.totalMembers) * 100)}%) maintain 90%+ across all 5 key pillars.</span>
              </div>
            </li>
            <li className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-800/40 border border-slate-700/40">
              <CheckCircle className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
              <div>
                <strong className="text-white">Wednesday Club Hour Surge:</strong> 
                <span> Attendance jumped to 94% on interactive demonstration workshops.</span>
              </div>
            </li>
            <li className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-800/40 border border-slate-700/40">
              <CheckCircle className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
              <div>
                <strong className="text-white">Asynchronous Contribution Velocity:</strong> 
                <span> {clubHealth.totalContributions} verified contributions logged across code, designs, and docs.</span>
              </div>
            </li>
          </ul>
        </div>

        {/* Areas Needing Attention */}
        <div className="glass-panel rounded-3xl p-6 border border-rose-500/30 bg-rose-950/10 shadow-lg">
          <div className="flex items-center gap-2 mb-4">
            <div className="p-2 rounded-xl bg-rose-500/20 text-rose-400">
              <ArrowDownRight className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white font-display">Attention Areas & Risk Drivers</h3>
          </div>

          <ul className="space-y-3 text-xs text-slate-300">
            <li className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-800/40 border border-slate-700/40">
              <AlertCircle className="w-4 h-4 text-rose-400 mt-0.5 flex-shrink-0" />
              <div>
                <strong className="text-white">At-Risk Member Signals:</strong> 
                <span> {clubHealth.atRiskMembers} members have sustained multi-pillar drops requiring Action Center follow-up.</span>
              </div>
            </li>
            <li className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-800/40 border border-slate-700/40">
              <AlertCircle className="w-4 h-4 text-rose-400 mt-0.5 flex-shrink-0" />
              <div>
                <strong className="text-white">Web Dev Task Submission Dip:</strong> 
                <span> 14.1% decrease in task completion following full-stack integration assignments.</span>
              </div>
            </li>
            <li className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-800/40 border border-slate-700/40">
              <AlertCircle className="w-4 h-4 text-rose-400 mt-0.5 flex-shrink-0" />
              <div>
                <strong className="text-white">Project Onboarding Gap:</strong> 
                <span> Emerging cohort members have high workshop attendance but have not joined active project squads.</span>
              </div>
            </li>
          </ul>
        </div>
      </div>

      {/* Domain Comparative Breakdown */}
      <div className="glass-panel rounded-3xl p-6 lg:p-8 border border-slate-700/60 shadow-xl">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-base font-bold text-white font-display">Domain Health Comparative Table</h3>
            <p className="text-xs text-slate-400">Click any domain to open its dedicated dashboard & rules manager.</p>
          </div>
        </div>

        <DomainComparisonBar 
          domainHealths={clubHealth.domainHealths} 
          onSelectDomain={(id) => {
            onSelectDomain(id);
            onNavigateTab('domains');
          }}
        />
      </div>
    </div>
  );
};
