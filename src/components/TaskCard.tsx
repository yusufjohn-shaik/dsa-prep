import React, { useState } from 'react';
import { 
  CheckCircle2, 
  Circle, 
  ExternalLink, 
  FileText, 
  ChevronDown, 
  ChevronUp, 
  Clock, 
  HelpCircle, 
  Code, 
  Flame,
  BookmarkCheck
} from 'lucide-react';

import confetti from 'canvas-confetti';
import { Task, SessionType } from '../types';

interface TaskCardProps {
  task: Task;
  onToggle: (taskId: string) => void;
  onSaveNotes: (taskId: string, notes: string) => void;
  onToggleAlreadySolved?: (taskId: string) => void;
}

const SESSION_LABELS: Record<SessionType, { label: string; bg: string; text: string; border: string }> = {
  morning_dsa: { label: 'Morning DSA (1 hr)', bg: 'bg-indigo-500/10', text: 'text-indigo-400', border: 'border-indigo-500/30' },
  night_lc: { label: 'Night Practice', bg: 'bg-sky-500/10', text: 'text-sky-400', border: 'border-sky-500/30' },
  class_rev: { label: 'Class Revision (1 hr)', bg: 'bg-emerald-500/10', text: 'text-emerald-400', border: 'border-emerald-500/30' },
  web_dev: { label: 'Web Dev (30 min)', bg: 'bg-cyan-500/10', text: 'text-cyan-400', border: 'border-cyan-500/30' },
  project: { label: 'Project / Startup (30 min)', bg: 'bg-amber-500/10', text: 'text-amber-400', border: 'border-amber-500/30' },
  saturday_test: { label: 'Test Day Memory Recall', bg: 'bg-rose-500/10', text: 'text-rose-400', border: 'border-rose-500/30' },
  sunday_assessment: { label: 'Sunday Assessment', bg: 'bg-purple-500/10', text: 'text-purple-400', border: 'border-purple-500/30' },
  sunday_review: { label: 'Sunday Protocol', bg: 'bg-teal-500/10', text: 'text-teal-400', border: 'border-teal-500/30' },
};

const DIFFICULTY_COLORS = {
  Easy: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
  Medium: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
  Hard: 'bg-rose-500/20 text-rose-400 border-rose-500/30',
};

