import React, { useState } from 'react';
import { useData } from '../services/dataStore';
import { Resource, DomainId } from '../types';
import { 
  BookOpen, 
  Search, 
  Plus, 
  FileText, 
  Video, 
  Download, 
  ExternalLink, 
  X, 
  Filter, 
  Sparkles,
  Layers
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const ResourcesPage: React.FC = () => {
  const { resources, createResource, currentUser } = useData();
  const [selectedDomain, setSelectedDomain] = useState<string>('all');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);

  // Form State
  const [newTitle, setNewTitle] = useState('');
  const [newDomainId, setNewDomainId] = useState<DomainId>('tech');
  const [newType, setNewType] = useState<'Slides' | 'Recording' | 'Cheat Sheet' | 'Document' | 'Figma File'>('Slides');
  const [newUrl, setNewUrl] = useState('');
  const [newSize, setNewSize] = useState('3.5 MB');

  const isLeader = currentUser.role === 'President' || currentUser.role === 'Vice President' || currentUser.role === 'Chief' || currentUser.role === 'Lead' || currentUser.role === 'Co-Lead';

  const filteredResources = resources.filter(r => {
    if (selectedDomain !== 'all' && r.domainId !== selectedDomain) return false;
    if (selectedType !== 'all' && r.type !== selectedType) return false;
    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      return (
        r.title.toLowerCase().includes(q) ||
        r.domain.toLowerCase().includes(q) ||
        r.type.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const handleCreateResource = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    createResource({
      title: newTitle,
      domainId: newDomainId,
      domain: newDomainId === 'rnd' ? 'Research & Development' : newDomainId.charAt(0).toUpperCase() + newDomainId.slice(1),
      type: newType,
      url: newUrl || 'https://resources.clubpulse.edu/handout.pdf',
      size: newSize
    });

    setIsUploadModalOpen(false);
    setNewTitle('');
    setNewUrl('');
    confetti({ particleCount: 35, spread: 50, origin: { y: 0.8 } });
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'Recording': return Video;
      default: return FileText;
    }
  };

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-blue-400 mb-1">
            <BookOpen className="w-4 h-4 text-cyan-400" />
            <span>LEARNING REPOSITORY & ASSETS</span>
          </div>
          <h1 className="text-2xl lg:text-3xl font-extrabold text-white font-display">
            Resources & Skill Materials ({resources.length} Artifacts)
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Masterclass slide decks, session recordings, design component tokens, and LeetCode pattern cheat sheets.
          </p>
        </div>

        {isLeader && (
          <button
            onClick={() => setIsUploadModalOpen(true)}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-bold shadow-glow-cyan transition-all flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            <span>Upload Resource Metadata</span>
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
            placeholder="Search resources by title, domain, type..."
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
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="px-3 py-2 rounded-xl glass-input text-xs font-semibold text-slate-200"
          >
            <option value="all" className="bg-slate-900">All Types</option>
            <option value="Slides" className="bg-slate-900">Slides</option>
            <option value="Recording" className="bg-slate-900">Recording</option>
            <option value="Cheat Sheet" className="bg-slate-900">Cheat Sheet</option>
            <option value="Document" className="bg-slate-900">Document</option>
            <option value="Figma File" className="bg-slate-900">Figma File</option>
          </select>
        </div>
      </div>

      {/* Resource Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredResources.map((res) => {
          const Icon = getTypeIcon(res.type);

          return (
            <div 
              key={res.resourceId}
              className="glass-panel rounded-3xl p-6 border border-slate-700/60 hover:border-slate-600 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-800 text-blue-400 font-mono">
                      {res.resourceId}
                    </span>
                    <span className="text-xs text-slate-400 font-semibold">{res.domain}</span>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-md text-[10px] font-semibold bg-purple-500/15 border border-purple-500/30 text-purple-300">
                    {res.type}
                  </span>
                </div>

                <div className="flex items-start gap-3 mt-2">
                  <div className="p-3 rounded-2xl bg-slate-800/80 text-blue-400 border border-slate-700/50 mt-0.5 flex-shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white font-display leading-snug">
                      {res.title}
                    </h3>
                    <div className="flex items-center gap-2 text-[11px] text-slate-400 mt-1.5">
                      <span>Size: {res.size || '3.2 MB'}</span>
                      <span>•</span>
                      <span>By: {res.uploadedBy || 'Domain Lead'}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-slate-700/40 flex items-center justify-between">
                <span className="text-[11px] text-slate-500">{res.createdAt}</span>
                <a
                  href={res.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-xl bg-blue-600/20 hover:bg-blue-600/30 text-blue-300 border border-blue-500/30 text-xs font-bold flex items-center gap-1.5 transition-all"
                >
                  <span>Access Asset</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          );
        })}
      </div>

      {/* Upload Resource Modal */}
      {isUploadModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
          <div className="glass-panel w-full max-w-md rounded-3xl p-6 border border-slate-700/80 shadow-2xl relative">
            <button 
              onClick={() => setIsUploadModalOpen(false)}
              className="absolute top-6 right-6 p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-lg font-bold text-white font-display mb-4">
              Add Resource to Repository
            </h3>

            <form onSubmit={handleCreateResource} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Title</label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Figma Design Tokens & Component Library"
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
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Type</label>
                  <select
                    value={newType}
                    onChange={(e) => setNewType(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl glass-input text-xs"
                  >
                    <option value="Slides" className="bg-slate-900">Slides</option>
                    <option value="Recording" className="bg-slate-900">Recording</option>
                    <option value="Cheat Sheet" className="bg-slate-900">Cheat Sheet</option>
                    <option value="Document" className="bg-slate-900">Document</option>
                    <option value="Figma File" className="bg-slate-900">Figma File</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Resource URL / Cloud Storage Path</label>
                <input
                  type="url"
                  required
                  value={newUrl}
                  onChange={(e) => setNewUrl(e.target.value)}
                  placeholder="https://resources.clubpulse.edu/handout.pdf"
                  className="w-full px-3.5 py-2 rounded-xl glass-input text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">File Size</label>
                <input
                  type="text"
                  value={newSize}
                  onChange={(e) => setNewSize(e.target.value)}
                  placeholder="e.g. 4.2 MB"
                  className="w-full px-3.5 py-2 rounded-xl glass-input text-xs"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsUploadModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-glow-cyan"
                >
                  Save Resource
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
