import React from 'react';
import { useData, DEMO_USERS } from '../../services/dataStore';
import { UserRole, DomainId } from '../../types';
import { 
  ShieldAlert, 
  Crown, 
  Briefcase, 
  User as UserIcon, 
  Check, 
  X, 
  Sparkles 
} from 'lucide-react';

interface RoleSwitcherModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const RoleSwitcherModal: React.FC<RoleSwitcherModalProps> = ({ isOpen, onClose }) => {
  const { currentUser, switchRole, setCurrentUser } = useData();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-fade-in">
      <div className="glass-panel w-full max-w-2xl rounded-3xl p-6 lg:p-8 border border-slate-700/80 shadow-2xl relative">
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-2">
          <div className="p-2.5 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-glow-cyan">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white font-display">Role-Based Access Control (RBAC) Switcher</h2>
            <p className="text-xs text-slate-400">Switch profiles to test leadership authority, domain isolation, and member portals.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-6">
          {DEMO_USERS.map((user) => {
            const isSelected = currentUser.role === user.role && currentUser.domainId === user.domainId && currentUser.memberId === user.memberId;
            
            return (
              <div
                key={user.uid}
                onClick={() => {
                  setCurrentUser(user);
                  onClose();
                }}
                className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                  isSelected 
                    ? 'bg-blue-600/20 border-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.25)]' 
                    : 'bg-slate-800/50 border-slate-700/60 hover:bg-slate-800 hover:border-slate-600'
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <div className={`p-2.5 rounded-xl text-white ${
                    user.role === 'President' || user.role === 'Vice President'
                      ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                      : user.role === 'Chief' || user.role === 'Lead' || user.role === 'Co-Lead'
                        ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                        : 'bg-teal-500/20 text-teal-300 border border-teal-500/30'
                  }`}>
                    {user.role === 'President' || user.role === 'Vice President' ? (
                      <Crown className="w-5 h-5" />
                    ) : user.role === 'Chief' || user.role === 'Lead' || user.role === 'Co-Lead' ? (
                      <Briefcase className="w-5 h-5" />
                    ) : (
                      <UserIcon className="w-5 h-5" />
                    )}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-white">{user.name}</span>
                      {user.memberId && (
                        <span className="text-[10px] px-1.5 py-0.2 rounded bg-slate-700 text-slate-300">{user.memberId}</span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-xs font-medium text-blue-400">{user.role}</span>
                      {user.domainId && (
                        <span className="text-xs text-slate-400 capitalize">• {user.domainId.replace('-', ' ')}</span>
                      )}
                    </div>
                  </div>
                </div>

                {isSelected ? (
                  <div className="p-1 rounded-full bg-blue-500 text-white">
                    <Check className="w-4 h-4" />
                  </div>
                ) : (
                  <span className="text-xs text-slate-500 group-hover:text-slate-300">Select</span>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-6 p-4 rounded-2xl bg-blue-950/40 border border-blue-900/50 flex items-center justify-between text-xs text-slate-300">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span>Currently Active: <strong className="text-white font-semibold">{currentUser.name}</strong> ({currentUser.role}{currentUser.domainId ? ` - ${currentUser.domainId.toUpperCase()}` : ''})</span>
          </div>
          <button 
            onClick={onClose}
            className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-medium transition-colors"
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
};
