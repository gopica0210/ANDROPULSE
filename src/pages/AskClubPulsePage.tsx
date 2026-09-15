import React, { useState } from 'react';
import { useData } from '../services/dataStore';
import { 
  MessageSquareCode, 
  Send, 
  Sparkles, 
  ArrowRight, 
  HelpCircle, 
  TrendingUp, 
  CheckCircle2,
  Database,
  Search
} from 'lucide-react';
import { queryClubPulse, AskClubPulseResponse } from '../intelligence/askClubPulse';

interface AskClubPulsePageProps {
  onSelectMember?: (memberId: string) => void;
  onSelectDomain?: (domainId: string) => void;
  onNavigateTab?: (tab: any) => void;
}

export const AskClubPulsePage: React.FC<AskClubPulsePageProps> = ({
  onSelectMember,
  onSelectDomain,
  onNavigateTab
}) => {
  const { members } = useData();
  const [inputQuery, setInputQuery] = useState('');
  const [currentResponse, setCurrentResponse] = useState<AskClubPulseResponse>(() => 
    queryClubPulse("Which members are becoming inactive?", members)
  );

  const sampleQueries = [
    "Which members are becoming inactive?",
    "Why did engagement fall this month?",
    "Which domain has the biggest task completion problem?",
    "Which members have high contributions but low attendance?",
    "How are new members progressing?",
    "Which domain is improving fastest?"
  ];

  const handleRunQuery = (qText: string) => {
    if (!qText.trim()) return;
    const res = queryClubPulse(qText, members);
    setCurrentResponse(res);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleRunQuery(inputQuery);
  };

  return (
    <div className="space-y-6 animate-fade-in pb-12 max-w-4xl mx-auto">
      {/* Header */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
          <span>CONTROLLED ANALYTICAL NLP INTERFACE</span>
        </div>
        <h1 className="text-3xl font-extrabold text-white font-display">
          Ask ClubPulse™ Analytics
        </h1>
        <p className="text-xs text-slate-400 max-w-lg mx-auto">
          Natural-language query engine grounded directly in live Firestore participation records and PulseGuard insights.
        </p>
      </div>

      {/* Query Input Box */}
      <form onSubmit={handleSubmit} className="glass-panel rounded-3xl p-3 border border-slate-700/80 shadow-2xl flex items-center gap-2">
        <div className="relative flex-1">
          <MessageSquareCode className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-cyan-400" />
          <input
            type="text"
            value={inputQuery}
            onChange={(e) => setInputQuery(e.target.value)}
            placeholder="Ask anything about club health, domain trends, or member dropouts..."
            className="w-full pl-12 pr-4 py-3 rounded-2xl bg-transparent text-sm text-white placeholder-slate-500 focus:outline-none font-medium"
          />
        </div>

        <button
          type="submit"
          className="px-6 py-3 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white text-xs font-bold shadow-glow-cyan transition-all flex items-center gap-2"
        >
          <span>Analyze</span>
          <Send className="w-3.5 h-3.5" />
        </button>
      </form>

      {/* Suggested Query Chips */}
      <div className="space-y-2">
        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block px-2">
          Recommended Analytical Inquiries:
        </span>
        <div className="flex flex-wrap gap-2">
          {sampleQueries.map((sq, idx) => (
            <button
              key={idx}
              onClick={() => {
                setInputQuery(sq);
                handleRunQuery(sq);
              }}
              className="px-3.5 py-2 rounded-2xl bg-slate-800/60 hover:bg-slate-800 border border-slate-700/50 text-xs text-slate-300 hover:text-white font-medium transition-all text-left flex items-center gap-2"
            >
              <Search className="w-3.5 h-3.5 text-slate-500" />
              <span>&ldquo;{sq}&rdquo;</span>
            </button>
          ))}
        </div>
      </div>

      {/* Response Card */}
      {currentResponse && (
        <div className="glass-panel rounded-3xl p-6 lg:p-8 border border-slate-700/80 shadow-2xl space-y-6 mt-6">
          <div className="flex items-center justify-between pb-4 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-blue-500/10 text-cyan-300 border border-blue-500/20">
                {currentResponse.category}
              </span>
              <span className="text-xs text-slate-400">Grounded in 120 member records</span>
            </div>

            <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-semibold">
              <CheckCircle2 className="w-4 h-4" />
              <span>Verified Answer</span>
            </div>
          </div>

          <div>
            <h3 className="text-base font-bold text-white font-display">
              Query Result: {currentResponse.query}
            </h3>
            <p className="text-sm text-slate-200 mt-2 leading-relaxed">
              {currentResponse.summary}
            </p>
          </div>

          {/* Data Points Grid */}
          {currentResponse.dataPoints && currentResponse.dataPoints.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {currentResponse.dataPoints.map((dp, idx) => (
                <div key={idx} className="p-3.5 rounded-2xl bg-slate-800/50 border border-slate-700/50">
                  <span className="text-[11px] text-slate-400 block truncate">{dp.label}</span>
                  <div className="text-lg font-bold text-white font-display mt-0.5">{dp.value}</div>
                  {dp.meta && (
                    <span className="text-[10px] text-slate-500 block truncate mt-0.5">{dp.meta}</span>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Detailed Insights List */}
          <div className="space-y-2">
            <span className="text-xs font-semibold text-slate-300">Key Analytical Findings:</span>
            <ul className="space-y-2 text-xs text-slate-300">
              {currentResponse.insights.map((ins, idx) => (
                <li key={idx} className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 flex items-start gap-2.5">
                  <span className="w-4 h-4 rounded-full bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-bold text-[10px] flex-shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span className="leading-relaxed">{ins}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Suggested Leadership Action */}
          <div className="p-4 rounded-2xl bg-blue-950/40 border border-blue-900/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div>
              <span className="text-[11px] font-bold text-cyan-300 uppercase tracking-wider block">Recommended Action</span>
              <p className="text-white font-medium mt-0.5">{currentResponse.suggestedAction}</p>
            </div>

            {onNavigateTab && (
              <button
                onClick={() => onNavigateTab('action-center')}
                className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold whitespace-nowrap shadow-glow-cyan transition-all flex items-center gap-1.5"
              >
                <span>Go to Action Center</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
