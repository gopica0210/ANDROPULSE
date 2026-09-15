import React, { useState } from 'react';
import { useData } from '../services/dataStore';
import { DomainId, Member } from '../types';
import { 
  Grid, 
  Clock, 
  Calendar, 
  BookOpen, 
  Code2, 
  Users, 
  FolderGit2, 
  CheckSquare, 
  TrendingUp, 
  TrendingDown, 
  AlertTriangle, 
  Sparkles, 
  ArrowRight,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';
import { calculateDomainHealth } from '../intelligence/analyticsEngine';
import { generateDomainWhyAnalysis } from '../intelligence/whyEngine';
import { WhyEngineCard } from '../components/intelligence/WhyEngineCard';
import { ArchetypeBadge } from '../components/common/ArchetypeBadge';
import { StatusBadge } from '../components/common/StatusBadge';
import { TechLeetCodeTracker } from '../components/leetcode/TechLeetCodeTracker';

interface DomainsPageProps {
  selectedDomainId: string;
  setSelectedDomainId: (id: string) => void;
  onSelectMember: (memberId: string) => void;
  onNavigateTab: (tab: any) => void;
}

export const DomainsPage: React.FC<DomainsPageProps> = ({
  selectedDomainId,
  setSelectedDomainId,
  onSelectMember,
  onNavigateTab
}) => {
  const { domains, domainRules, members, projects, sessions, alerts, currentUser } = useData();

  const activeDomainId = (selectedDomainId || currentUser.domainId || 'tech') as DomainId;
  const currentDomain = domains.find(d => d.id === activeDomainId) || domains[0];

  const domainMembers = members.filter(m => m.domainId === activeDomainId);
  const domainProjects = projects.filter(p => p.domainId === activeDomainId);
  const domainSessions = sessions.filter(s => s.domainId === activeDomainId);
  const domainRulesList = domainRules.filter(r => r.domainId === activeDomainId);
  const domainAlerts = alerts.filter(a => a.domainId === activeDomainId);

  const domainHealth = calculateDomainHealth(activeDomainId, members);
  const domainWhy = generateDomainWhyAnalysis(activeDomainId, members);

  // Top contributors in domain
  const topContributors = [...domainMembers]
    .sort((a, b) => b.engagementScore - a.engagementScore)
    .slice(0, 5);

  // Members needing attention
  const membersNeedingAttention = domainMembers.filter(m => m.archetype === 'At Risk');

  return (
    <div className="space-y-8 animate-fade-in pb-12">
      {/* Domain Switcher Bar */}
      <div className="flex items-center gap-2 p-1.5 rounded-2xl glass-panel border border-slate-700/60 overflow-x-auto">
        {domains.map((dom) => {
          const isSelected = dom.id === activeDomainId;
          return (
            <button
              key={dom.id}
              onClick={() => setSelectedDomainId(dom.id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex items-center gap-2 ${
                isSelected
                  ? 'bg-blue-600 text-white shadow-glow-cyan'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <span>{dom.name}</span>
              <span className="text-[10px] px-1.5 py-0.2 rounded bg-slate-900/60 text-slate-300">
                20 members
              </span>
            </button>
          );
        })}
      </div>

      {/* Domain Hero Banner */}
      <div className="glass-panel rounded-3xl p-6 lg:p-8 border border-slate-700/60 shadow-xl bg-gradient-to-r from-slate-900/90 via-slate-800/80 to-blue-950/40">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="text-2xl lg:text-3xl font-extrabold text-white font-display">
                {currentDomain.name} Domain Intelligence
              </span>
              <span className="px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-semibold">
                {domainMembers.length} Members
              </span>
            </div>
            <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
              {currentDomain.description}
            </p>

            {/* Meeting Schedule & Focus */}
            <div className="flex flex-wrap items-center gap-4 mt-4 text-xs text-slate-400">
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800/60 border border-slate-700/50">
                <Clock className="w-3.5 h-3.5 text-cyan-400" />
                <span>Meeting: <strong className="text-white font-medium">{currentDomain.meetingDay} {currentDomain.meetingTime} ({currentDomain.meetingMode})</strong></span>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800/60 border border-slate-700/50">
                <BookOpen className="w-3.5 h-3.5 text-purple-400" />
                <span>Focus: <strong className="text-slate-200">{currentDomain.focus}</strong></span>
              </div>
            </div>
          </div>

          {/* Domain Health Card */}
          <div className="p-5 rounded-2xl bg-slate-800/60 border border-slate-700/60 flex flex-col items-center justify-center text-center min-w-[200px]">
            <span className="text-xs uppercase tracking-wider font-semibold text-slate-400">Domain Health</span>
            <div className="text-4xl font-extrabold text-white font-display mt-1">
              {domainHealth.healthScore}
            </div>
            <div className="flex items-center gap-1 text-xs font-semibold mt-1">
              {domainHealth.deltaPercent >= 0 ? (
                <span className="text-emerald-400 flex items-center gap-0.5">
                  <TrendingUp className="w-3.5 h-3.5" /> +{domainHealth.deltaPercent}%
                </span>
              ) : (
                <span className="text-rose-400 flex items-center gap-0.5">
                  <TrendingDown className="w-3.5 h-3.5" /> {domainHealth.deltaPercent}%
                </span>
              )}
              <span className="text-slate-500 font-normal">vs prev</span>
            </div>
          </div>
        </div>
      </div>

      {/* Pillar Metric Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl glass-panel border border-slate-700/60">
          <span className="text-xs text-slate-400">Avg Attendance</span>
          <div className="text-2xl font-bold text-white font-display mt-1">{domainHealth.avgAttendance}%</div>
          <span className="text-[11px] text-slate-500">Benchmark: 75%</span>
        </div>

        <div className="p-4 rounded-2xl glass-panel border border-slate-700/60">
          <span className="text-xs text-slate-400">Task Completion</span>
          <div className="text-2xl font-bold text-white font-display mt-1">{domainHealth.avgTaskCompletion}%</div>
          <span className="text-[11px] text-slate-500">Weekly assignments</span>
        </div>

        <div className="p-4 rounded-2xl glass-panel border border-slate-700/60">
          <span className="text-xs text-slate-400">Project Participation</span>
          <div className="text-2xl font-bold text-white font-display mt-1">{domainHealth.avgProjectParticipation}%</div>
          <span className="text-[11px] text-slate-500">{domainProjects.length} Active Projects</span>
        </div>

        <div className="p-4 rounded-2xl glass-panel border border-slate-700/60">
          <span className="text-xs text-slate-400">Total Contributions</span>
          <div className="text-2xl font-bold text-white font-display mt-1">{domainHealth.totalContributions}</div>
          <span className="text-[11px] text-slate-500">Peer reviews & code</span>
        </div>
      </div>

      {/* Tech Domain First-Class Feature: LeetCode Tracker */}
      {activeDomainId === 'tech' && (
        <TechLeetCodeTracker />
      )}

      {/* Domain Why Decomposition */}
      <WhyEngineCard analysis={domainWhy} />

      {/* Two Column Layout: Top Contributors & Members Needing Attention */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Top Contributors */}
        <div className="lg:col-span-6 glass-panel rounded-3xl p-6 border border-slate-700/60 shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-400" />
              <h3 className="text-base font-bold text-white font-display">Top Domain Contributors</h3>
            </div>
            <span className="text-xs text-slate-400 font-semibold">Ranked by Index</span>
          </div>

          <div className="space-y-2.5">
            {topContributors.map((m, idx) => (
              <div
                key={m.memberId}
                onClick={() => {
                  onSelectMember(m.memberId);
                  onNavigateTab('members');
                }}
                className="p-3.5 rounded-2xl bg-slate-800/40 border border-slate-700/40 hover:bg-slate-800 hover:border-slate-600 transition-all cursor-pointer flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <span className="w-6 text-xs font-bold text-slate-500">#{idx + 1}</span>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-white">{m.name}</span>
                      <span className="text-[10px] px-1.5 py-0.2 rounded bg-slate-700 text-slate-300">{m.role}</span>
                    </div>
                    <span className="text-[11px] text-slate-400">{m.primaryProject || 'Domain Project'}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <ArchetypeBadge archetype={m.archetype} size="sm" />
                  <span className="text-sm font-bold text-blue-400 font-display">{m.engagementScore}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Members Needing Attention (At Risk) */}
        <div className="lg:col-span-6 glass-panel rounded-3xl p-6 border border-slate-700/60 shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-rose-400" />
              <h3 className="text-base font-bold text-white font-display">Members Needing Attention</h3>
            </div>
            <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-rose-500/10 text-rose-400 border border-rose-500/20">
              {membersNeedingAttention.length} At Risk
            </span>
          </div>

          <div className="space-y-2.5">
            {membersNeedingAttention.map(m => (
              <div
                key={m.memberId}
                onClick={() => {
                  onSelectMember(m.memberId);
                  onNavigateTab('members');
                }}
                className="p-3.5 rounded-2xl bg-rose-950/10 border border-rose-500/30 hover:bg-rose-950/20 transition-all cursor-pointer flex items-center justify-between"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-white">{m.name}</span>
                    <span className="text-[10px] text-slate-400">{m.memberId}</span>
                  </div>
                  <div className="flex items-center gap-3 text-[11px] text-slate-400 mt-1">
                    <span>Att: <strong className="text-rose-400">{m.attendanceRate}%</strong></span>
                    <span>Tasks: <strong className="text-rose-400">{m.taskCompletionRate}%</strong></span>
                    <span>Project: <strong className="text-rose-400">{m.projectParticipationRate}%</strong></span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <ArchetypeBadge archetype={m.archetype} size="sm" />
                  <ArrowRight className="w-4 h-4 text-slate-500" />
                </div>
              </div>
            ))}

            {membersNeedingAttention.length === 0 && (
              <div className="text-center py-8 text-xs text-slate-400">
                <CheckCircle2 className="w-6 h-6 text-emerald-400 mx-auto mb-2" />
                <span>All domain members are actively engaged. Zero At-Risk signals.</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Domain Rules & Policy Guidelines */}
      <div className="glass-panel rounded-3xl p-6 lg:p-8 border border-slate-700/60 shadow-xl">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-base font-bold text-white font-display">Configured Operating Rules & Policies</h3>
            <p className="text-xs text-slate-400">Domain-specific standards enforced by the analytics engine and PulseGuard.</p>
          </div>
          <span className="text-xs text-blue-400 font-semibold">{domainRulesList.length} Active Rules</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {domainRulesList.map((rule) => (
            <div key={rule.ruleId} className="p-4 rounded-2xl bg-slate-800/40 border border-slate-700/40 flex items-start gap-3">
              <span className="w-6 h-6 rounded-lg bg-blue-600/20 text-blue-400 border border-blue-500/30 flex items-center justify-center font-bold text-xs flex-shrink-0">
                #{rule.ruleNumber}
              </span>
              <div>
                <p className="text-xs font-semibold text-slate-200 leading-relaxed">{rule.rule}</p>
                <div className="flex items-center gap-2 text-[10px] text-slate-400 mt-2">
                  <span className="px-1.5 py-0.5 rounded bg-slate-700 text-slate-300">Threshold: {rule.threshold}%</span>
                  <span className="px-1.5 py-0.5 rounded bg-slate-700 text-slate-300">Weight: {rule.weight}%</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Active Projects in Domain */}
      <div className="glass-panel rounded-3xl p-6 lg:p-8 border border-slate-700/60 shadow-xl">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-base font-bold text-white font-display">Active Domain Projects</h3>
            <p className="text-xs text-slate-400">Collaborative sprints and technical milestone deliverables.</p>
          </div>
          <button
            onClick={() => onNavigateTab('projects')}
            className="text-xs text-blue-400 hover:text-blue-300 font-semibold flex items-center gap-1"
          >
            <span>Projects Hub</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {domainProjects.map(proj => (
            <div key={proj.projectId} className="p-4 rounded-2xl bg-slate-800/40 border border-slate-700/50 space-y-3">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-white">{proj.name}</span>
                    <span className="text-[10px] text-slate-400">({proj.projectId})</span>
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5 line-clamp-1">{proj.description}</p>
                </div>
                <StatusBadge status={proj.status} size="sm" />
              </div>

              <div>
                <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
                  <span>Milestones: <strong className="text-white font-semibold">{proj.milestonesCompleted} of {proj.totalMilestones}</strong></span>
                  <span className="font-bold text-cyan-400">{proj.health}% Health</span>
                </div>
                <div className="w-full bg-slate-700/50 rounded-full h-2 overflow-hidden">
                  <div 
                    className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-400"
                    style={{ width: `${(proj.milestonesCompleted / proj.totalMilestones) * 100}%` }}
                  />
                </div>
              </div>

              <div className="flex items-center justify-between text-xs text-slate-400 pt-2 border-t border-slate-700/30">
                <span>Team: <strong className="text-slate-300">{proj.members.length} members</strong></span>
                <span>Start: {proj.startDate}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
