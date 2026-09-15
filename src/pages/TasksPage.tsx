import React, { useState } from 'react';
import { useData } from '../services/dataStore';
import { Task, TaskStatus, DomainId } from '../types';
import { 
  CheckSquare, 
  Search, 
  Filter, 
  Plus, 
  ExternalLink, 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  X, 
  UploadCloud, 
  Award,
  Code2
} from 'lucide-react';
import { StatusBadge } from '../components/common/StatusBadge';
import confetti from 'canvas-confetti';

export const TasksPage: React.FC = () => {
  const { 
    tasks, 
    members, 
    createTask, 
    submitTask, 
    reviewTask, 
    currentUser 
  } = useData();

  const [selectedWeek, setSelectedWeek] = useState<number>(8);
  const [selectedDomain, setSelectedDomain] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');

  // Modals
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [activeTaskForSubmit, setActiveTaskForSubmit] = useState<Task | null>(null);
  const [activeTaskForReview, setActiveTaskForReview] = useState<Task | null>(null);

  // Forms
  const [submissionUrl, setSubmissionUrl] = useState('');
  const [reviewScore, setReviewScore] = useState<number>(85);
  const [reviewFeedback, setReviewFeedback] = useState('');

  // New Task Form
  const [newTitle, setNewTitle] = useState('');
  const [newDomainId, setNewDomainId] = useState<DomainId>('tech');
  const [newMemberId, setNewMemberId] = useState('M001');
  const [newDueDate, setNewDueDate] = useState('2026-10-18');
  const [newDesc, setNewDesc] = useState('');

  const isLeader = currentUser.role === 'President' || currentUser.role === 'Vice President' || currentUser.role === 'Chief' || currentUser.role === 'Lead' || currentUser.role === 'Co-Lead';

  // Filter Tasks
  const filteredTasks = tasks.filter(t => {
    // If Member role, default to showing their tasks unless looking at overview
    if (currentUser.role === 'Member' && currentUser.memberId) {
      if (t.memberId !== currentUser.memberId) return false;
    } else if (currentUser.role === 'Chief' || currentUser.role === 'Lead' || currentUser.role === 'Co-Lead') {
      if (currentUser.domainId && t.domainId !== currentUser.domainId) return false;
    }

    if (t.week !== selectedWeek) return false;
    if (selectedDomain !== 'all' && t.domainId !== selectedDomain) return false;
    if (selectedStatus !== 'all' && t.status !== selectedStatus) return false;

    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      const member = members.find(m => m.memberId === t.memberId);
      return (
        t.title.toLowerCase().includes(q) ||
        t.taskId.toLowerCase().includes(q) ||
        t.memberId.toLowerCase().includes(q) ||
        (member && member.name.toLowerCase().includes(q))
      );
    }
    return true;
  });

  const handleSubmitSolution = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeTaskForSubmit) return;
    submitTask(activeTaskForSubmit.taskId, submissionUrl);
    confetti({ particleCount: 35, spread: 50, origin: { y: 0.8 } });
    setActiveTaskForSubmit(null);
    setSubmissionUrl('');
  };

  const handleReviewTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeTaskForReview) return;
    reviewTask(activeTaskForReview.taskId, reviewScore, reviewFeedback);
    confetti({ particleCount: 45, spread: 60, origin: { y: 0.8 } });
    setActiveTaskForReview(null);
    setReviewFeedback('');
  };

  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    createTask({
      title: newTitle,
      domainId: newDomainId,
      domain: newDomainId === 'rnd' ? 'Research & Development' : newDomainId.charAt(0).toUpperCase() + newDomainId.slice(1),
      memberId: newMemberId,
      week: selectedWeek,
      dueDate: newDueDate,
      description: newDesc
    });

    setIsCreateModalOpen(false);
    setNewTitle('');
    setNewDesc('');
  };

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-blue-400 mb-1">
            <CheckSquare className="w-4 h-4 text-indigo-400" />
            <span>PRACTICE TASKS & EVALUATION ENGINE</span>
          </div>
          <h1 className="text-2xl lg:text-3xl font-extrabold text-white font-display">
            Weekly Tasks Management ({tasks.length} Total Records)
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Submit solutions, perform code/design grading reviews, and track domain deliverables across 8 weeks.
          </p>
        </div>

        {isLeader && (
          <button
            onClick={() => setIsCreateModalOpen(true)}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-bold shadow-glow-cyan transition-all flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            <span>Create & Assign Task</span>
          </button>
        )}
      </div>

      {/* Week Selector Tabs */}
      <div className="flex items-center gap-2 p-1.5 rounded-2xl glass-panel border border-slate-700/60 overflow-x-auto">
        <span className="text-xs font-bold text-slate-400 px-3 uppercase tracking-wider">Select Week:</span>
        {[1, 2, 3, 4, 5, 6, 7, 8].map(w => (
          <button
            key={w}
            onClick={() => setSelectedWeek(w)}
            className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
              selectedWeek === w
                ? 'bg-blue-600 text-white shadow-glow-cyan'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            Week {w}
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
            placeholder="Search by member, task title, task ID..."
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
            <option value="Completed" className="bg-slate-900">Completed / Reviewed</option>
            <option value="Submitted" className="bg-slate-900">Submitted (Pending Review)</option>
            <option value="Not Started" className="bg-slate-900">Not Started</option>
            <option value="Overdue" className="bg-slate-900">Overdue</option>
          </select>
        </div>
      </div>

      {/* Task List Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredTasks.map((t) => {
          const member = members.find(m => m.memberId === t.memberId);
          const isAssignedToCurrentUser = currentUser.memberId === t.memberId;

          return (
            <div 
              key={t.taskId}
              className="glass-panel rounded-3xl p-5 border border-slate-700/60 hover:border-slate-600 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-800 text-blue-400 font-mono">
                      {t.taskId}
                    </span>
                    <span className="text-[10px] text-slate-400 font-semibold">{t.domain} • W{t.week}</span>
                  </div>
                  <StatusBadge status={t.status} size="sm" />
                </div>

                <h3 className="text-sm font-bold text-white font-display mt-2">
                  {t.title}
                </h3>

                <div className="mt-3 p-3 rounded-xl bg-slate-900/60 border border-slate-800 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Assigned Member:</span>
                    <strong className="text-white font-bold">{member?.name || t.memberId}</strong>
                  </div>
                  <div className="flex items-center justify-between mt-1 text-[11px] text-slate-400">
                    <span>Due Date: {t.dueDate}</span>
                    <span>Score: <strong className={t.score >= 75 ? 'text-emerald-400' : (t.score > 0 ? 'text-amber-400' : 'text-slate-500')}>{t.score} / 100</strong></span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-4 pt-3 border-t border-slate-700/40 flex items-center justify-between gap-2">
                {/* Submit button for Member */}
                {!t.submitted && (isAssignedToCurrentUser || isLeader) && (
                  <button
                    onClick={() => setActiveTaskForSubmit(t)}
                    className="flex-1 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-all shadow-glow-cyan"
                  >
                    <UploadCloud className="w-3.5 h-3.5" />
                    <span>Submit Work</span>
                  </button>
                )}

                {/* Review button for Leaders */}
                {isLeader && t.submitted && (
                  <button
                    onClick={() => {
                      setActiveTaskForReview(t);
                      setReviewScore(t.score || 85);
                      setReviewFeedback(t.feedback || '');
                    }}
                    className="flex-1 py-2 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/30 text-xs font-bold flex items-center justify-center gap-1.5 transition-all"
                  >
                    <Award className="w-3.5 h-3.5" />
                    <span>{t.reviewed ? 'Re-Grade Task' : 'Review & Grade'}</span>
                  </button>
                )}

                {t.submitted && !isLeader && !t.reviewed && (
                  <span className="text-xs text-indigo-400 font-semibold px-3 py-1.5 rounded-xl bg-indigo-500/10 border border-indigo-500/20 w-full text-center">
                    Awaiting Domain Lead Review
                  </span>
                )}
              </div>
            </div>
          );
        })}

        {filteredTasks.length === 0 && (
          <div className="col-span-full text-center py-12 text-xs text-slate-400">
            No tasks found for Week {selectedWeek} matching the filter criteria.
          </div>
        )}
      </div>

      {/* Task Submission Modal */}
      {activeTaskForSubmit && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
          <div className="glass-panel w-full max-w-md rounded-3xl p-6 border border-slate-700/80 shadow-2xl relative">
            <button 
              onClick={() => setActiveTaskForSubmit(null)}
              className="absolute top-6 right-6 p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-lg font-bold text-white font-display mb-1">
              Submit Task Solution
            </h3>
            <p className="text-xs text-slate-400 mb-4">
              Task: <strong className="text-slate-200">{activeTaskForSubmit.title}</strong> ({activeTaskForSubmit.taskId})
            </p>

            <form onSubmit={handleSubmitSolution} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Submission URL (GitHub PR / Figma / Doc link)
                </label>
                <input
                  type="url"
                  required
                  value={submissionUrl}
                  onChange={(e) => setSubmissionUrl(e.target.value)}
                  placeholder="https://github.com/clubpulse/task-submission-pr-42"
                  className="w-full px-3.5 py-2 rounded-xl glass-input text-xs"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setActiveTaskForSubmit(null)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-glow-cyan"
                >
                  Submit Solution
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Task Review Modal */}
      {activeTaskForReview && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
          <div className="glass-panel w-full max-w-md rounded-3xl p-6 border border-slate-700/80 shadow-2xl relative">
            <button 
              onClick={() => setActiveTaskForReview(null)}
              className="absolute top-6 right-6 p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-lg font-bold text-white font-display mb-1">
              Review & Grade Submission
            </h3>
            <p className="text-xs text-slate-400 mb-4">
              Reviewing: <strong className="text-slate-200">{activeTaskForReview.title}</strong>
            </p>

            <form onSubmit={handleReviewTask} className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-300 mb-1">
                  <span>Score (0 - 100)</span>
                  <strong className="text-cyan-400 text-sm font-display">{reviewScore} / 100</strong>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={reviewScore}
                  onChange={(e) => setReviewScore(parseInt(e.target.value))}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Reviewer Feedback</label>
                <textarea
                  rows={3}
                  value={reviewFeedback}
                  onChange={(e) => setReviewFeedback(e.target.value)}
                  placeholder="Provide constructive feedback on algorithmic efficiency, design fidelity, or copy quality..."
                  className="w-full px-3.5 py-2 rounded-xl glass-input text-xs"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setActiveTaskForReview(null)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-glow-emerald"
                >
                  Confirm Grade
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Create Task Modal */}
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
              Assign New Practice Task
            </h3>

            <form onSubmit={handleCreateTask} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Task Title</label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Implement Graph BFS / DFS Traversal"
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
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Assign To Member</label>
                  <select
                    value={newMemberId}
                    onChange={(e) => setNewMemberId(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl glass-input text-xs"
                  >
                    {members.filter(m => m.domainId === newDomainId).map(m => (
                      <option key={m.memberId} value={m.memberId} className="bg-slate-900">
                        {m.name} ({m.memberId})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Due Date</label>
                <input
                  type="date"
                  required
                  value={newDueDate}
                  onChange={(e) => setNewDueDate(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl glass-input text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Description & Requirements</label>
                <textarea
                  rows={3}
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  placeholder="Outline the expected deliverable and test criteria..."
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
                  Assign Task
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
