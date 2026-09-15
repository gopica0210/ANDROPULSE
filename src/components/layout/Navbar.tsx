import React, { useState } from 'react';
import { useData } from '../../services/dataStore';
import { 
  Activity, 
  ShieldCheck, 
  User as UserIcon, 
  Search, 
  Bell, 
  Sparkles, 
  ChevronDown, 
  SlidersHorizontal,
  Crown
} from 'lucide-react';
import { RoleSwitcherModal } from '../common/RoleSwitcherModal';

interface NavbarProps {
  onSearchSelect?: (memberId: string) => void;
  onOpenPulseGuard?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onSearchSelect, onOpenPulseGuard }) => {
  const { currentUser, alerts, members, clubHealth } = useData();
  const [isRoleModalOpen, setIsRoleModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const activeAlertCount = alerts.filter(a => a.status === 'New').length;

  const filteredMembers = searchQuery.trim()
    ? members.filter(m => 
        m.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
        m.memberId.toLowerCase().includes(searchQuery.toLowerCase()) ||
        m.domain.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 5)
    : [];

  return (
    <>
      <header className="sticky top-0 z-40 w-full glass-panel border-b border-slate-800/80 px-4 lg:px-8 py-3.5 backdrop-blur-xl">
        <div className="flex items-center justify-between gap-4">
          {/* Logo & USP */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 text-white shadow-glow-cyan">
                <Activity className="w-5 h-5 animate-pulse-subtle" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-lg font-black tracking-tight font-display bg-gradient-to-r from-blue-400 via-indigo-300 to-cyan-400 bg-clip-text text-transparent">
                    CLUBPULSE
                  </span>
                  <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 tracking-wider">
                    Intelligence OS
                  </span>
                </div>
                <p className="hidden md:block text-[11px] text-slate-400 italic">
                  From Club Activity to Actionable Intelligence
                </p>
              </div>
            </div>
          </div>

          {/* Center Search Bar */}
          <div className="relative flex-1 max-w-md hidden sm:block">
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setIsSearchOpen(true)}
                placeholder="Search members (e.g. Arun, Rahul, M005), domains, projects..."
                className="w-full pl-10 pr-4 py-2 rounded-xl glass-input text-xs transition-all"
              />
            </div>

            {/* Live Search Dropdown */}
            {isSearchOpen && filteredMembers.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-2 p-2 rounded-2xl glass-panel bg-slate-900/95 border border-slate-700/80 shadow-2xl z-50">
                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 px-3 py-1">
                  Matching Members
                </div>
                {filteredMembers.map(m => (
                  <div
                    key={m.memberId}
                    onClick={() => {
                      if (onSearchSelect) onSearchSelect(m.memberId);
                      setIsSearchOpen(false);
                      setSearchQuery('');
                    }}
                    className="p-2.5 rounded-xl hover:bg-slate-800 flex items-center justify-between cursor-pointer transition-colors"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-white">{m.name}</span>
                        <span className="text-[10px] px-1.5 py-0.2 rounded bg-slate-700 text-slate-300">{m.memberId}</span>
                      </div>
                      <span className="text-[11px] text-slate-400">{m.domain} • {m.archetype}</span>
                    </div>
                    <span className="text-xs font-bold text-blue-400 font-display">{m.engagementScore}%</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right Header Badges & Role Switcher */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            {/* PulseGuard Badge */}
            <button
              onClick={onOpenPulseGuard}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-purple-500/10 hover:bg-purple-500/20 border border-purple-500/30 text-purple-300 text-xs font-semibold transition-all shadow-glow-purple"
              title="PulseGuard Safety & Early Warning Engine"
            >
              <ShieldCheck className="w-4 h-4 text-purple-400" />
              <span className="hidden md:inline">PulseGuard™ Active</span>
            </button>

            {/* Club Health Indicator */}
            <div className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-500/10 border border-blue-500/20 text-xs">
              <span className="text-slate-400">Club Health:</span>
              <strong className="text-white font-bold font-display">{clubHealth.currentScore}/100</strong>
            </div>

            {/* RBAC Role Switcher Trigger Button */}
            <button
              onClick={() => setIsRoleModalOpen(true)}
              className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-blue-600/90 to-indigo-600/90 hover:from-blue-600 hover:to-indigo-600 text-white text-xs font-semibold shadow-glow-cyan transition-all border border-blue-400/30"
            >
              <Crown className="w-3.5 h-3.5 text-amber-300" />
              <div className="flex flex-col items-start text-left">
                <span className="text-[10px] text-blue-200 uppercase tracking-tight leading-none">Role Switcher</span>
                <span className="font-bold text-xs leading-tight">{currentUser.role}</span>
              </div>
              <ChevronDown className="w-3.5 h-3.5 ml-0.5 text-blue-200" />
            </button>
          </div>
        </div>
      </header>

      {/* Role Switcher Modal */}
      <RoleSwitcherModal 
        isOpen={isRoleModalOpen} 
        onClose={() => setIsRoleModalOpen(false)} 
      />
    </>
  );
};
