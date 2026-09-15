import React, { useState } from 'react';
import { useData } from '../services/dataStore';
import { 
  User, 
  CalendarCheck, 
  CheckSquare, 
  FolderGit2, 
  HeartHandshake, 
  Sparkles, 
  Clock, 
  UploadCloud, 
  Award,
  ArrowRight,
  TrendingUp,
  CheckCircle2
} from 'lucide-react';
import { ArchetypeBadge } from '../components/common/ArchetypeBadge';
import { RadarFingerprintChart } from '../components/charts/RadarFingerprintChart';
import { MemberJourneyTimeline } from '../components/journey/MemberJourneyTimeline';
import { generateEngagementFingerprint } from '../intelligence/analyticsEngine';
import { TechLeetCodeTracker } from '../components/leetcode/TechLeetCodeTracker';
import { StatusBadge } from '../components/common/StatusBadge';
import confetti from 'canvas-confetti';

interface MemberDashboardPageProps {
  onNavigateTab: (tab: any) => void;
}

export const MemberDashboardPage: React.FC<MemberDashboardPageProps> = ({ onNavigateTab }) => {
  const { currentUser, members, tasks, projects, sessions, attendance, submitTask } = useData();

  // Active member profile
  const member = members.find(m => m.memberId === currentUser.memberId) || members[0];
  const memberTasks = tasks.filter(t => t.memberId === member.memberId);
  const memberProjects = projects.filter(p => p.members.includes(member.memberId));
  const memberAttRecords = attendance.filter(a => a.memberId === member.memberId);

  const pendingTasks = memberTasks.filter(t => !t.submitted);
  const completedTasks = memberTasks.filter(t => t.submitted);

  const [activeTaskSubmitId, setActiveTaskSubmitId] = useState<string | null>(null);
  const [submissionUrl, setSubmissionUrl] = useState('');

  const handleSubmit = (taskId: string) => {
    submitTask(taskId, submissionUrl);
    confetti({ particleCount: 35, spread: 50, origin: { y: 0.8 } });
    setActiveTaskSubmitId(null);
    setSubmissionUrl('');
  };

  return (
    <div className="space-y-8 animate-fade-in pb-12">
      {/* Member Hero Banner */}
      <div className="glass-panel rounded-3xl p-6 lg:p-8 border border-slate-700/60 shadow-xl bg-gradient-to-r from-blue-950/40 via-indigo-950/30 to-purple-950/40">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-cyan-500 text-white font-black text-2xl flex items-center justify-center shadow-glow-cyan">
              {member.name.charAt(0)}
            </div>
            <div>
              <div className="flex items-center gap-2.5">
                <h1 className="text-2xl font-extrabold text-white font-display">{member.name}</h1>
                <span className="text-xs px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-mono">
                  {member.memberId}
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-1">
                {member.domain} Domain • <strong className="text-white">{member.role}</strong> • Joined {member.joinDate}
              </p>
              <div className="flex items-center gap-2 mt-2">
                <ArchetypeBadge archetype={member.archetype} size="sm" />
                <span className="text-xs text-slate-400">Primary Project: <strong className="text-slate-200">{member.primaryProject || 'Domain Sprint'}</strong></span>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:items-end">
            <span className="text-xs uppercase font-bold text-slate-400">Personal Engagement Index</span>
            <div className="text-3xl lg:text-4xl font-black text-white font-display mt-0.5">
              {member.engagementScore} <span className="text-sm font-normal text-slate-400">/ 100</span>
            </div>
            <span className="text-xs text-emerald-400 font-semibold mt-1 flex items-center gap-1">
              <TrendingUp className="w-3.5 h-3.5" /> High Asynchronous Impact
            </span>
          </div>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl glass-panel border border-slate-700/60">
          <span className="text-xs text-slate-400">My Attendance</span>
          <div className="text-2xl font-bold text-white font-display mt-1">{member.attendanceRate}%</div>
          <span className="text-[11px] text-slate-500">Domain target: 75%</span>
        </div>

        <div className="p-4 rounded-2xl glass-panel border border-slate-700/60">
          <span className="text-xs text-slate-400">Task Completion</span>
          <div className="text-2xl font-bold text-white font-display mt-1">{member.taskCompletionRate}%</div>
          <span className="text-[11px] text-slate-500">{completedTasks.length} submitted</span>
        </div>

        <div className="p-4 rounded-2xl glass-panel border border-slate-700/60">
          <span className="text-xs text-slate-400">Project Participation</span>
          <div className="text-2xl font-bold text-white font-display mt-1">{member.projectParticipationRate}%</div>
          <span className="text-[11px] text-slate-500">{memberProjects.length} squad projects</span>
        </div>

        <div className="p-4 rounded-2xl glass-panel border border-slate-700/60">
          <span className="text-xs text-slate-400">Verified Contributions</span>
          <div className="text-2xl font-bold text-white font-display mt-1">{member.contributionCount}</div>
          <span className="text-[11px] text-slate-500">Code, Docs & PRs</span>
        </div>
      </div>

      {/* Fingerprint & Pending Tasks Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Radar Fingerprint */}
        <div className="lg:col-span-6 glass-panel rounded-3xl p-6 border border-slate-700/60 shadow-xl flex flex-col items-center justify-center">
          <div className="w-full flex items-center justify-between mb-4">
            <h3 className="text-base font-bold text-white font-display">My Engagement Fingerprint</h3>
            <span className="text-xs text-slate-400">Multi-Pillar Balance</span>
          </div>
          <RadarFingerprintChart 
            fingerprint={generateEngagementFingerprint(member)} 
            size={270}
          />
        </div>

        {/* Pending Deliverables */}
        <div className="lg:col-span-6 glass-panel rounded-3xl p-6 border border-slate-700/60 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-bold text-white font-display">Assigned Weekly Tasks</h3>
              <span className="text-xs text-blue-400 font-semibold">{pendingTasks.length} Pending</span>
            </div>

            <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
              {pendingTasks.map(t => (
                <div key={t.taskId} className="p-3.5 rounded-2xl bg-slate-800/50 border border-slate-700/50 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white">{t.title}</span>
                    <span className="text-[10px] text-rose-400 font-semibold">Due: {t.dueDate}</span>
                  </div>

                  {activeTaskSubmitId === t.taskId ? (
                    <div className="pt-2 space-y-2">
                      <input
                        type="url"
                        value={submissionUrl}
                        onChange={(e) => setSubmissionUrl(e.target.value)}
                        placeholder="https://github.com/my-submission-link"
                        className="w-full px-3 py-1.5 rounded-lg glass-input text-xs"
                      />
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => setActiveTaskSubmitId(null)}
                          className="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-400 text-xs"
                        >
                          Cancel
                        </button>
                        <button
                          onClick={() => handleSubmit(t.taskId)}
                          className="px-3 py-1 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-glow-cyan"
                        >
                          Submit
                        </button>
                      </div>
                    </div>
                  ) : (
                    <button
                      onClick={() => setActiveTaskSubmitId(t.taskId)}
                      className="w-full py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-glow-cyan transition-all flex items-center justify-center gap-1.5"
                    >
                      <UploadCloud className="w-3.5 h-3.5" />
                      <span>Submit Solution Link</span>
                    </button>
                  )}
                </div>
              ))}

              {pendingTasks.length === 0 && (
                <div className="text-center py-8 text-xs text-slate-400">
                  <CheckCircle2 className="w-6 h-6 text-emerald-400 mx-auto mb-2" />
                  <span>All assigned tasks are up to date! Great work.</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Tech Domain LeetCode Progress for Tech Members */}
      {member.domainId === 'tech' && (
        <TechLeetCodeTracker memberId={member.memberId} />
      )}

      {/* Progression Journey */}
      <MemberJourneyTimeline member={member} />
    </div>
  );
};
