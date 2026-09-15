import React from 'react';
import { Member, MemberJourneyStep } from '../../types';
import { 
  UserPlus, 
  CalendarCheck, 
  BookOpen, 
  CheckSquare, 
  FolderGit2, 
  GitPullRequest, 
  Award, 
  CheckCircle2,
  Clock
} from 'lucide-react';

interface MemberJourneyTimelineProps {
  member: Member;
}

export const MemberJourneyTimeline: React.FC<MemberJourneyTimelineProps> = ({ member }) => {
  const isJoined = true;
  const isAttended = member.attendanceRate >= 50;
  const isWorkshops = member.workshopParticipationRate >= 50;
  const isTasks = member.taskCompletionRate >= 60;
  const isProject = member.projectParticipationRate >= 40 || member.primaryProjectId !== '';
  const isContributed = member.contributionCount >= 3;
  const isMentored = member.role === 'Chief' || member.role === 'Lead' || member.role === 'Co-Lead' || member.contributionCount >= 8;

  const steps: MemberJourneyStep[] = [
    {
      stage: 'JOINED',
      title: 'Joined Club & Domain',
      description: `Inducted into ${member.domain} Domain on ${member.joinDate}.`,
      completed: isJoined,
      date: member.joinDate
    },
    {
      stage: 'ATTENDED',
      title: 'Active Session Participation',
      description: `Attended regular weekly domain meetings (${member.attendanceRate}% attendance).`,
      completed: isAttended
    },
    {
      stage: 'WORKSHOPS',
      title: 'Skill Workshop Mastery',
      description: `Completed skill tracks & Wednesday Club Hours (${member.workshopParticipationRate}% rate).`,
      completed: isWorkshops
    },
    {
      stage: 'COMPLETED_TASKS',
      title: 'Practical Task Submissions',
      description: `Consistently submitted domain assignments (${member.taskCompletionRate}% task rate).`,
      completed: isTasks
    },
    {
      stage: 'JOINED_PROJECT',
      title: 'Active Project Squad Member',
      description: `Assigned to milestone team for "${member.primaryProject || 'Domain Project'}".`,
      completed: isProject
    },
    {
      stage: 'CONTRIBUTED',
      title: 'High-Impact Verified Contributions',
      description: `Authored ${member.contributionCount} verified contributions across code, PRs, and docs.`,
      completed: isContributed
    },
    {
      stage: 'MENTORED',
      title: 'Peer Mentorship & Leadership',
      description: isMentored 
        ? `Serving as ${member.role} and conducting code/design reviews.` 
        : `Ready for leadership track and peer onboarding mentorship.`,
      completed: isMentored
    },
    {
      stage: 'CURRENT',
      title: `Current Archetype: ${member.archetype}`,
      description: `Overall engagement composite index: ${member.engagementScore}/100.`,
      completed: true,
      current: true
    }
  ];

  const getStageIcon = (stage: string) => {
    switch (stage) {
      case 'JOINED': return UserPlus;
      case 'ATTENDED': return CalendarCheck;
      case 'WORKSHOPS': return BookOpen;
      case 'COMPLETED_TASKS': return CheckSquare;
      case 'JOINED_PROJECT': return FolderGit2;
      case 'CONTRIBUTED': return GitPullRequest;
      case 'MENTORED': return Award;
      case 'CURRENT': default: return CheckCircle2;
    }
  };

  return (
    <div className="glass-panel rounded-3xl p-6 border border-slate-700/60 shadow-xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-base font-bold text-white font-display">Member Progression Journey</h3>
          <p className="text-xs text-slate-400">Step-by-step career milestones from induction to leadership.</p>
        </div>
        <div className="text-xs font-semibold px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400">
          Stage {steps.filter(s => s.completed).length} / {steps.length}
        </div>
      </div>

      <div className="relative pl-6 space-y-6 before:absolute before:left-2.5 before:top-3 before:bottom-3 before:w-0.5 before:bg-slate-700">
        {steps.map((step, idx) => {
          const Icon = getStageIcon(step.stage);
          const isDone = step.completed;

          return (
            <div key={idx} className="relative group">
              {/* Timeline marker node */}
              <div className={`absolute -left-6 top-0.5 w-5 h-5 rounded-full flex items-center justify-center border-2 transition-all ${
                step.current 
                  ? 'bg-cyan-500 border-white shadow-glow-cyan' 
                  : isDone 
                    ? 'bg-blue-600 border-blue-400' 
                    : 'bg-slate-900 border-slate-700'
              }`}>
                {isDone ? (
                  <CheckCircle2 className="w-3 h-3 text-white" />
                ) : (
                  <Clock className="w-2.5 h-2.5 text-slate-500" />
                )}
              </div>

              <div className={`p-4 rounded-2xl border transition-all ${
                step.current 
                  ? 'bg-blue-950/40 border-blue-500/60 shadow-[0_0_20px_rgba(59,130,246,0.15)]' 
                  : isDone 
                    ? 'bg-slate-800/40 border-slate-700/50 hover:bg-slate-800/70' 
                    : 'bg-slate-900/30 border-slate-800 opacity-60'
              }`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Icon className={`w-4 h-4 ${isDone ? 'text-cyan-400' : 'text-slate-500'}`} />
                    <span className="text-sm font-bold text-white font-display">{step.title}</span>
                  </div>
                  {step.date && (
                    <span className="text-[11px] text-slate-400">{step.date}</span>
                  )}
                </div>
                <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
