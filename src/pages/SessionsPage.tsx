import React, { useState } from 'react';
import { useData } from '../services/dataStore';
import { Session, SessionType, DomainId } from '../types';
import { 
  CalendarCheck, 
  Clock, 
  Users, 
  CheckCircle2, 
  XCircle, 
  Plus, 
  Filter, 
  Sparkles, 
  Check, 
  X,
  Layers,
  ArrowRight
} from 'lucide-react';
import { StatusBadge } from '../components/common/StatusBadge';
import confetti from 'canvas-confetti';

interface SessionsPageProps {
  onSelectDomain?: (domainId: string) => void;
}

export const SessionsPage: React.FC<SessionsPageProps> = ({ onSelectDomain }) => {
  const { 
    sessions, 
    attendance, 
    members, 
    createSession, 
    batchMarkAttendance, 
    currentUser 
  } = useData();

  const [selectedSessionType, setSelectedSessionType] = useState<string>('all');
  const [selectedDomainFilter, setSelectedDomainFilter] = useState<string>('all');
  const [activeSessionForAttendance, setActiveSessionForAttendance] = useState<Session | null>(null);
  const [attendanceDraft, setAttendanceDraft] = useState<Record<string, boolean>>({});
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  // New Session Form State
  const [newTopic, setNewTopic] = useState('');
  const [newDomainId, setNewDomainId] = useState<DomainId>('tech');
  const [newSessionType, setNewSessionType] = useState<SessionType>('Domain Online Meeting');
  const [newDate, setNewDate] = useState('2026-10-15');
  const [newTime, setNewTime] = useState('8:00 PM Online');
  const [newDesc, setNewDesc] = useState('');

  const isLeader = currentUser.role === 'President' || currentUser.role === 'Vice President' || currentUser.role === 'Chief' || currentUser.role === 'Lead' || currentUser.role === 'Co-Lead';

  // Filter Sessions
  const filteredSessions = sessions.filter(s => {
    if (selectedSessionType !== 'all' && s.sessionType !== selectedSessionType) return false;
    if (selectedDomainFilter !== 'all' && s.domainId !== selectedDomainFilter) return false;
    return true;
  });

  const openAttendanceModal = (session: Session) => {
    setActiveSessionForAttendance(session);
    // Populate draft from current attendance records
    const records = attendance.filter(a => a.sessionId === session.sessionId);
    const draft: Record<string, boolean> = {};
    records.forEach(r => {
      draft[r.memberId] = r.present;
    });
    setAttendanceDraft(draft);
  };

  const handleToggleAttendance = (memberId: string) => {
    setAttendanceDraft(prev => ({
      ...prev,
      [memberId]: !prev[memberId]
    }));
  };

  const handleBatchSubmit = () => {
    if (!activeSessionForAttendance) return;
    const records = Object.entries(attendanceDraft).map(([memberId, present]) => ({
      memberId,
      present
    }));
    batchMarkAttendance(activeSessionForAttendance.sessionId, records);
    confetti({ particleCount: 40, spread: 60, origin: { y: 0.8 } });
    setActiveSessionForAttendance(null);
  };

  const handleCreateSession = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTopic.trim()) return;

    createSession({
      topic: newTopic,
      domainId: newSessionType === 'Wednesday Club Hour' ? 'all' : newDomainId,
      domain: newSessionType === 'Wednesday Club Hour' ? 'All Domains' : (newDomainId === 'rnd' ? 'Research & Development' : newDomainId.charAt(0).toUpperCase() + newDomainId.slice(1)),
      sessionType: newSessionType,
      date: newDate,
      time: newTime,
      description: newDesc
    });

    setIsCreateModalOpen(false);
    setNewTopic('');
    setNewDesc('');
  };

  // Eligible members for active session
  const eligibleMembers = activeSessionForAttendance
    ? (activeSessionForAttendance.sessionType === 'Wednesday Club Hour' 
        ? members 
        : members.filter(m => m.domainId === activeSessionForAttendance.domainId))
    : [];

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-blue-400 mb-1">
            <CalendarCheck className="w-4 h-4 text-cyan-400" />
            <span>OPERATIONAL SESSIONS & ATTENDANCE</span>
          </div>
          <h1 className="text-2xl lg:text-3xl font-extrabold text-white font-display">
            Sessions & Attendance Management ({sessions.length} Sessions)
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Mark attendance, track Wednesday Club Hour trends, and schedule new domain workshops.
          </p>
        </div>

        {isLeader && (
          <button
            onClick={() => setIsCreateModalOpen(true)}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-bold shadow-glow-cyan transition-all flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            <span>Schedule New Session</span>
          </button>
        )}
      </div>

      {/* Filter Chips & Bar */}
      <div className="glass-panel rounded-2xl p-4 border border-slate-700/60 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2 overflow-x-auto">
          {['all', 'Domain Online Meeting', 'Wednesday Club Hour', 'Workshop', 'Project Session'].map(type => (
            <button
              key={type}
              onClick={() => setSelectedSessionType(type)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all whitespace-nowrap ${
                selectedSessionType === type
                  ? 'bg-blue-600 text-white shadow-glow-cyan'
                  : 'bg-slate-800/60 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-700/40'
              }`}
            >
              {type === 'all' ? 'All Types' : type}
            </button>
          ))}
        </div>

        <select
          value={selectedDomainFilter}
          onChange={(e) => setSelectedDomainFilter(e.target.value)}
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

      {/* Sessions Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredSessions.map((session) => {
          const isWed = session.sessionType === 'Wednesday Club Hour';

          return (
            <div 
              key={session.sessionId}
              className={`glass-panel rounded-3xl p-5 border transition-all flex flex-col justify-between ${
                isWed 
                  ? 'border-cyan-500/40 bg-gradient-to-br from-slate-900/90 via-cyan-950/20 to-slate-900/90 shadow-glow-cyan' 
                  : 'border-slate-700/60 hover:border-slate-600'
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-800 text-blue-400 font-mono">
                      {session.sessionId}
                    </span>
                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                      isWed ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30' : 'bg-slate-700 text-slate-300'
                    }`}>
                      {session.sessionType}
                    </span>
                  </div>
                  <span className="text-xs font-bold text-white font-display">
                    {session.attendanceRate}% Att
                  </span>
                </div>

                <h3 className="text-sm font-bold text-white font-display mt-2">
                  {session.topic}
                </h3>

                <div className="space-y-1.5 mt-3 text-xs text-slate-400">
                  <div className="flex items-center gap-2">
                    <CalendarCheck className="w-3.5 h-3.5 text-blue-400" />
                    <span>{session.date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-purple-400" />
                    <span>{session.time}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Domain: <strong className="text-slate-200">{session.domain}</strong></span>
                  </div>
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-slate-700/40 flex items-center justify-between">
                <button
                  onClick={() => openAttendanceModal(session)}
                  className="w-full py-2 rounded-xl bg-blue-600/20 hover:bg-blue-600/30 text-blue-300 border border-blue-500/30 text-xs font-semibold flex items-center justify-center gap-1.5 transition-all"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Mark / Review Attendance</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Attendance Marking Modal */}
      {activeSessionForAttendance && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
          <div className="glass-panel w-full max-w-3xl rounded-3xl p-6 lg:p-8 border border-slate-700/80 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <button 
              onClick={() => setActiveSessionForAttendance(null)}
              className="absolute top-6 right-6 p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 rounded-2xl bg-blue-600/20 text-blue-400 border border-blue-500/30">
                <CalendarCheck className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white font-display">
                  Attendance Roster: {activeSessionForAttendance.topic}
                </h3>
                <p className="text-xs text-slate-400">
                  {activeSessionForAttendance.sessionType} • {activeSessionForAttendance.date} • {activeSessionForAttendance.domain}
                </p>
              </div>
            </div>

            {/* Quick Actions (Mark All Present / Mark All Absent) */}
            <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-900/60 border border-slate-800 mb-4 text-xs">
              <div className="text-slate-300">
                Total Roster: <strong className="text-white">{eligibleMembers.length} Members</strong>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    const allPresent: Record<string, boolean> = {};
                    eligibleMembers.forEach(m => allPresent[m.memberId] = true);
                    setAttendanceDraft(allPresent);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 text-xs font-semibold hover:bg-emerald-500/30 transition-colors"
                >
                  Mark All Present
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const allAbsent: Record<string, boolean> = {};
                    eligibleMembers.forEach(m => allAbsent[m.memberId] = false);
                    setAttendanceDraft(allAbsent);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-rose-500/20 text-rose-300 text-xs font-semibold hover:bg-rose-500/30 transition-colors"
                >
                  Mark All Absent
                </button>
              </div>
            </div>

            {/* Member List with Toggle */}
            <div className="space-y-2 max-h-96 overflow-y-auto pr-1">
              {eligibleMembers.map(m => {
                const isPresent = !!attendanceDraft[m.memberId];
                return (
                  <div
                    key={m.memberId}
                    onClick={() => handleToggleAttendance(m.memberId)}
                    className={`p-3 rounded-xl border flex items-center justify-between transition-all cursor-pointer ${
                      isPresent
                        ? 'bg-emerald-950/20 border-emerald-500/40'
                        : 'bg-slate-800/40 border-slate-700/50 hover:bg-slate-800/70'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs ${
                        isPresent ? 'bg-emerald-500 text-white' : 'bg-slate-800 text-slate-400'
                      }`}>
                        {m.name.charAt(0)}
                      </div>
                      <div>
                        <span className="text-xs font-bold text-white block">{m.name}</span>
                        <span className="text-[10px] text-slate-400">{m.domain} • {m.memberId}</span>
                      </div>
                    </div>

                    <button
                      type="button"
                      className={`px-3 py-1 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all ${
                        isPresent
                          ? 'bg-emerald-500 text-white shadow-glow-emerald'
                          : 'bg-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      {isPresent ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                      <span>{isPresent ? 'Present' : 'Absent'}</span>
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Footer Buttons */}
            <div className="flex items-center justify-between mt-6 pt-4 border-t border-slate-800">
              <button
                type="button"
                onClick={() => setActiveSessionForAttendance(null)}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-medium transition-colors"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleBatchSubmit}
                className="px-5 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-bold shadow-glow-cyan transition-all flex items-center gap-2"
              >
                <Check className="w-4 h-4" />
                <span>Save & Recalculate Metrics</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Create Session Modal */}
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
              Schedule New Club Session
            </h3>

            <form onSubmit={handleCreateSession} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Session Topic</label>
                <input
                  type="text"
                  required
                  value={newTopic}
                  onChange={(e) => setNewTopic(e.target.value)}
                  placeholder="e.g. Dynamic Programming Optimization Sprint"
                  className="w-full px-3.5 py-2 rounded-xl glass-input text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Session Type</label>
                  <select
                    value={newSessionType}
                    onChange={(e) => setNewSessionType(e.target.value as SessionType)}
                    className="w-full px-3 py-2 rounded-xl glass-input text-xs"
                  >
                    <option value="Domain Online Meeting" className="bg-slate-900">Domain Online Meeting</option>
                    <option value="Wednesday Club Hour" className="bg-slate-900">Wednesday Club Hour</option>
                    <option value="Workshop" className="bg-slate-900">Workshop</option>
                    <option value="Project Session" className="bg-slate-900">Project Session</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Target Domain</label>
                  <select
                    disabled={newSessionType === 'Wednesday Club Hour'}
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
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Date</label>
                  <input
                    type="date"
                    required
                    value={newDate}
                    onChange={(e) => setNewDate(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl glass-input text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Time & Mode</label>
                  <input
                    type="text"
                    required
                    value={newTime}
                    onChange={(e) => setNewTime(e.target.value)}
                    placeholder="e.g. 8:00 PM Online"
                    className="w-full px-3 py-2 rounded-xl glass-input text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Description</label>
                <textarea
                  rows={3}
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  placeholder="Outline key session learning goals and agenda..."
                  className="w-full px-3.5 py-2 rounded-xl glass-input text-xs"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3">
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
                  Create Session
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