export const TaskCard: React.FC<TaskCardProps> = ({ 
  task, 
  onToggle, 
  onSaveNotes, 
  onToggleAlreadySolved 
}) => {
  const [showNotes, setShowNotes] = useState(false);
  const [notesText, setNotesText] = useState(task.notes || '');

  const sessionMeta = SESSION_LABELS[task.sessionType] || SESSION_LABELS.morning_dsa;

  const handleCheckboxClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!task.isCompleted) {
      // Trigger festive study confetti
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.8 },
        colors: ['#6366f1', '#10b981', '#38bdf8', '#f59e0b']
      });
    }
    onToggle(task.id);
  };

  const handleNotesBlur = () => {
    if (notesText !== (task.notes || '')) {
      onSaveNotes(task.id, notesText);
    }
  };

  return (
    <div className={`group relative rounded-xl border transition-all duration-200 ${
      task.isCompleted
        ? 'bg-slate-900/40 border-slate-800/80 opacity-75'
        : 'bg-slate-900/90 border-slate-700/60 hover:border-slate-600 shadow-lg shadow-black/20'
    }`}>
      <div className="p-4 sm:p-5 flex items-start gap-3.5">
        {/* Checkbox */}
        <button
          onClick={handleCheckboxClick}
          className="mt-0.5 flex-shrink-0 text-slate-500 hover:text-indigo-400 transition-colors focus:outline-none"
          title={task.isCompleted ? 'Mark incomplete' : 'Mark complete'}
        >
          {task.isCompleted ? (
            <CheckCircle2 className="w-6 h-6 text-emerald-400 fill-emerald-500/20" />
          ) : (
            <Circle className="w-6 h-6 hover:stroke-indigo-400" />
          )}
        </button>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-1.5">
            {/* Session Type Badge */}
            <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${sessionMeta.bg} ${sessionMeta.text} ${sessionMeta.border}`}>
              {sessionMeta.label}
            </span>

            {/* Difficulty Badge */}
            {task.difficulty && (
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border ${DIFFICULTY_COLORS[task.difficulty]}`}>
                {task.difficulty}
              </span>
            )}

            {/* Already Solved on LC Badge */}
            {task.isAlreadySolved && (
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/15 text-amber-300 border border-amber-500/30 flex items-center gap-1">
                <BookmarkCheck className="w-3 h-3 text-amber-400" />
                Solved on LC • Revision
              </span>
            )}

            {/* Special Badge (e.g. Composite Boss Problem) */}
            {task.specialBadge && (
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-purple-500/20 text-purple-300 border border-purple-500/30 flex items-center gap-1">
                <Flame className="w-3 h-3 text-purple-400" />
                {task.specialBadge}
              </span>
            )}

            {/* Memory Recall Badge */}
            {task.isMemoryRecall && (
              <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-rose-500/20 text-rose-300 border border-rose-500/30">
                Blank Page Recall
              </span>
            )}

            {/* Duration */}
            {task.durationMinutes && (
              <span className="text-[11px] text-slate-400 flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {task.durationMinutes}m
              </span>
            )}
          </div>

          {/* Title */}
          <h4 className={`text-base font-medium leading-snug tracking-tight ${
            task.isCompleted ? 'line-through text-slate-400' : 'text-slate-100'
          }`}>
            {task.title}
          </h4>

          {/* Description */}
          {task.description && (
            <p className="text-xs sm:text-sm text-slate-400 mt-1 leading-relaxed">
              {task.description}
            </p>
          )}

          {/* Already Solved Note */}
          {task.isAlreadySolved && (
            <div className="mt-2.5 text-[11px] text-amber-300/90 bg-amber-950/30 border border-amber-500/25 rounded-lg px-2.5 py-1.5 flex items-center gap-2">
              <BookmarkCheck className="w-4 h-4 text-amber-400 flex-shrink-0" />
              <span>Already in your LeetCode solved count! Great for quick revision, or prioritize fresh problems to boost your 500 count.</span>
            </div>
          )}

          {/* Deep Understanding / Reflection Prompt */}
          {task.reflectionPrompt && (
            <div className="mt-2.5 p-3 rounded-lg bg-indigo-950/30 border border-indigo-500/30 text-xs text-indigo-200 flex items-start gap-2">
              <HelpCircle className="w-4 h-4 text-indigo-400 flex-shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-indigo-300 block mb-0.5">Deep Understanding Challenge:</span>
                <span>{task.reflectionPrompt}</span>
              </div>
            </div>
          )}

          {/* LeetCode link & Notes Toggle & Solved Toggle */}
          <div className="mt-3 flex flex-wrap items-center gap-3 pt-2 border-t border-slate-800/60">
            {task.leetcodeUrl && (
              <a
                href={task.leetcodeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 hover:border-slate-600 transition-colors"
              >
                <Code className="w-3.5 h-3.5 text-amber-400" />
                Solve on LeetCode
                <ExternalLink className="w-3 h-3 text-slate-400" />
              </a>
            )}

            {task.leetcodeUrl && onToggleAlreadySolved && (
              <button
                onClick={() => onToggleAlreadySolved(task.id)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
                  task.isAlreadySolved
                    ? 'text-amber-300 bg-amber-500/15 border border-amber-500/30 hover:bg-amber-500/25'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800 border border-slate-700/60'
                }`}
                title={task.isAlreadySolved ? 'Click to unmark' : 'Click to tag as already solved on LC'}
              >
                <BookmarkCheck className={`w-3.5 h-3.5 ${task.isAlreadySolved ? 'text-amber-400' : 'text-slate-400'}`} />
                {task.isAlreadySolved ? 'Tagged: Solved' : 'Tag as Solved on LC'}
              </button>
            )}

            <button
              onClick={() => setShowNotes(!showNotes)}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
                (task.notes || '').length > 0
                  ? 'text-indigo-400 hover:text-indigo-300 bg-indigo-500/10'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              {(task.notes || '').length > 0 ? 'Notes / Dry Run (Saved)' : 'Add Notes / Dry Run'}
              {showNotes ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
            </button>
          </div>

          {/* Expandable Notes & Scratchpad */}
          {showNotes && (
            <div className="mt-3 pt-3 border-t border-slate-800 animate-fade-in">
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Personal Dry Run & Pointer Notes (Auto-saved)
              </label>
              <textarea
                rows={3}
                value={notesText}
                onChange={(e) => setNotesText(e.target.value)}
                onBlur={handleNotesBlur}
                placeholder="Write your pointer trace, edge cases noticed, or key takeaways..."
                className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-xs font-mono text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 leading-relaxed"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
