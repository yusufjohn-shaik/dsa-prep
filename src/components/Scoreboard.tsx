import React from 'react';
import { Target, CheckCircle2, Trophy, Flame, Code, BookOpen, Laptop, Briefcase, GitCommit } from 'lucide-react';
import { Task } from '../types';

interface ScoreboardProps {
  tasks: Task[];
}

export const Scoreboard: React.FC<ScoreboardProps> = ({ tasks }) => {
  // Compute solved LeetCode problems
  const solvedLeetCode = tasks.filter(t => t.leetcodeNum && t.isCompleted).length;
  const totalLeetCode = tasks.filter(t => t.leetcodeNum).length;

  // Compute DSA completed hours (from morning_dsa + saturday/sunday tests)
  const dsaCompletedMinutes = tasks
    .filter(t => (t.sessionType === 'morning_dsa' || t.sessionType === 'saturday_test' || t.sessionType === 'sunday_assessment') && t.isCompleted)
    .reduce((acc, t) => acc + (t.durationMinutes || 60), 0);
  const dsaCompletedHours = (dsaCompletedMinutes / 60).toFixed(1);

  // Class revision completed hours
  const classRevMinutes = tasks
    .filter(t => t.sessionType === 'class_rev' && t.isCompleted)
    .reduce((acc, t) => acc + (t.durationMinutes || 60), 0);
  const classRevHours = (classRevMinutes / 60).toFixed(1);

  // Web Dev completed hours
  const webDevMinutes = tasks
    .filter(t => t.sessionType === 'web_dev' && t.isCompleted)
    .reduce((acc, t) => acc + (t.durationMinutes || 30), 0);
  const webDevHours = (webDevMinutes / 60).toFixed(1);

  // Project completed hours
  const projectMinutes = tasks
    .filter(t => t.sessionType === 'project' && t.isCompleted)
    .reduce((acc, t) => acc + (t.durationMinutes || 30), 0);
  const projectHours = (projectMinutes / 60).toFixed(1);

  const totalCompleted = tasks.filter(t => t.isCompleted).length;
  const totalTasks = tasks.length;
  const overallPercent = Math.round((totalCompleted / totalTasks) * 100);

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-6 mb-8 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-400 mb-1">
            <Trophy className="w-4 h-4 text-amber-400" />
            <span>Weekly Scoreboard</span>
          </div>
          <h3 className="text-xl font-bold text-white tracking-tight">
            Week 1 Target vs Reality
          </h3>
        </div>

        {/* Overall progress indicator */}
        <div className="flex items-center gap-3 bg-slate-950/70 px-4 py-2 rounded-xl border border-slate-800">
          <div className="text-right">
            <div className="text-xs text-slate-400">Total Progress</div>
            <div className="text-sm font-bold text-emerald-400">
              {totalCompleted} / {totalTasks} Tasks ({overallPercent}%)
            </div>
          </div>
          <div className="w-12 h-12 relative flex items-center justify-center">
            <svg className="w-12 h-12 -rotate-90">
              <circle
                cx="24"
                cy="24"
                r="18"
                stroke="currentColor"
                strokeWidth="4"
                className="text-slate-800"
                fill="transparent"
              />
              <circle
                cx="24"
                cy="24"
                r="18"
                stroke="currentColor"
                strokeWidth="4"
                className="text-emerald-500 transition-all duration-500 ease-out"
                fill="transparent"
                strokeDasharray={113}
                strokeDashoffset={113 - (113 * overallPercent) / 100}
                strokeLinecap="round"
              />
            </svg>
            <span className="absolute text-[11px] font-bold text-white font-mono">{overallPercent}%</span>
          </div>
        </div>
      </div>

      {/* Grid of Targets */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mt-5">
        {/* DSA Hours */}
        <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800/80">
          <div className="flex items-center gap-1.5 text-xs text-indigo-400 font-semibold mb-1">
            <Code className="w-3.5 h-3.5" />
            <span>DSA Hours</span>
          </div>
          <div className="text-lg font-bold text-white font-mono">
            {dsaCompletedHours} <span className="text-xs font-normal text-slate-400">/ 6–7 hrs</span>
          </div>
          <div className="mt-2 w-full bg-slate-800 h-1 rounded-full overflow-hidden">
            <div
              className="bg-indigo-500 h-full transition-all duration-300"
              style={{ width: `${Math.min(100, (parseFloat(dsaCompletedHours) / 7) * 100)}%` }}
            />
          </div>
        </div>

        {/* LL Problems Solved */}
        <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800/80">
          <div className="flex items-center gap-1.5 text-xs text-sky-400 font-semibold mb-1">
            <Flame className="w-3.5 h-3.5 text-amber-400" />
            <span>LL Problems</span>
          </div>
          <div className="text-lg font-bold text-white font-mono">
            {solvedLeetCode} <span className="text-xs font-normal text-slate-400">/ {totalLeetCode} solved</span>
          </div>
          <div className="mt-2 w-full bg-slate-800 h-1 rounded-full overflow-hidden">
            <div
              className="bg-sky-500 h-full transition-all duration-300"
              style={{ width: `${Math.min(100, (solvedLeetCode / totalLeetCode) * 100)}%` }}
            />
          </div>
        </div>

        {/* Class Revision */}
        <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800/80">
          <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-semibold mb-1">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Class Revision</span>
          </div>
          <div className="text-lg font-bold text-white font-mono">
            {classRevHours} <span className="text-xs font-normal text-slate-400">/ 6–7 hrs</span>
          </div>
          <div className="mt-2 w-full bg-slate-800 h-1 rounded-full overflow-hidden">
            <div
              className="bg-emerald-500 h-full transition-all duration-300"
              style={{ width: `${Math.min(100, (parseFloat(classRevHours) / 7) * 100)}%` }}
            />
          </div>
        </div>

        {/* Web Dev */}
        <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800/80">
          <div className="flex items-center gap-1.5 text-xs text-cyan-400 font-semibold mb-1">
            <Laptop className="w-3.5 h-3.5" />
            <span>Web Dev</span>
          </div>
          <div className="text-lg font-bold text-white font-mono">
            {webDevHours} <span className="text-xs font-normal text-slate-400">/ 3–3.5 hrs</span>
          </div>
          <div className="mt-2 w-full bg-slate-800 h-1 rounded-full overflow-hidden">
            <div
              className="bg-cyan-500 h-full transition-all duration-300"
              style={{ width: `${Math.min(100, (parseFloat(webDevHours) / 3.5) * 100)}%` }}
            />
          </div>
        </div>

        {/* Project */}
        <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800/80">
          <div className="flex items-center gap-1.5 text-xs text-amber-400 font-semibold mb-1">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Project</span>
          </div>
          <div className="text-lg font-bold text-white font-mono">
            {projectHours} <span className="text-xs font-normal text-slate-400">/ 3–3.5 hrs</span>
          </div>
          <div className="mt-2 w-full bg-slate-800 h-1 rounded-full overflow-hidden">
            <div
              className="bg-amber-500 h-full transition-all duration-300"
              style={{ width: `${Math.min(100, (parseFloat(projectHours) / 3.5) * 100)}%` }}
            />
          </div>
        </div>

        {/* Commits & Tech Rule */}
        <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800/80 flex flex-col justify-between">
          <div className="flex items-center gap-1.5 text-xs text-purple-400 font-semibold mb-1">
            <GitCommit className="w-3.5 h-3.5" />
            <span>Commit Rule</span>
          </div>
          <div className="text-xs font-medium text-emerald-400 flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block animate-pulse"></span>
            Daily GitHub Commits
          </div>
          <div className="text-[10px] text-amber-300/80 mt-1">
            0 New Tech (Depth first)
          </div>
        </div>
      </div>
    </div>
  );
};
