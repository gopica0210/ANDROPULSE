import React, { useState } from 'react';
import { useData } from '../services/dataStore';
import { Contribution, DomainId } from '../types';
import { 
  HeartHandshake, 
  Search, 
  Plus, 
  CheckCircle2, 
  Clock, 
  Award, 
  Filter, 
  Sparkles, 
  X, 
  Check, 
  ShieldCheck 
} from 'lucide-react';
import { StatusBadge } from '../components/common/StatusBadge';
import confetti from 'canvas-confetti';

interface ContributionsPageProps {
  onSelectMember?: (memberId: string) => void;
}

export const ContributionsPage: React.FC<ContributionsPageProps> = ({ onSelectMember }) => {
  const { 
    contributions, 
    members, 
    createContribution, 
    verifyContribution, 
    currentUser 
  } = useData();

  const [selectedDomain, setSelectedDomain] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [isLogModalOpen, setIsLogModalOpen] = useState(false);

  // Form State
  const [newMemberId, setNewMemberId] = useState(currentUser.memberId || 'M001');
  const [newDomainId, setNewDomainId] = useState<DomainId>('tech');
  const [newType, setNewType] = useState('Code');
  const [newImpactScore, setNewImpactScore] = useState<number>(8);
  const [newDesc, setNewDesc] = useState('');

  const isLeader = currentUser.role === 'President' || currentUser.role === 'Vice President' || currentUser.role === 'Chief' || currentUser.role === 'Lead' || currentUser.role === 'Co-Lead';

  const filteredContributions = contributions.filter(c => {
    if (selectedDomain !== 'all' && c.domainId !== selectedDomain) return false;
    if (selectedStatus === 'verified' && !c.verified) return false;
    if (selectedStatus === 'pending' && c.verified) return false;

    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      const member = members.find(m => m.memberId === c.memberId);
      return (
        c.type.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q) ||
        c.contributionId.toLowerCase().includes(q) ||
        c.memberId.toLowerCase().includes(q) ||
        (member && member.name.toLowerCase().includes(q))
      );
    }
    return true;
  });

  const handleLogContribution = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDesc.trim()) return;

    createContribution({
      memberId: newMemberId,
      domainId: newDomainId,
      domain: newDomainId === 'rnd' ? 'Research & Development' : newDomainId.charAt(0).toUpperCase() + newDomainId.slice(1),
      type: newType,
      impactScore: newImpactScore,
      description: newDesc
    });

    setIsLogModalOpen(false);
    setNewDesc('');
    confetti({ particleCount: 35, spread: 50, origin: { y: 0.8 } });
  };

  const handleVerify = (id: string, verified: boolean) => {
    verifyContribution(id, verified);
    if (verified) {
      confetti({ particleCount: 30, spread: 45, origin: { y: 0.8 } });
    }
  };

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-blue-400 mb-1">
            <HeartHandshake className="w-4 h-4 text-pink-400" />
            <span>ASYNC CONTRIBUTION INTELLIGENCE</span>
          </div>
          <h1 className="text-2xl lg:text-3xl font-extrabold text-white font-display">
            Contribution Intelligence ({contributions.length} Contributions)
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Separating physical attendance from tangible impact: code, mentoring, documentation, and design assets.
          </p>
        </div>

        <button
          onClick={() => setIsLogModalOpen(true)}
          className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-500 hover:to-purple-500 text-white text-xs font-bold shadow-glow-purple transition-all flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          <span>Log Peer Contribution</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="glass-panel rounded-2xl p-4 border border-slate-700/60 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative w-full md:max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by contributor, contribution type, description..."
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
            <option value="verified" className="bg-slate-900">Verified</option>
            <option value="pending" className="bg-slate-900">Pending Review</option>
          </select>
        </div>
      </div>

      {/* Contributions Table */}
      <div className="glass-panel rounded-3xl border border-slate-700/60 overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-900/80 uppercase text-[10px] font-bold tracking-wider text-slate-400 border-b border-slate-800">
              <tr>
                <th className="py-3.5 px-4">Contribution</th>
                <th className="py-3.5 px-4">Contributor</th>
                <th className="py-3.5 px-4">Domain</th>
                <th className="py-3.5 px-4">Type</th>
                <th className="py-3.5 px-4 text-center">Impact Score</th>
                <th className="py-3.5 px-4">Date</th>
                <th className="py-3.5 px-4 text-center">Status</th>
                {isLeader && <th className="py-3.5 px-4 text-right">Verification</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {filteredContributions.map((c) => {
                const member = members.find(m => m.memberId === c.memberId);

                return (
                  <tr key={c.contributionId} className="hover:bg-slate-800/40 transition-colors">
                    <td className="py-3 px-4">
                      <div>
                        <span className="font-bold text-white block">{c.description}</span>
                        <span className="text-[10px] text-slate-500 font-mono">{c.contributionId}</span>
                      </div>
                    </td>

                    <td className="py-3 px-4">
                      <div 
                        onClick={() => onSelectMember && onSelectMember(c.memberId)}
                        className="cursor-pointer group"
                      >
                        <span className="font-semibold text-slate-200 group-hover:text-blue-400 transition-colors block">
                          {member?.name || c.memberId}
                        </span>
                        <span className="text-[10px] text-slate-500">{c.memberId}</span>
                      </div>
                    </td>

                    <td className="py-3 px-4">
                      <span className="text-slate-300 font-medium">{c.domain}</span>
                    </td>

                    <td className="py-3 px-4">
                      <span className="px-2 py-0.5 rounded-md bg-slate-800 text-slate-200 font-semibold border border-slate-700/50">
                        {c.type}
                      </span>
                    </td>

                    <td className="py-3 px-4 text-center">
                      <span className={`font-bold text-xs ${c.impactScore >= 8 ? 'text-emerald-400' : (c.impactScore >= 5 ? 'text-blue-400' : 'text-slate-400')}`}>
                        {c.impactScore} / 10
                      </span>
                    </td>

                    <td className="py-3 px-4 text-slate-400">
                      {c.date}
                    </td>

                    <td className="py-3 px-4 text-center">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold border ${
                        c.verified 
                          ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' 
                          : 'bg-amber-500/10 border-amber-500/30 text-amber-400'
                      }`}>
                        {c.verified ? 'Verified' : 'Pending'}
                      </span>
                    </td>

                    {isLeader && (
                      <td className="py-3 px-4 text-right">
                        {!c.verified ? (
                          <button
                            onClick={() => handleVerify(c.contributionId, true)}
                            className="px-3 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-bold shadow-glow-emerald transition-all"
                          >
                            Verify Impact
                          </button>
                        ) : (
                          <button
                            onClick={() => handleVerify(c.contributionId, false)}
                            className="text-xs text-slate-500 hover:text-rose-400 transition-colors"
                          >
                            Revoke
                          </button>
                        )}
                      </td>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Log Contribution Modal */}
      {isLogModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
          <div className="glass-panel w-full max-w-lg rounded-3xl p-6 border border-slate-700/80 shadow-2xl relative">
            <button 
              onClick={() => setIsLogModalOpen(false)}
              className="absolute top-6 right-6 p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-lg font-bold text-white font-display mb-4">
              Log Peer Contribution
            </h3>

            <form onSubmit={handleLogContribution} className="space-y-4">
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
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Contributor</label>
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

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Contribution Type</label>
                  <select
                    value={newType}
                    onChange={(e) => setNewType(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl glass-input text-xs"
                  >
                    <option value="Code" className="bg-slate-900">Code / Feature</option>
                    <option value="Code Review" className="bg-slate-900">Code Review / Debugging</option>
                    <option value="Technical Documentation" className="bg-slate-900">Technical Documentation</option>
                    <option value="UI Design" className="bg-slate-900">UI / Design System</option>
                    <option value="Mentoring" className="bg-slate-900">Mentoring / 1-on-1 Guidance</option>
                    <option value="Workshop Support" className="bg-slate-900">Workshop Support</option>
                    <option value="Outreach" className="bg-slate-900">Outreach / Partnership</option>
                    <option value="Video Editing" className="bg-slate-900">Video / Content Creation</option>
                    <option value="Prototype" className="bg-slate-900">Prototype / Research Log</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Impact Score ({newImpactScore}/10)</label>
                  <input
                    type="range"
                    min="1"
                    max="10"
                    value={newImpactScore}
                    onChange={(e) => setNewImpactScore(parseInt(e.target.value))}
                    className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-pink-500 mt-2"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Contribution Details</label>
                <textarea
                  rows={3}
                  required
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  placeholder="Describe the artifact created, pull request merged, or peer helped..."
                  className="w-full px-3.5 py-2 rounded-xl glass-input text-xs"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsLogModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-pink-600 hover:bg-pink-500 text-white text-xs font-bold shadow-glow-purple"
                >
                  Record Contribution
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
