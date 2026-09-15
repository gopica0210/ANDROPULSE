import React from 'react';
import { useData } from '../services/dataStore';
import { 
  Users, 
  CheckCircle, 
  HeartPulse, 
  FolderGit2, 
  HeartHandshake, 
  AlertTriangle, 
  ShieldCheck, 
  TrendingUp, 
  Sparkles, 
  ArrowRight, 
  CheckSquare,
  Activity,
  CalendarCheck
} from 'lucide-react';
import { MetricCard } from '../components/common/MetricCard';
import { HealthGauge } from '../components/charts/HealthGauge';
import { DomainComparisonBar } from '../components/charts/DomainComparisonBar';
import { ArchetypeBadge } from '../components/common/ArchetypeBadge';
import { ActionCenterCard } from '../components/intelligence/ActionCenterCard';
import { StatusBadge } from '../components/common/StatusBadge';
import { Archetype, DomainId } from '../types';

interface ClubOverviewPageProps {
  onNavigateTab: (tab: any) => void;
  onSelectDomain: (domainId: string) => void;
  onSelectMember: (memberId: string) => void;
  onOpenPulseGuard: (memberId?: string) => void;
}

export const ClubOverviewPage: React.FC<ClubOverviewPageProps> = ({
  onNavigateTab,
  onSelectDomain,
  onSelectMember,
  onOpenPulseGuard
}) => {
  const { clubHealth, members, alerts, recommendations } = useData();

  const recentAlerts = alerts.slice(0, 4);
  const activeRecommendations = recommendations.filter(r => !r.actionTaken).slice(0, 3);

  const archetypesList: Archetype[] = [
    'Core Member', 'Builder', 'Silent Contributor', 'Learner', 'Emerging', 'At Risk'
  ];

  return (
    <div className="space-y-8 animate-fade-in pb-12">
      {/* Hero Welcome Banner with Tagline & USP */}
      <div className="relative rounded-3xl overflow-hidden glass-panel p-6 lg:p-8 border border-slate-700/60 shadow-2xl bg-gradient-to-r from-blue-950/40 via-indigo-950/30 to-purple-950/40">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-300 text-xs font-semibold mb-3">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span>Multi-Pillar Club Intelligence Operating System</span>
            </div>
            <h1 className="text-2xl lg:text-4xl font-extrabold text-white tracking-tight font-display">
              ClubPulse Intelligence Hub
            </h1>
            <p className="text-sm text-slate-300 mt-2 leading-relaxed font-medium">
              &ldquo;ClubPulse doesn’t just measure participation. It understands it, validates it, predicts it, and helps leaders act.&rdquo;
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => onNavigateTab('ask-clubpulse')}
              className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-bold shadow-glow-cyan transition-all flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-cyan-300" />
              <span>Ask ClubPulse (NLP)</span>
            </button>

            <button
              onClick={() => onNavigateTab('action-center')}
              className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold border border-slate-700 transition-all flex items-center gap-2"
            >
              <span>Action Center</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Primary KPI Cards Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <MetricCard
          title="Total Members"
          value={clubHealth.totalMembers}
          subtitle="Across 6 active domains"
          icon={Users}
          iconColor="text-blue-400"
          trend="neutral"
          trendValue="120 target"
          glow="blue"
          onClick={() => onNavigateTab('members')}
        />

        <MetricCard
          title="Active Members"
          value={clubHealth.activeMembers}
          subtitle={`${Math.round((clubHealth.activeMembers / clubHealth.totalMembers) * 100)}% active engagement`}
          icon={CheckCircle}
          iconColor="text-emerald-400"
          trend="up"
          trendValue="+4.2%"
          glow="emerald"
          onClick={() => onNavigateTab('members')}
        />

        <MetricCard
          title="At-Risk Signals"
          value={clubHealth.atRiskMembers}
          subtitle="Validated by PulseGuard"
          icon={AlertTriangle}
          iconColor="text-rose-400"
          trend="down"
          trendValue="Needs action"
          glow="rose"
          onClick={() => onNavigateTab('alerts')}
        />

        <MetricCard
          title="Silent Contributors"
          value={clubHealth.silentContributors}
          subtitle="Low attendance, high output"
          icon={ShieldCheck}
          iconColor="text-purple-400"
          trend="neutral"
          trendValue="Protected"
          glow="purple"
          onClick={() => onNavigateTab('members')}
        />
      </div>

      {/* Second KPI Strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <MetricCard
          title="Avg Attendance"
          value={`${clubHealth.avgAttendance}%`}
          subtitle="Meeting & workshop average"
          icon={CalendarCheck}
          iconColor="text-cyan-400"
          glow="cyan"
          onClick={() => onNavigateTab('sessions')}
        />

        <MetricCard
          title="Task Completion"
          value={`${clubHealth.avgTaskCompletion}%`}
          subtitle="960 tasks evaluated"
          icon={CheckSquare}
          iconColor="text-indigo-400"
          glow="blue"
          onClick={() => onNavigateTab('tasks')}
        />

        <MetricCard
          title="Project Activity"
          value={`${clubHealth.avgProjectParticipation}%`}
          subtitle="24 collaborative squads"
          icon={FolderGit2}
          iconColor="text-amber-400"
          glow="amber"
          onClick={() => onNavigateTab('projects')}
        />

        <MetricCard
          title="Total Contributions"
          value={clubHealth.totalContributions}
          subtitle="Verified code & docs"
          icon={HeartHandshake}
          iconColor="text-pink-400"
          glow="purple"
          onClick={() => onNavigateTab('contributions')}
        />
      </div>

      {/* Central Health & Domain Breakdown Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Club Health Score Gauge */}
        <div className="lg:col-span-5 glass-panel rounded-3xl p-6 lg:p-8 border border-slate-700/60 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <HeartPulse className="w-5 h-5 text-emerald-400" />
                <h3 className="text-base font-bold text-white font-display">Composite Club Health</h3>
              </div>
              <button
                onClick={() => onNavigateTab('club-health')}
                className="text-xs text-blue-400 hover:text-blue-300 font-semibold flex items-center gap-1"
              >
                <span>Why Analysis</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
            <p className="text-xs text-slate-400">
              Aggregated from attendance, tasks, projects, workshops, and verified peer contributions.
            </p>
          </div>

          <div className="my-6">
            <HealthGauge 
              score={clubHealth.currentScore} 
              previousScore={clubHealth.previousScore}
              deltaPercent={clubHealth.deltaPercent}
              trend={clubHealth.trend}
            />
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-900/60 border border-slate-800 text-xs text-slate-300">
            <div className="flex items-center justify-between text-[11px] font-semibold text-slate-400 mb-1">
              <span>Main Drivers:</span>
              <span className="text-emerald-400 font-bold">Stable Core (+8%)</span>
            </div>
            <p className="text-[11px] text-slate-300 leading-relaxed">
              Task submission remains high (75.6%), while Wednesday Club Hour offline turnout (+23.6%) offsets slight midterm drops.
            </p>
          </div>
        </div>

        {/* 6 Domain Comparative Rankings */}
        <div className="lg:col-span-7 glass-panel rounded-3xl p-6 lg:p-8 border border-slate-700/60 shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-bold text-white font-display">Domain Health Rankings</h3>
              <p className="text-xs text-slate-400">Comparative multi-pillar health across all 6 domains.</p>
            </div>
            <button
              onClick={() => onNavigateTab('domains')}
              className="text-xs text-blue-400 hover:text-blue-300 font-semibold flex items-center gap-1"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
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

      {/* Archetype Distribution Strip */}
      <div className="glass-panel rounded-3xl p-6 border border-slate-700/60 shadow-xl">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-base font-bold text-white font-display">Member Archetype Distribution</h3>
            <p className="text-xs text-slate-400">Behavioral classification understanding different member participation styles.</p>
          </div>
          <button
            onClick={() => onNavigateTab('members')}
            className="text-xs text-blue-400 hover:text-blue-300 font-semibold flex items-center gap-1"
          >
            <span>Directory Filter</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
          {archetypesList.map((archetype) => {
            const count = clubHealth.archetypeBreakdown[archetype] || 0;
            const pct = Math.round((count / clubHealth.totalMembers) * 100);

            return (
              <div 
                key={archetype}
                onClick={() => onNavigateTab('members')}
                className="p-3.5 rounded-2xl bg-slate-800/40 border border-slate-700/50 hover:bg-slate-800 hover:border-slate-600 transition-all cursor-pointer text-center group"
              >
                <ArchetypeBadge archetype={archetype} size="sm" />
                <div className="text-2xl font-bold text-white font-display mt-2 group-hover:text-blue-400 transition-colors">
                  {count}
                </div>
                <span className="text-[11px] text-slate-400">{pct}% of club</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Grid: Pulse Alerts & Action Center */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Latest Pulse Alerts */}
        <div className="lg:col-span-6 glass-panel rounded-3xl p-6 border border-slate-700/60 shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-rose-400" />
              <h3 className="text-base font-bold text-white font-display">Active Pulse Alerts</h3>
            </div>
            <button
              onClick={() => onNavigateTab('alerts')}
              className="text-xs text-blue-400 hover:text-blue-300 font-semibold flex items-center gap-1"
            >
              <span>All Alerts</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-3">
            {recentAlerts.map(alert => (
              <div 
                key={alert.alertId}
                className="p-3.5 rounded-2xl bg-slate-800/40 border border-slate-700/40 hover:border-slate-600 transition-all"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <StatusBadge status={alert.severity} size="sm" />
                      <span className="text-xs font-bold text-white">{alert.title}</span>
                    </div>
                    <p className="text-[11px] text-slate-300 mt-1 line-clamp-2">{alert.whyExplanation}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between mt-3 pt-2 border-t border-slate-700/40 text-[11px]">
                  <span className="text-slate-400">PulseGuard: <strong className="text-cyan-400">{alert.pulseGuardStatus}</strong></span>
                  <button
                    onClick={() => onOpenPulseGuard(alert.entityId)}
                    className="text-blue-400 hover:text-blue-300 font-medium flex items-center gap-1"
                  >
                    <span>Inspect Pipeline</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Action Center Recommendations */}
        <div className="lg:col-span-6 glass-panel rounded-3xl p-6 border border-slate-700/60 shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-cyan-400" />
              <h3 className="text-base font-bold text-white font-display">Recommended Actions</h3>
            </div>
            <button
              onClick={() => onNavigateTab('action-center')}
              className="text-xs text-blue-400 hover:text-blue-300 font-semibold flex items-center gap-1"
            >
              <span>Action Hub</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-3">
            {activeRecommendations.map(rec => (
              <ActionCenterCard
                key={rec.id}
                recommendation={rec}
                onSelectMember={(mId) => {
                  onSelectMember(mId);
                  onNavigateTab('members');
                }}
                onSelectDomain={(dId) => {
                  onSelectDomain(dId);
                  onNavigateTab('domains');
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
