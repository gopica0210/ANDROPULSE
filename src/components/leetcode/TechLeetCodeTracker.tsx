import React, { useState } from 'react';
import { useData } from '../../services/dataStore';
import { Code2, CheckCircle2, Circle, ExternalLink, Award, Check } from 'lucide-react';

interface TechLeetCodeTrackerProps {
  memberId?: string;
  isEditable?: boolean;
}

export const TechLeetCodeTracker: React.FC<TechLeetCodeTrackerProps> = ({
  memberId,
  isEditable = true
}) => {
  const { leetcodeRecords, updateLeetCodeProgress, members, currentUser } = useData();
  const [selectedWeek, setSelectedWeek] = useState<number>(8);

  const targetMemberId = memberId || currentUser.memberId || 'M001';
  const member = members.find(m => m.memberId === targetMemberId);

  const weekRecords = leetcodeRecords.filter(
    r => r.memberId === targetMemberId && r.week === selectedWeek
  );

  const completedCount = weekRecords.filter(r => r.accepted).length;
  const targetCount = 5;
  const progressPercent = Math.round((completedCount / targetCount) * 100);

  const getDifficultyBadge = (diff: string) => {
    switch (diff) {
      case 'Hard':
        return 'bg-rose-500/20 text-rose-300 border-rose-500/40';
      case 'Medium':
        return 'bg-amber-500/20 text-amber-300 border-amber-500/40';
      case 'Easy':
      default:
        return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40';
    }
  };

  return (
    <div className="glass-panel rounded-3xl p-6 border border-slate-700/60 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-gradient-to-br from-amber-500/20 to-orange-500/20 text-amber-400 border border-amber-500/30">
            <Code2 className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base font-bold text-white font-display">Tech Domain LeetCode Tracker</h3>
              <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/20">
                Weekly Target: 5/5
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Member: <strong className="text-slate-200">{member?.name || targetMemberId}</strong> • DSA Problem Review Engine
            </p>
          </div>
        </div>

        {/* Week Selector Tabs */}
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-900/60 border border-slate-700/60 overflow-x-auto">
          {[1, 2, 3, 4, 5, 6, 7, 8].map(w => (
            <button
              key={w}
              onClick={() => setSelectedWeek(w)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                selectedWeek === w
                  ? 'bg-blue-600 text-white shadow-glow-cyan'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              W{w}
            </button>
          ))}
        </div>
      </div>

      {/* Weekly Progress Banner */}
      <div className="p-4 rounded-2xl bg-gradient-to-r from-slate-800/80 to-slate-900/80 border border-slate-700/60 flex items-center justify-between mb-4">
        <div>
          <span className="text-xs text-slate-400">Week {selectedWeek} Completion Status</span>
          <div className="text-xl font-bold text-white font-display mt-0.5 flex items-center gap-2">
            <span>{completedCount} of 5 Solved</span>
            {completedCount >= 5 && (
              <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
                <Award className="w-3.5 h-3.5" /> Target Achieved
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-24 bg-slate-700/60 rounded-full h-2.5 overflow-hidden">
            <div 
              className="h-full rounded-full bg-gradient-to-r from-amber-500 to-emerald-400 transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <span className="text-xs font-bold text-slate-300">{progressPercent}%</span>
        </div>
      </div>

      {/* Problem List */}
      <div className="space-y-2.5">
        {weekRecords.map((rec, idx) => (
          <div
            key={rec.id}
            className="p-3.5 rounded-2xl bg-slate-800/40 border border-slate-700/40 hover:border-slate-600 flex items-center justify-between transition-all"
          >
            <div className="flex items-center gap-3">
              <button
                disabled={!isEditable}
                onClick={() => updateLeetCodeProgress(rec.id, !rec.accepted)}
                className={`p-1.5 rounded-lg transition-colors ${
                  rec.accepted 
                    ? 'text-emerald-400 bg-emerald-500/10 hover:bg-emerald-500/20' 
                    : 'text-slate-500 bg-slate-800 hover:text-slate-300'
                }`}
              >
                {rec.accepted ? <CheckCircle2 className="w-5 h-5" /> : <Circle className="w-5 h-5" />}
              </button>

              <div>
                <div className="flex items-center gap-2">
                  <span className={`text-sm font-semibold ${rec.accepted ? 'text-white' : 'text-slate-400'}`}>
                    Problem {idx + 1}: {rec.problemName}
                  </span>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md border ${getDifficultyBadge(rec.difficulty)}`}>
                    {rec.difficulty}
                  </span>
                </div>
                <div className="flex items-center gap-3 text-[11px] text-slate-500 mt-0.5">
                  <span>Status: <strong className={rec.accepted ? 'text-emerald-400' : 'text-amber-400'}>{rec.status}</strong></span>
                  <span>•</span>
                  <span>Submitted: {rec.submittedAt}</span>
                </div>
              </div>
            </div>

            <a
              href={rec.problemUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-blue-400 transition-colors"
              title="Open problem in LeetCode"
            >
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        ))}

        {weekRecords.length === 0 && (
          <div className="text-center py-6 text-xs text-slate-400">
            No LeetCode records found for Week {selectedWeek}.
          </div>
        )}
      </div>
    </div>
  );
};
