import React, { useState, useEffect } from 'react';
import { X, CheckCircle, Save, Sparkles, BookOpen } from 'lucide-react';
import { WeeklyReflection } from '../types';
import { fetchReflection, saveReflection } from '../lib/supabase';

interface SundayReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SundayReviewModal: React.FC<SundayReviewModalProps> = ({ isOpen, onClose }) => {
  const [reflection, setReflection] = useState<WeeklyReflection>({
    dsaLearning: '',
    academicWeakness: '',
    webBuilt: '',
    projectUpdate: '',
    nextWeekPriority: '',
  });
  const [isSaving, setIsSaving] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  useEffect(() => {
    if (isOpen) {
      fetchReflection().then((res) => setReflection(res));
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSave = async () => {
    setIsSaving(true);
    await saveReflection(reflection);
    setIsSaving(false);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-3xl bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl p-6 sm:p-8 text-slate-200 my-8">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="mb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 mb-3">
            <BookOpen className="w-3.5 h-3.5" />
            Sunday 10:30–11:00 PM Protocol
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Weekly Retrospective & Assessment
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            "What gets measured gets improved." Honest answers only.
          </p>
        </div>

        <div className="space-y-4">
          {/* DSA Review */}
          <div>
            <label className="block text-sm font-semibold text-indigo-300 mb-1">
              1. DSA: What did I learn? What can I solve? What still confuses me?
            </label>
            <textarea
              rows={3}
              value={reflection.dsaLearning}
              onChange={(e) => setReflection({ ...reflection, dsaLearning: e.target.value })}
              placeholder="e.g. Mastered fast/slow pointers for cycle detection and middle finding. Confident in reversing full LL. Need more dry runs on composite reordering (LC 143)..."
              className="w-full px-3.5 py-2.5 rounded-lg bg-slate-800/80 border border-slate-700 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 font-sans"
            />
          </div>

          {/* Academics Review */}
          <div>
            <label className="block text-sm font-semibold text-emerald-300 mb-1">
              2. Academics: What topics are weak?
            </label>
            <textarea
              rows={2}
              value={reflection.academicWeakness}
              onChange={(e) => setReflection({ ...reflection, academicWeakness: e.target.value })}
              placeholder="e.g. DBMS Normalization forms (3NF vs BCNF), OS Process Scheduling algorithms..."
              className="w-full px-3.5 py-2.5 rounded-lg bg-slate-800/80 border border-slate-700 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 font-sans"
            />
          </div>

          {/* Web Dev Review */}
          <div>
            <label className="block text-sm font-semibold text-sky-300 mb-1">
              3. Web Development: What did I build?
            </label>
            <textarea
              rows={2}
              value={reflection.webBuilt}
              onChange={(e) => setReflection({ ...reflection, webBuilt: e.target.value })}
              placeholder="e.g. Built interactive Supabase-backed DSA todo tracker, responsive layout, dark theme, deployed to Vercel..."
              className="w-full px-3.5 py-2.5 rounded-lg bg-slate-800/80 border border-slate-700 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500 font-sans"
            />
          </div>

          {/* Project Review */}
          <div>
            <label className="block text-sm font-semibold text-amber-300 mb-1">
              4. Project / Startup: What changed?
            </label>
            <textarea
              rows={2}
              value={reflection.projectUpdate}
              onChange={(e) => setReflection({ ...reflection, projectUpdate: e.target.value })}
              placeholder="e.g. Completed database schema for active startup project, wired backend endpoints, fixed 3 integration bugs..."
              className="w-full px-3.5 py-2.5 rounded-lg bg-slate-800/80 border border-slate-700 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 font-sans"
            />
          </div>

          {/* Next Week Priority */}
          <div>
            <label className="block text-sm font-semibold text-purple-300 mb-1">
              5. Next Week: What is the #1 priority?
            </label>
            <input
              type="text"
              value={reflection.nextWeekPriority}
              onChange={(e) => setReflection({ ...reflection, nextWeekPriority: e.target.value })}
              placeholder="e.g. Stack & Queue Mastery + DBMS Indexing"
              className="w-full px-3.5 py-2.5 rounded-lg bg-slate-800/80 border border-slate-700 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 font-sans"
            />
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between pt-4 border-t border-slate-800">
          <div className="flex items-center gap-2">
            {savedSuccess && (
              <span className="text-emerald-400 text-xs font-semibold flex items-center gap-1.5 animate-fade-in">
                <CheckCircle className="w-4 h-4" />
                Saved to Supabase & Local Cache
              </span>
            )}
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-lg text-slate-400 hover:text-white text-sm transition-colors"
            >
              Close
            </button>
            <button
              onClick={handleSave}
              disabled={isSaving}
              className="px-5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold flex items-center gap-2 transition-colors disabled:opacity-50 shadow-lg shadow-emerald-600/20"
            >
              <Save className="w-4 h-4" />
              {isSaving ? 'Saving...' : 'Save Review'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
