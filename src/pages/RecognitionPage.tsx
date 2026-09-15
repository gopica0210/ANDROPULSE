import React from 'react';
import { useData } from '../services/dataStore';
import { 
  Trophy, 
  Crown, 
  Hammer, 
  BookOpen, 
  HeartHandshake, 
  TrendingUp, 
  Award, 
  Sparkles,
  ArrowRight
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { ArchetypeBadge } from '../components/common/ArchetypeBadge';
import { Member } from '../types';

interface RecognitionPageProps {
  onSelectMember?: (memberId: string) => void;
  onNavigateTab?: (tab: any) => void;
}

export const RecognitionPage: React.FC<RecognitionPageProps> = ({
  onSelectMember,
  onNavigateTab
}) => {
  const { members } = useData();

  const handleCelebrate = () => {
    confetti({
      particleCount: 80,
      spread: 80,
      origin: { y: 0.6 }
    });
  };

  // Compute Recognition Categories dynamically based on real data
  const mostConsistent = [...members].sort((a, b) => b.attendanceRate - a.attendanceRate).slice(0, 3);
  const topBuilders = [...members].sort((a, b) => (b.projectParticipationRate + b.taskCompletionRate) - (a.projectParticipationRate + a.taskCompletionRate)).slice(0, 3);
  const learningChampions = [...members].sort((a, b) => b.workshopParticipationRate - a.workshopParticipationRate).slice(0, 3);
  const collaborationChampions = [...members].sort((a, b) => b.contributionCount - a.contributionCount).slice(0, 3);
  const topMentors = members.filter(m => m.contributionCount >= 8 && (m.role === 'Chief' || m.role === 'Lead' || m.role === 'Co-Lead')).slice(0, 3);
  const risingMembers = members.filter(m => m.joinDate >= '2026-04-01').sort((a, b) => b.engagementScore - a.engagementScore).slice(0, 3);

  const categories = [
    {
      title: "Most Consistent",
      desc: "Highest sustained attendance and meeting reliability.",
      icon: Crown,
      color: "text-amber-400 bg-amber-500/10 border-amber-500/30",
      members: mostConsistent,
      metricLabel: "Attendance",
      getMetric: (m: Member) => `${m.attendanceRate}%`
    },
    {
      title: "Top Builder",
      desc: "Strongest project delivery and technical task completion.",
      icon: Hammer,
      color: "text-blue-400 bg-blue-500/10 border-blue-500/30",
      members: topBuilders,
      metricLabel: "Combined Execution",
      getMetric: (m: Member) => `${Math.round((m.projectParticipationRate + m.taskCompletionRate) / 2)}%`
    },
    {
      title: "Learning Champion",
      desc: "Exceptional workshop & Wednesday Club Hour participation.",
      icon: BookOpen,
      color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/30",
      members: learningChampions,
      metricLabel: "Workshop Rate",
      getMetric: (m: Member) => `${m.workshopParticipationRate}%`
    },
    {
      title: "Collaboration Champion",
      desc: "Highest verified peer reviews, pull requests, and docs.",
      icon: HeartHandshake,
      color: "text-purple-400 bg-purple-500/10 border-purple-500/30",
      members: collaborationChampions,
      metricLabel: "Contributions",
      getMetric: (m: Member) => `${m.contributionCount} logged`
    },
    {
      title: "Top Mentor",
      desc: "Guiding peer onboarding and active sprint code reviews.",
      icon: Award,
      color: "text-pink-400 bg-pink-500/10 border-pink-500/30",
      members: topMentors,
      metricLabel: "Mentor Score",
      getMetric: (m: Member) => `${m.engagementScore}%`
    },
    {
      title: "Rising Member",
      desc: "Fastest growing contributor inducted in recent cohorts.",
      icon: TrendingUp,
      color: "text-cyan-400 bg-cyan-500/10 border-cyan-500/30",
      members: risingMembers,
      metricLabel: "Cohort Score",
      getMetric: (m: Member) => `${m.engagementScore}%`
    }
  ];

  return (
    <div className="space-y-8 animate-fade-in pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-amber-400 mb-1">
            <Trophy className="w-4 h-4 text-amber-400" />
            <span>CLUB RECOGNITION & HONORS</span>
          </div>
          <h1 className="text-2xl lg:text-3xl font-extrabold text-white font-display">
            Contribution Honors & Recognition Hub
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Recognizing multi-faceted excellence across code, peer mentorship, learning consistency, and async output.
          </p>
        </div>

        <button
          onClick={handleCelebrate}
          className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-white text-xs font-bold shadow-glow-amber transition-all flex items-center gap-2"
        >
          <Sparkles className="w-4 h-4" />
          <span>Celebrate Top Builders</span>
        </button>
      </div>

      {/* Recognition Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((cat, idx) => {
          const Icon = cat.icon;
          return (
            <div 
              key={idx}
              className="glass-panel rounded-3xl p-6 border border-slate-700/60 shadow-xl flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <div className={`p-2.5 rounded-2xl border ${cat.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white font-display">{cat.title}</h3>
                    <p className="text-xs text-slate-400">{cat.desc}</p>
                  </div>
                </div>

                {/* Top 3 Podiums */}
                <div className="space-y-2.5 my-4">
                  {cat.members.map((m, mIdx) => (
                    <div
                      key={m.memberId}
                      onClick={() => {
                        if (onSelectMember) onSelectMember(m.memberId);
                        if (onNavigateTab) onNavigateTab('members');
                      }}
                      className="p-3 rounded-2xl bg-slate-800/40 border border-slate-700/40 hover:bg-slate-800 hover:border-slate-600 transition-all cursor-pointer flex items-center justify-between"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                          mIdx === 0 ? 'bg-amber-500 text-slate-950 shadow-glow-amber' : (mIdx === 1 ? 'bg-slate-400 text-slate-950' : 'bg-amber-700 text-white')
                        }`}>
                          {mIdx + 1}
                        </span>
                        <div>
                          <span className="text-xs font-bold text-white block">{m.name}</span>
                          <span className="text-[10px] text-slate-400">{m.domain} • {m.role}</span>
                        </div>
                      </div>

                      <div className="text-right">
                        <span className="text-xs font-bold text-cyan-300 block font-display">
                          {cat.getMetric(m)}
                        </span>
                        <span className="text-[10px] text-slate-500">{cat.metricLabel}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-2 text-right">
                <span className="text-[11px] text-slate-500">Calculated from live Firestore activity</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
