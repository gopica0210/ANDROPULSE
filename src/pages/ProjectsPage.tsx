import React, { useState } from 'react';
import { useData } from '../services/dataStore';
import { Project, DomainId } from '../types';
import { 
  FolderGit2, 
  Search, 
  Plus, 
  Users, 
  Calendar, 
  Activity, 
  CheckCircle2, 
  X, 
  Layers,
  ArrowRight
} from 'lucide-react';
import { StatusBadge } from '../components/common/StatusBadge';
import confetti from 'canvas-confetti';

interface ProjectsPageProps {
  onSelectMember?: (memberId: string) => void;
  onSelectDomain?: (domainId: string) => void;
}

export const ProjectsPage: React.FC<ProjectsPageProps> = ({ onSelectMember, onSelectDomain }) => {
  const { 
    projects, 
    members, 
    createProject, 
    updateProjectMilestones, 
    currentUser 
  } = useData();

  const [selectedDomain, setSelectedDomain] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [activeProjectForMilestone, setActiveProjectForMilestone] = useState<Project | null>(null);
  const [milestoneScore, setMilestoneScore] = useState<number>(3);
  const [healthScore, setHealthScore] = useState<number>(85);

  // New Project Form
  const [newName, setNewName] = useState('');
  const [newDomainId, setNewDomainId] = useState<DomainId>('tech');
  const [newStatus, setNewStatus] = useState<'Planning' | 'Active' | 'Completed'>('Active');
  const [newStartDate, setNewStartDate] = useState('2026-09-01');
  const [newDesc, setNewDesc] = useState('');

  const isLeader = currentUser.role === 'President' || currentUser.role === 'Vice President' || currentUser.role === 'Chief' || currentUser.role === 'Lead' || currentUser.role === 'Co-Lead';

  const filteredProjects = projects.filter(p => {
    if (selectedDomain !== 'all' && p.domainId !== selectedDomain) return false;
    if (selectedStatus !== 'all' && p.status !== selectedStatus) return false;
    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      return (
        p.name.toLowerCase().includes(q) ||
        p.projectId.toLowerCase().includes(q) ||
        p.domain.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const handleCreateProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;

    createProject({
      name: newName,
      domainId: newDomainId,
      domain: newDomainId === 'rnd' ? 'Research & Development' : newDomainId.charAt(0).toUpperCase() + newDomainId.slice(1),
      status: newStatus,
      startDate: newStartDate,
      description: newDesc
    });

    setIsCreateModalOpen(false);
    setNewName('');
    setNewDesc('');
    confetti({ particleCount: 40, spread: 60, origin: { y: 0.8 } });
  };

  const handleUpdateMilestone = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeProjectForMilestone) return;
    updateProjectMilestones(activeProjectForMilestone.projectId, milestoneScore, healthScore);
    confetti({ particleCount: 30, spread: 50, origin: { y: 0.8 } });
    setActiveProjectForMilestone(null);
  };

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-blue-400 mb-1">
            <FolderGit2 className="w-4 h-4 text-cyan-400" />
            <span>COLLABORATIVE PROJECT SQUADS</span>
          </div>
          <h1 className="text-2xl lg:text-3xl font-extrabold text-white font-display">
            Club Projects & Milestones ({projects.length} Projects)
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Deep engagement tracking through real squad deliverables, milestone checkpoints, and project health scores.
          </p>
        </div>

        {isLeader && (
          <button
            onClick={() => setIsCreateModalOpen(true)}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-bold shadow-glow-cyan transition-all flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            <span>Launch New Project</span>
          </button>
        )}
      </div>

      {/* Filter and Search Bar */}
      <div className="glass-panel rounded-2xl p-4 border border-slate-700/60 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative w-full md:max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search projects by name or domain..."
            className="w-full pl-10 pr-4 py-2 rounded-xl glass-input text-xs"
          />
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto">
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

          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="px-3 py-2 rounded-xl glass-input text-xs font-semibold text-slate-200"
          >
            <option value="all" className="bg-slate-900">All Statuses</option>
            <option value="Active" className="bg-slate-900">Active</option>
            <option value="Completed" className="bg-slate-900">Completed</option>
            <option value="Planning" className="bg-slate-900">Planning</option>
          </select>
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredProjects.map((p) => {
          const squadMembers = members.filter(m => p.members.includes(m.memberId));
          const progressPercent = Math.round((p.milestonesCompleted / p.totalMilestones) * 100);

          return (
            <div 
              key={p.projectId}
              className="glass-panel rounded-3xl p-6 border border-slate-700/60 hover:border-slate-600 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-800 text-blue-400 font-mono">
                      {p.projectId}
                    </span>
                    <span className="text-xs text-slate-400 ml-2 font-semibold">{p.domain}</span>
                  </div>
                  <StatusBadge status={p.status} size="sm" />
                </div>

                <h3 className="text-base font-bold text-white font-display">
                  {p.name}
                </h3>
                <p className="text-xs text-slate-300 mt-1.5 line-clamp-2 leading-relaxed">
                  {p.description}
                </p>

                {/* Milestone Progress Bar */}
                <div className="mt-4 p-3.5 rounded-2xl bg-slate-900/60 border border-slate-800">
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="text-slate-400 font-medium">
                      Milestones: <strong className="text-white">{p.milestonesCompleted}/{p.totalMilestones} Completed</strong>
                    </span>
                    <span className="font-bold text-cyan-400 font-display">{p.health}% Health</span>
                  </div>
                  <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                    <div 
                      className="h-full rounded-full bg-gradient-to-r from-blue-500 via-indigo-500 to-cyan-400 transition-all duration-500"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                </div>

                {/* Squad Members Avatar Cluster */}
                <div className="mt-4">
                  <span className="text-[11px] font-semibold text-slate-400 block mb-2">
                    Project Squad ({squadMembers.length} Members):
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {squadMembers.slice(0, 6).map(m => (
                      <span
                        key={m.memberId}
                        onClick={() => onSelectMember && onSelectMember(m.memberId)}
                        className="px-2 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-[10px] text-slate-300 font-medium border border-slate-700/50 cursor-pointer transition-colors"
                        title={`${m.name} (${m.role})`}
                      >
                        {m.name.split(' ')[0]}
                      </span>
                    ))}
                    {squadMembers.length > 6 && (
                      <span className="px-2 py-1 rounded-lg bg-slate-800 text-[10px] text-slate-500">
                        +{squadMembers.length - 6} more
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-5 pt-3 border-t border-slate-700/40 flex items-center justify-between text-xs text-slate-400">
                <span>Start: {p.startDate}</span>
                {isLeader && (
                  <button
                    onClick={() => {
                      setActiveProjectForMilestone(p);
                      setMilestoneScore(p.milestonesCompleted);
                      setHealthScore(p.health);
                    }}
                    className="px-3 py-1.5 rounded-xl bg-blue-600/20 hover:bg-blue-600/30 text-blue-300 border border-blue-500/30 font-semibold transition-all"
                  >
                    Update Progress
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Update Milestones Modal */}
      {activeProjectForMilestone && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
          <div className="glass-panel w-full max-w-md rounded-3xl p-6 border border-slate-700/80 shadow-2xl relative">
            <button 
              onClick={() => setActiveProjectForMilestone(null)}
              className="absolute top-6 right-6 p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-lg font-bold text-white font-display mb-1">
              Update Project Milestones & Health
            </h3>
            <p className="text-xs text-slate-400 mb-4">
              Project: <strong className="text-slate-200">{activeProjectForMilestone.name}</strong>
            </p>

            <form onSubmit={handleUpdateMilestone} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Completed Milestones ({milestoneScore} of {activeProjectForMilestone.totalMilestones})
                </label>
                <input
                  type="number"
                  min="0"
                  max={activeProjectForMilestone.totalMilestones}
                  value={milestoneScore}
                  onChange={(e) => setMilestoneScore(parseInt(e.target.value))}
                  className="w-full px-3.5 py-2 rounded-xl glass-input text-xs"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-300 mb-1">
                  <span>Project Health Score</span>
                  <strong className="text-cyan-400">{healthScore}%</strong>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={healthScore}
                  onChange={(e) => setHealthScore(parseInt(e.target.value))}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setActiveProjectForMilestone(null)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-glow-cyan"
                >
                  Save Updates
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Launch New Project Modal */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
          <div className="glass-panel w-full max-w-lg rounded-3xl p-6 border border-slate-700/80 shadow-2xl relative">
            <button 
              onClick={() => setIsCreateModalOpen(false)}
              className="absolute top-6 right-6 p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-lg font-bold text-white font-display mb-4">
              Launch New Club Project
            </h3>

            <form onSubmit={handleCreateProject} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Project Name</label>
                <input
                  type="text"
                  required
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="e.g. Next-Gen Club Community Mobile App"
                  className="w-full px-3.5 py-2 rounded-xl glass-input text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Domain</label>
                  <select
                    value={newDomainId}
                    onChange={(e) => setNewDomainId(e.target.value as DomainId)}
                    className="w-full px-3 py-2 rounded-xl glass-input text-xs"
                  >
                    <option value="tech" className="bg-slate-900">Tech</option>
                    <option value="web-dev" className="bg-slate-900">Web Dev</option>
                    <option value="design" className="bg-slate-900">Design</option>
                    <option value="pr" className="bg-slate-900">PR</option>
                    <option value="media" className="bg-slate-900">Media</option>
                    <option value="rnd" className="bg-slate-900">Research & Dev</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Status</label>
                  <select
                    value={newStatus}
                    onChange={(e) => setNewStatus(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl glass-input text-xs"
                  >
                    <option value="Active" className="bg-slate-900">Active</option>
                    <option value="Planning" className="bg-slate-900">Planning</option>
                    <option value="Completed" className="bg-slate-900">Completed</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Start Date</label>
                <input
                  type="date"
                  required
                  value={newStartDate}
                  onChange={(e) => setNewStartDate(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl glass-input text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Description & Scope</label>
                <textarea
                  rows={3}
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  placeholder="Define technical milestones, core deliverables and repository links..."
                  className="w-full px-3.5 py-2 rounded-xl glass-input text-xs"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsCreateModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-glow-cyan"
                >
                  Launch Project
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
