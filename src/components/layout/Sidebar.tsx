import React from 'react';
import { useData } from '../../services/dataStore';
import { 
  LayoutDashboard, 
  HeartPulse, 
  Grid, 
  Users, 
  CalendarCheck, 
  CheckSquare, 
  FolderGit2, 
  HeartHandshake, 
  BookOpen, 
  BellRing, 
  ShieldCheck, 
  TrendingUp, 
  Zap, 
  Trophy, 
  MessageSquareCode, 
  Settings, 
  Code2,
  Sparkles
} from 'lucide-react';

export type TabType = 
  | 'overview'
  | 'club-health'
  | 'domains'
  | 'members'
  | 'sessions'
  | 'tasks'
  | 'projects'
  | 'contributions'
  | 'resources'
  | 'alerts'
  | 'pulseguard'
  | 'predictions'
  | 'action-center'
  | 'recognition'
  | 'ask-clubpulse'
  | 'settings'
  | 'member-dashboard'
  | 'leetcode';

interface SidebarProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  selectedDomainId?: string;
  setSelectedDomainId?: (id: string) => void;
  selectedMemberId?: string;
  setSelectedMemberId?: (id: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
  selectedDomainId,
  setSelectedDomainId
}) => {
  const { currentUser, alerts, domains } = useData();

  const isLeadership = currentUser.role === 'President' || currentUser.role === 'Vice President';
  const isDomainLeader = currentUser.role === 'Chief' || currentUser.role === 'Lead' || currentUser.role === 'Co-Lead';
  const isMember = currentUser.role === 'Member';

  const newAlertCount = alerts.filter(a => a.status === 'New').length;

  // Navigation Items for Leadership
  type NavItem = { id: TabType; label: string; icon: React.ElementType; badge?: number; special?: boolean };
  const leadershipNav: NavItem[] = [
    { id: 'overview' as TabType, label: 'Overview', icon: LayoutDashboard },
    { id: 'club-health' as TabType, label: 'Club Health Score', icon: HeartPulse },
    { id: 'domains' as TabType, label: 'Domain Intelligence', icon: Grid },
    { id: 'members' as TabType, label: 'Member Directory', icon: Users },
    { id: 'sessions' as TabType, label: 'Sessions & Attendance', icon: CalendarCheck },
    { id: 'tasks' as TabType, label: 'Task Management', icon: CheckSquare },
    { id: 'projects' as TabType, label: 'Projects & Milestones', icon: FolderGit2 },
    { id: 'contributions' as TabType, label: 'Contributions', icon: HeartHandshake },
    { id: 'resources' as TabType, label: 'Resources Hub', icon: BookOpen },
    { id: 'alerts' as TabType, label: 'Pulse Alerts', icon: BellRing, badge: newAlertCount },
    { id: 'pulseguard' as TabType, label: 'PulseGuard™ Pipeline', icon: ShieldCheck },
    { id: 'predictions' as TabType, label: 'Predictive Trajectory', icon: TrendingUp },
    { id: 'action-center' as TabType, label: 'Action Center', icon: Zap },
    { id: 'recognition' as TabType, label: 'Recognition & Badges', icon: Trophy },
    { id: 'ask-clubpulse' as TabType, label: 'Ask ClubPulse (NLP)', icon: MessageSquareCode, special: true },
    { id: 'settings' as TabType, label: 'Settings & Data Health', icon: Settings },
  ];

  // Navigation Items for Domain Leaders
  const domainLeaderNav: NavItem[] = [
    { id: 'domains' as TabType, label: 'Domain Dashboard', icon: LayoutDashboard },
    { id: 'members' as TabType, label: 'Domain Members', icon: Users },
    { id: 'sessions' as TabType, label: 'Sessions & Attendance', icon: CalendarCheck },
    { id: 'tasks' as TabType, label: 'Task Reviews', icon: CheckSquare },
    ...(currentUser.domainId === 'tech' ? [{ id: 'leetcode' as TabType, label: 'Tech LeetCode (5/5)', icon: Code2 }] : []),
    { id: 'projects' as TabType, label: 'Domain Projects', icon: FolderGit2 },
    { id: 'contributions' as TabType, label: 'Contributions', icon: HeartHandshake },
    { id: 'resources' as TabType, label: 'Domain Resources', icon: BookOpen },
    { id: 'alerts' as TabType, label: 'Domain Alerts', icon: BellRing },
    { id: 'action-center' as TabType, label: 'Domain Actions', icon: Zap },
    { id: 'ask-clubpulse' as TabType, label: 'Ask ClubPulse', icon: MessageSquareCode, special: true }
  ];

  // Navigation Items for Members
  const memberNav: NavItem[] = [
    { id: 'member-dashboard' as TabType, label: 'My Personal Dashboard', icon: LayoutDashboard },
    { id: 'tasks' as TabType, label: 'My Tasks & Submissions', icon: CheckSquare },
    ...(currentUser.domainId === 'tech' ? [{ id: 'leetcode' as TabType, label: 'My LeetCode Progress', icon: Code2 }] : []),
    { id: 'projects' as TabType, label: 'My Projects', icon: FolderGit2 },
    { id: 'contributions' as TabType, label: 'My Contributions', icon: HeartHandshake },
    { id: 'sessions' as TabType, label: 'My Attendance', icon: CalendarCheck },
    { id: 'resources' as TabType, label: 'Learning Resources', icon: BookOpen },
    { id: 'recognition' as TabType, label: 'Club Recognition', icon: Trophy }
  ];

  const currentNav = isLeadership ? leadershipNav : (isDomainLeader ? domainLeaderNav : memberNav);

  return (
    <aside className="w-64 glass-panel border-r border-slate-800/80 flex flex-col justify-between p-4 min-h-[calc(100vh-61px)]">
      <div className="space-y-6">
        {/* User Context Card */}
        <div className="p-3.5 rounded-2xl bg-gradient-to-br from-slate-800/80 to-slate-900/90 border border-slate-700/60 shadow-lg">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center font-bold text-white shadow-glow-cyan">
              {currentUser.name.charAt(0)}
            </div>
            <div className="flex-1 min-w-0">
              <span className="text-xs font-bold text-white block truncate">{currentUser.name}</span>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-300">
                  {currentUser.role}
                </span>
                {currentUser.domainId && (
                  <span className="text-[10px] text-slate-400 capitalize">
                    {currentUser.domainId}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="space-y-1">
          <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 px-3 mb-2">
            {isLeadership ? 'Leadership Intelligence' : (isDomainLeader ? `${currentUser.domainId?.toUpperCase()} Workspace` : 'Member Portal')}
          </div>

          {currentNav.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  if (item.id === 'domains' && isDomainLeader && currentUser.domainId && setSelectedDomainId) {
                    setSelectedDomainId(currentUser.domainId);
                  }
                }}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-glow-cyan'
                    : item.special
                      ? 'text-cyan-300 bg-cyan-950/30 border border-cyan-800/40 hover:bg-cyan-900/40'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-white' : (item.special ? 'text-cyan-400' : 'text-slate-400')}`} />
                  <span>{item.label}</span>
                </div>

                {item.badge !== undefined && item.badge > 0 && (
                  <span className="px-1.5 py-0.5 rounded-full bg-rose-500 text-white text-[10px] font-bold animate-pulse">
                    {item.badge}
                  </span>
                )}
                {item.special && !isActive && (
                  <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Footer System Status */}
      <div className="pt-4 border-t border-slate-800/80">
        <div className="p-3 rounded-2xl bg-slate-900/70 border border-slate-800 text-[11px] text-slate-400 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span className="text-slate-300 font-medium">Firestore Engine Live</span>
          </div>
          <span className="text-[10px] text-slate-500 font-mono">v2.4</span>
        </div>
      </div>
    </aside>
  );
};
