import React, { useState } from 'react';
import { useData } from '../services/dataStore';
import { Member, Archetype, DomainId } from '../types';
import { 
  Users, 
  Search, 
  Filter, 
  ArrowUpDown, 
  Eye, 
  X, 
  Sparkles, 
  TrendingUp, 
  TrendingDown, 
  ShieldCheck, 
  CalendarCheck, 
  CheckSquare, 
  FolderGit2, 
  HeartHandshake, 
  Clock,
  ArrowRight
} from 'lucide-react';
import { ArchetypeBadge } from '../components/common/ArchetypeBadge';
import { RadarFingerprintChart } from '../components/charts/RadarFingerprintChart';
import { MemberJourneyTimeline } from '../components/journey/MemberJourneyTimeline';
import { generateMemberWhyAnalysis } from '../intelligence/whyEngine';
import { generateEngagementFingerprint } from '../intelligence/analyticsEngine';
import { WhyEngineCard } from '../components/intelligence/WhyEngineCard';
import { evaluatePulseGuard } from '../intelligence/pulseGuard';

interface MembersPageProps {
  selectedMemberId?: string;
  setSelectedMemberId?: (id: string) => void;
  onOpenPulseGuard?: (memberId?: string) => void;
}

export const MembersPage: React.FC<MembersPageProps> = ({
  selectedMemberId,
  setSelectedMemberId,
  onOpenPulseGuard
}) => {
  const { members, attendance, tasks, contributions, projects, currentUser } = useData();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDomain, setSelectedDomain] = useState<string>('all');
  const [selectedArchetype, setSelectedArchetype] = useState<string>('all');
  const [sortField, setSortField] = useState<keyof Member>('engagementScore');
  const [sortAsc, setSortAsc] = useState(false);
  const [activeMemberModal, setActiveMemberModal] = useState<Member | null>(() => {
    if (selectedMemberId) {
      return members.find(m => m.memberId === selectedMemberId) || null;
    }
    return null;
  });
  const [memberDrawerTab, setMemberDrawerTab] = useState<'fingerprint' | 'journey' | 'tasks' | 'attendance' | 'why'>('fingerprint');

  // Filter & Search Logic
  const filteredMembers = members.filter(m => {
    // If domain leader, restrict to their domain
    if (currentUser.role === 'Chief' || currentUser.role === 'Lead' || currentUser.role === 'Co-Lead') {
      if (currentUser.domainId && m.domainId !== currentUser.domainId) return false;
    }

    if (selectedDomain !== 'all' && m.domainId !== selectedDomain) return false;
    if (selectedArchetype !== 'all' && m.archetype !== selectedArchetype) return false;
    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      return (
        m.name.toLowerCase().includes(q) ||
        m.memberId.toLowerCase().includes(q) ||
        m.domain.toLowerCase().includes(q) ||
        m.primaryProject.toLowerCase().includes(q)
      );
    }
    return true;
  });

  // Sorting
  filteredMembers.sort((a, b) => {
    const valA = a[sortField] ?? 0;
    const valB = b[sortField] ?? 0;
    if (typeof valA === 'number' && typeof valB === 'number') {
      return sortAsc ? valA - valB : valB - valA;
    }
    return sortAsc ? String(valA).localeCompare(String(valB)) : String(valB).localeCompare(String(valA));
  });

  const handleSort = (field: keyof Member) => {
    if (sortField === field) {
      setSortAsc(!sortAsc);
    } else {
      setSortField(field);
      setSortAsc(false);
    }
  };

  const openMemberDetail = (m: Member) => {
    setActiveMemberModal(m);
    if (setSelectedMemberId) setSelectedMemberId(m.memberId);
  };

  const archetypesFilterList = [
    'all', 'Core Member', 'Builder', 'Silent Contributor', 'Learner', 'Contributor', 'Emerging', 'At Risk'
  ];

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-blue-400 mb-1">
            <Users className="w-4 h-4 text-blue-400" />
            <span>MEMBER INTELLIGENCE DIRECTORY</span>
          </div>
          <h1 className="text-2xl lg:text-3xl font-extrabold text-white font-display">
            Club Members Directory ({members.length} Members)
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Multi-dimensional engagement tracking across all 6 domains and 120 members.
          </p>
        </div>

        <div className="text-xs text-slate-400 bg-slate-800/80 px-3 py-1.5 rounded-xl border border-slate-700/60">
          Showing <strong className="text-white">{filteredMembers.length}</strong> of {members.length} members
        </div>
      </div>

      {/* Archetype Filter Chips */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        {archetypesFilterList.map(arch => (
          <button
            key={arch}
            onClick={() => setSelectedArchetype(arch)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all whitespace-nowrap capitalize ${
              selectedArchetype === arch
                ? 'bg-blue-600 text-white shadow-glow-cyan'
                : 'bg-slate-800/60 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-700/40'
            }`}
          >
            {arch === 'all' ? 'All Archetypes' : arch}
          </button>
        ))}
      </div>

      {/* Filter and Search Bar */}
      <div className="glass-panel rounded-2xl p-4 border border-slate-700/60 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative w-full md:max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by name, ID (e.g. M005), project, domain..."
            className="w-full pl-10 pr-4 py-2 rounded-xl glass-input text-xs"
          />
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto">
          {/* Domain Filter */}
          <select
            value={selectedDomain}
            onChange={(e) => setSelectedDomain(e.target.value)}
            className="px-3 py-2 rounded-xl glass-input text-xs font-semibold text-slate-200"
          >
            <option value="all" className="bg-slate-900">All Domains</option>
            <option value="tech" className="bg-slate-900">Tech</option>
            <option value="web-dev" className="bg-slate-900">Web Dev</option>
            <option value="design" className="bg-slate-900">Design</option>
            <option value="pr" className="bg-slate-900">PR</option>
            <option value="media" className="bg-slate-900">Media</option>
            <option value="rnd" className="bg-slate-900">Research & Dev</option>
          </select>
        </div>
      </div>

      {/* Members Intelligence Table */}
      <div className="glass-panel rounded-3xl border border-slate-700/60 overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-900/80 uppercase text-[10px] font-bold tracking-wider text-slate-400 border-b border-slate-800">
              <tr>
                <th onClick={() => handleSort('name')} className="py-3.5 px-4 cursor-pointer hover:text-white">
                  <div className="flex items-center gap-1.5">
                    <span>Member</span>
                    <ArrowUpDown className="w-3 h-3" />
                  </div>
                </th>
                <th onClick={() => handleSort('domain')} className="py-3.5 px-4 cursor-pointer hover:text-white">
                  <div className="flex items-center gap-1.5">
                    <span>Domain & Role</span>
                    <ArrowUpDown className="w-3 h-3" />
                  </div>
                </th>
                <th onClick={() => handleSort('attendanceRate')} className="py-3.5 px-4 text-center cursor-pointer hover:text-white">
                  <div className="flex items-center justify-center gap-1">
                    <span>Attendance</span>
                    <ArrowUpDown className="w-3 h-3" />
                  </div>
                </th>
                <th onClick={() => handleSort('taskCompletionRate')} className="py-3.5 px-4 text-center cursor-pointer hover:text-white">
                  <div className="flex items-center justify-center gap-1">
                    <span>Tasks</span>
                    <ArrowUpDown className="w-3 h-3" />
                  </div>
                </th>
                <th onClick={() => handleSort('projectParticipationRate')} className="py-3.5 px-4 text-center cursor-pointer hover:text-white">
                  <div className="flex items-center justify-center gap-1">
                    <span>Projects</span>
                    <ArrowUpDown className="w-3 h-3" />
                  </div>
                </th>
                <th onClick={() => handleSort('workshopParticipationRate')} className="py-3.5 px-4 text-center cursor-pointer hover:text-white">
                  <div className="flex items-center justify-center gap-1">
                    <span>Workshops</span>
                    <ArrowUpDown className="w-3 h-3" />
                  </div>
                </th>
                <th onClick={() => handleSort('contributionCount')} className="py-3.5 px-4 text-center cursor-pointer hover:text-white">
                  <div className="flex items-center justify-center gap-1">
                    <span>Contr</span>
                    <ArrowUpDown className="w-3 h-3" />
                  </div>
                </th>
                <th onClick={() => handleSort('engagementScore')} className="py-3.5 px-4 text-center cursor-pointer hover:text-white">
                  <div className="flex items-center justify-center gap-1">
                    <span>Score</span>
                    <ArrowUpDown className="w-3 h-3" />
                  </div>
                </th>
                <th className="py-3.5 px-4 text-center">Archetype</th>
                <th className="py-3.5 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {filteredMembers.map((m) => (
                <tr 
                  key={m.memberId}
                  onClick={() => openMemberDetail(m)}
                  className="hover:bg-slate-800/50 transition-colors cursor-pointer group"
                >
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-xl bg-slate-800 text-blue-400 font-bold flex items-center justify-center text-xs border border-slate-700/60">
                        {m.name.charAt(0)}
                      </div>
                      <div>
                        <span className="font-bold text-white group-hover:text-blue-400 transition-colors block">{m.name}</span>
                        <span className="text-[10px] text-slate-500 font-mono">{m.memberId}</span>
                      </div>
                    </div>
                  </td>

                  <td className="py-3 px-4">
                    <div className="text-slate-200 font-semibold">{m.domain}</div>
                    <span className="text-[10px] text-slate-400">{m.role}</span>
                  </td>

                  <td className="py-3 px-4 text-center">
                    <span className={`font-semibold ${m.attendanceRate >= 75 ? 'text-emerald-400' : (m.attendanceRate >= 60 ? 'text-amber-400' : 'text-rose-400')}`}>
                      {m.attendanceRate}%
                    </span>
                  </td>

                  <td className="py-3 px-4 text-center">
                    <span className={`font-semibold ${m.taskCompletionRate >= 75 ? 'text-emerald-400' : (m.taskCompletionRate >= 60 ? 'text-amber-400' : 'text-rose-400')}`}>
                      {m.taskCompletionRate}%
                    </span>
                  </td>

                  <td className="py-3 px-4 text-center">
                    <span className={`font-semibold ${m.projectParticipationRate >= 70 ? 'text-emerald-400' : (m.projectParticipationRate >= 50 ? 'text-amber-400' : 'text-rose-400')}`}>
                      {m.projectParticipationRate}%
                    </span>
                  </td>

                  <td className="py-3 px-4 text-center">
                    <span className="font-semibold text-slate-300">
                      {m.workshopParticipationRate}%
                    </span>
                  </td>

                  <td className="py-3 px-4 text-center">
                    <span className="font-bold text-white px-2 py-0.5 rounded-md bg-slate-800/80 border border-slate-700/50">
                      {m.contributionCount}
                    </span>
                  </td>

                  <td className="py-3 px-4 text-center">
                    <span className="text-sm font-extrabold text-blue-400 font-display">
                      {m.engagementScore}
                    </span>
                  </td>

                  <td className="py-3 px-4 text-center">
                    <ArchetypeBadge archetype={m.archetype} size="sm" />
                  </td>

                  <td className="py-3 px-4 text-right">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        openMemberDetail(m);
                      }}
                      className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
                      title="View Member Profile & Fingerprint"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}

              {filteredMembers.length === 0 && (
                <tr>
                  <td colSpan={10} className="py-12 text-center text-slate-400 text-xs">
                    No members found matching the specified filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detailed Member Profile Modal / Drawer */}
      {activeMemberModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
          <div className="glass-panel w-full max-w-4xl rounded-3xl p-6 lg:p-8 border border-slate-700/80 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <button 
              onClick={() => setActiveMemberModal(null)}
              className="absolute top-6 right-6 p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Profile Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-cyan-500 text-white font-black text-2xl flex items-center justify-center shadow-glow-cyan">
                  {activeMemberModal.name.charAt(0)}
                </div>
                <div>
                  <div className="flex items-center gap-2.5">
                    <h2 className="text-xl font-bold text-white font-display">{activeMemberModal.name}</h2>
                    <span className="text-xs px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-mono">
                      {activeMemberModal.memberId}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {activeMemberModal.domain} Domain • <strong className="text-slate-200">{activeMemberModal.role}</strong> • Joined {activeMemberModal.joinDate}
                  </p>
                  <p className="text-xs text-blue-400 mt-1">
                    Primary Project: <strong>{activeMemberModal.primaryProject || 'Unassigned'}</strong>
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:items-end">
                <div className="flex items-center gap-2">
                  <ArchetypeBadge archetype={activeMemberModal.archetype} size="md" />
                </div>
                <div className="text-2xl font-extrabold text-white font-display mt-2">
                  {activeMemberModal.engagementScore} <span className="text-xs font-normal text-slate-400">/ 100 Index</span>
                </div>
              </div>
            </div>

            {/* Modal Tabs */}
            <div className="flex items-center gap-2 border-b border-slate-800 my-6 overflow-x-auto pb-1">
              <button
                onClick={() => setMemberDrawerTab('fingerprint')}
                className={`px-4 py-2 text-xs font-semibold rounded-xl transition-all whitespace-nowrap ${
                  memberDrawerTab === 'fingerprint' 
                    ? 'bg-blue-600 text-white shadow-glow-cyan' 
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                Engagement Fingerprint
              </button>

              <button
                onClick={() => setMemberDrawerTab('journey')}
                className={`px-4 py-2 text-xs font-semibold rounded-xl transition-all whitespace-nowrap ${
                  memberDrawerTab === 'journey' 
                    ? 'bg-blue-600 text-white shadow-glow-cyan' 
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                Member Progression Journey
              </button>

              <button
                onClick={() => setMemberDrawerTab('tasks')}
                className={`px-4 py-2 text-xs font-semibold rounded-xl transition-all whitespace-nowrap ${
                  memberDrawerTab === 'tasks' 
                    ? 'bg-blue-600 text-white shadow-glow-cyan' 
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                Tasks & Submissions
              </button>

              <button
                onClick={() => setMemberDrawerTab('attendance')}
                className={`px-4 py-2 text-xs font-semibold rounded-xl transition-all whitespace-nowrap ${
                  memberDrawerTab === 'attendance' 
                    ? 'bg-blue-600 text-white shadow-glow-cyan' 
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                Attendance Log
              </button>

              <button
                onClick={() => setMemberDrawerTab('why')}
                className={`px-4 py-2 text-xs font-semibold rounded-xl transition-all whitespace-nowrap ${
                  memberDrawerTab === 'why' 
                    ? 'bg-blue-600 text-white shadow-glow-cyan' 
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                Why Engine & Signals
              </button>
            </div>

            {/* Tab Contents */}
            {memberDrawerTab === 'fingerprint' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                  <div className="flex justify-center p-4 bg-slate-900/50 rounded-2xl border border-slate-800">
                    <RadarFingerprintChart 
                      fingerprint={generateEngagementFingerprint(activeMemberModal)} 
                      size={280}
                    />
                  </div>

                  <div className="space-y-3">
                    <h4 className="text-sm font-bold text-white font-display mb-2">5-Pillar Score Decomposition</h4>
                    <div className="space-y-2 text-xs">
                      <div>
                        <div className="flex justify-between mb-1">
                          <span className="text-slate-300">Session Attendance (25%)</span>
                          <strong className="text-white">{activeMemberModal.attendanceRate}%</strong>
                        </div>
                        <div className="w-full bg-slate-800 rounded-full h-2">
                          <div className="bg-blue-500 h-full rounded-full" style={{ width: `${activeMemberModal.attendanceRate}%` }} />
                        </div>
                      </div>

                      <div>
                        <div className="flex justify-between mb-1">
                          <span className="text-slate-300">Task Completion (25%)</span>
                          <strong className="text-white">{activeMemberModal.taskCompletionRate}%</strong>
                        </div>
                        <div className="w-full bg-slate-800 rounded-full h-2">
                          <div className="bg-indigo-500 h-full rounded-full" style={{ width: `${activeMemberModal.taskCompletionRate}%` }} />
                        </div>
                      </div>

                      <div>
                        <div className="flex justify-between mb-1">
                          <span className="text-slate-300">Project Participation (20%)</span>
                          <strong className="text-white">{activeMemberModal.projectParticipationRate}%</strong>
                        </div>
                        <div className="w-full bg-slate-800 rounded-full h-2">
                          <div className="bg-purple-500 h-full rounded-full" style={{ width: `${activeMemberModal.projectParticipationRate}%` }} />
                        </div>
                      </div>

                      <div>
                        <div className="flex justify-between mb-1">
                          <span className="text-slate-300">Workshops & Club Hour (15%)</span>
                          <strong className="text-white">{activeMemberModal.workshopParticipationRate}%</strong>
                        </div>
                        <div className="w-full bg-slate-800 rounded-full h-2">
                          <div className="bg-pink-500 h-full rounded-full" style={{ width: `${activeMemberModal.workshopParticipationRate}%` }} />
                        </div>
                      </div>

                      <div>
                        <div className="flex justify-between mb-1">
                          <span className="text-slate-300">Verified Contributions (15%)</span>
                          <strong className="text-white">{activeMemberModal.contributionCount} logged</strong>
                        </div>
                        <div className="w-full bg-slate-800 rounded-full h-2">
                          <div className="bg-emerald-500 h-full rounded-full" style={{ width: `${Math.min(100, (activeMemberModal.contributionCount / 14) * 100)}%` }} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {memberDrawerTab === 'journey' && (
              <MemberJourneyTimeline member={activeMemberModal} />
            )}

            {memberDrawerTab === 'tasks' && (
              <div className="space-y-3">
                <h4 className="text-sm font-bold text-white font-display mb-3">Assigned Tasks History</h4>
                <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
                  {tasks.filter(t => t.memberId === activeMemberModal.memberId).map(t => (
                    <div key={t.taskId} className="p-3 rounded-xl bg-slate-800/40 border border-slate-700/40 flex items-center justify-between text-xs">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-white">{t.title} (Week {t.week})</span>
                          <span className={`text-[10px] font-semibold px-2 py-0.2 rounded ${t.submitted ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300'}`}>
                            {t.submitted ? 'Submitted' : 'Pending'}
                          </span>
                        </div>
                        <span className="text-[11px] text-slate-400">Due: {t.dueDate}</span>
                      </div>
                      <div className="text-right">
                        <span className="text-sm font-bold text-white font-display">{t.score} / 100</span>
                        <span className="text-[10px] text-slate-500 block">{t.status}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {memberDrawerTab === 'attendance' && (
              <div className="space-y-3">
                <h4 className="text-sm font-bold text-white font-display mb-3">Session Attendance Records</h4>
                <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
                  {attendance.filter(a => a.memberId === activeMemberModal.memberId).map(a => (
                    <div key={a.attendanceId} className="p-3 rounded-xl bg-slate-800/40 border border-slate-700/40 flex items-center justify-between text-xs">
                      <div>
                        <span className="font-bold text-white">{a.sessionType} ({a.sessionId})</span>
                        <span className="text-[11px] text-slate-400 block">{a.date}</span>
                      </div>
                      <span className={`px-2.5 py-1 rounded-md text-xs font-bold ${a.present ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300'}`}>
                        {a.present ? 'Present' : 'Absent'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {memberDrawerTab === 'why' && (
              <div className="space-y-6">
                <WhyEngineCard analysis={generateMemberWhyAnalysis(activeMemberModal)} />
              </div>
            )}

            {/* Footer */}
            <div className="flex items-center justify-between mt-6 pt-4 border-t border-slate-800 text-xs">
              <button
                onClick={() => {
                  if (onOpenPulseGuard) onOpenPulseGuard(activeMemberModal.memberId);
                }}
                className="px-4 py-2 rounded-xl bg-purple-600/30 hover:bg-purple-600/40 border border-purple-500/50 text-purple-300 font-semibold flex items-center gap-1.5 transition-all"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Inspect in PulseGuard™ Pipeline</span>
              </button>

              <button
                onClick={() => setActiveMemberModal(null)}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-medium transition-colors"
              >
                Close Drawer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
