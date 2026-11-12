import React from 'react';
import { 
  Terminal, 
  Timer, 
  Database, 
  BookOpen, 
  GitBranch 
} from 'lucide-react';
import { SupabaseStatus } from '../lib/supabase';


interface HeaderProps {
  onOpenPipeline: () => void;
  onToggleTimer: () => void;
  onOpenSundayReview: () => void;
  onOpenSupabaseSetup: () => void;
  supabaseStatus: SupabaseStatus;
  selectedWeek: number;
  onSelectWeek: (week: number) => void;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenPipeline,
  onToggleTimer,
  onOpenSundayReview,
  onOpenSupabaseSetup,
  supabaseStatus,
  selectedWeek,
  onSelectWeek,
}) => {
  return (
    <header className="sticky top-0 z-30 bg-slate-950/80 backdrop-blur-md border-b border-slate-800/80 px-4 sm:px-8 py-3.5 transition-all">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-3">
        {/* Left: Brand & Mission */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20 text-white font-bold text-lg font-mono">
            {selectedWeek === 1 ? 'LL' : 'W2'}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                DSA Mastery
              </h1>
              <select
                value={selectedWeek}
                onChange={(e) => onSelectWeek(Number(e.target.value))}
                className="bg-slate-900 border border-indigo-500/40 text-indigo-300 text-xs font-semibold rounded-lg px-2.5 py-1 outline-none cursor-pointer hover:border-indigo-400 transition"
              >
                <option value={1} className="bg-slate-900 text-slate-100">Week 1: Linked List</option>
                <option value={2} className="bg-slate-900 text-slate-100">Week 2: Array & Search (500 Sprint)</option>
              </select>
            </div>
            <p className="text-xs text-slate-400 flex items-center gap-1.5 mt-0.5">
              <span>{selectedWeek === 1 ? 'Mission: Linked List → Mastered' : 'Mission: Two Pointers, Window & Binary Search'}</span>
              <span className="text-slate-600">•</span>
              <span className="text-emerald-400 font-medium">{selectedWeek === 1 ? '3.5 hrs / day system' : '10–12 problems / day sprint'}</span>
            </p>
          </div>
        </div>

        {/* Right: Quick Action Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Supabase Status Button */}
          <button
            onClick={onOpenSupabaseSetup}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border flex items-center gap-1.5 transition-colors ${
              supabaseStatus.hasTable
                ? 'bg-emerald-950/30 border-emerald-500/30 text-emerald-400 hover:bg-emerald-900/40'
                : 'bg-amber-950/30 border-amber-500/30 text-amber-300 hover:bg-amber-900/40'
            }`}
            title="Click to check or configure Supabase database"
          >
            <Database className="w-3.5 h-3.5" />
            <span className="w-2 h-2 rounded-full bg-current"></span>
            <span>{supabaseStatus.hasTable ? 'Supabase Connected' : 'Setup Supabase'}</span>
          </button>

          {/* Focus Timer Button */}
          <button
            onClick={onToggleTimer}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 hover:border-slate-600 flex items-center gap-1.5 transition-colors"
          >
            <Timer className="w-3.5 h-3.5 text-indigo-400" />
            <span>Focus Timer</span>
          </button>

          {/* SDE Pipeline Button */}
          <button
            onClick={onOpenPipeline}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-300 border border-indigo-500/30 flex items-center gap-1.5 transition-colors"
          >
            <Terminal className="w-3.5 h-3.5 text-indigo-400" />
            <span>SDE Pipeline & Rules</span>
          </button>

          {/* Sunday Review Button */}
          <button
            onClick={onOpenSundayReview}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/30 flex items-center gap-1.5 transition-colors"
          >
            <BookOpen className="w-3.5 h-3.5 text-emerald-400" />
            <span>Weekly Review</span>
          </button>

          {/* GitHub Repo Link */}
          <a
            href="https://github.com/yusufjohn-shaik/dsa-prep"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            title="GitHub Repository"
          >
            <GitBranch className="w-4 h-4" />
          </a>
        </div>
      </div>
    </header>
  );
};
