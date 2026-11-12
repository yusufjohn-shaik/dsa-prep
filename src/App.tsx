import { useState, useEffect } from 'react';
import { 
  WEEK_1_MISSION, 
  WEEK_1_DAYS 
} from './data/week1Schedule';
import { 
  WEEK_2_MISSION, 
  WEEK_2_DAYS 
} from './data/week2Schedule';
import solvedList from './data/solved.json';
import { Task } from './types';

const SOLVED_PROBLEM_IDS = new Set<number>(solvedList.map((q) => q.id));
import { 
  checkSupabaseConnection, 
  fetchTasksFromStorage, 
  updateTaskInStorage, 
  SupabaseStatus 
} from './lib/supabase';
import { Header } from './components/Header';
import { DaySelector } from './components/DaySelector';
import { TaskCard } from './components/TaskCard';
import { Scoreboard } from './components/Scoreboard';
import { FocusTimer } from './components/FocusTimer';
import { PipelineModal } from './components/PipelineModal';
import { SundayReviewModal } from './components/SundayReviewModal';
import { SupabaseSetupModal } from './components/SupabaseSetupModal';
import { 
  Sparkles, 
  Flame, 
  AlertTriangle, 
  Filter, 
  Laptop, 
  Briefcase 
} from 'lucide-react';


export function App() {
  const [selectedWeek, setSelectedWeek] = useState<number>(2);
  const currentDays = selectedWeek === 2 ? WEEK_2_DAYS : WEEK_1_DAYS;
  const currentMission = selectedWeek === 2 ? WEEK_2_MISSION : WEEK_1_MISSION;

  const initialAllTasks: Task[] = currentDays.flatMap((d) => d.tasks);
  const [tasks, setTasks] = useState<Task[]>(initialAllTasks);
  const [selectedDay, setSelectedDay] = useState<string>('Monday');
  const [filterType, setFilterType] = useState<'all' | 'leetcode' | 'incomplete' | 'new_only'>('all');
  
  // Modals & Widgets
  const [isPipelineOpen, setIsPipelineOpen] = useState(false);
  const [isSundayReviewOpen, setIsSundayReviewOpen] = useState(false);
  const [isSupabaseSetupOpen, setIsSupabaseSetupOpen] = useState(false);
  const [isTimerOpen, setIsTimerOpen] = useState(false);

  // Supabase status
  const [supabaseStatus, setSupabaseStatus] = useState<SupabaseStatus>({
    isConnected: true,
    hasTable: false,
  });

  // Load tasks on mount or week change
  useEffect(() => {
    const weekTasks: Task[] = currentDays.flatMap((d) => d.tasks).map((t) => ({
      ...t,
      isAlreadySolved: t.isAlreadySolved || (t.leetcodeNum ? SOLVED_PROBLEM_IDS.has(t.leetcodeNum) : false)
    }));
    
    fetchTasksFromStorage(weekTasks, selectedWeek).then((loaded) => {
      const synced = loaded.map((t) => ({
        ...t,
        isAlreadySolved: t.isAlreadySolved !== undefined
          ? t.isAlreadySolved
          : (t.leetcodeNum ? SOLVED_PROBLEM_IDS.has(t.leetcodeNum) : false)
      }));
      setTasks(synced);
    });

    // Check Supabase connection
    refreshSupabaseStatus();

    // Auto-select today if applicable
    const daysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const currentDayName = daysOfWeek[new Date().getDay()];
    if (currentDays.some((d) => d.day === currentDayName)) {
      setSelectedDay(currentDayName);
    }
  }, [selectedWeek]);

  const refreshSupabaseStatus = async () => {
    const status = await checkSupabaseConnection();
    setSupabaseStatus(status);
  };

  const handleToggleTask = (taskId: string) => {
    setTasks((prev) => {
      const next = prev.map((t) => {
        if (t.id === taskId) {
          const updated = { ...t, isCompleted: !t.isCompleted };
          updateTaskInStorage(updated, selectedWeek);
          return updated;
        }
        return t;
      });
      return next;
    });
  };

  const handleSaveNotes = (taskId: string, notes: string) => {
    setTasks((prev) => {
      const next = prev.map((t) => {
        if (t.id === taskId) {
          const updated = { ...t, notes };
          updateTaskInStorage(updated, selectedWeek);
          return updated;
        }
        return t;
      });
      return next;
    });
  };

  const handleToggleAlreadySolved = (taskId: string) => {
    setTasks((prev) => {
      const next = prev.map((t) => {
        if (t.id === taskId) {
          const updated = { ...t, isAlreadySolved: !t.isAlreadySolved };
          updateTaskInStorage(updated, selectedWeek);
          return updated;
        }
        return t;
      });
      return next;
    });
  };

  // Filter tasks to display
  const daysToRender = selectedDay === 'ALL'
    ? currentDays
    : currentDays.filter((d) => d.day === selectedDay);

  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100 flex flex-col selection:bg-indigo-500 selection:text-white">
      {/* Navigation Header */}
      <Header
        onOpenPipeline={() => setIsPipelineOpen(true)}
        onToggleTimer={() => setIsTimerOpen(!isTimerOpen)}
        onOpenSundayReview={() => setIsSundayReviewOpen(true)}
        onOpenSupabaseSetup={() => setIsSupabaseSetupOpen(true)}
        supabaseStatus={supabaseStatus}
        selectedWeek={selectedWeek}
        onSelectWeek={setSelectedWeek}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-8 py-6 sm:py-8">
        {/* Week Mission Hero Card */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-900 via-indigo-950/40 to-slate-900 border border-indigo-500/30 p-6 sm:p-8 mb-8 shadow-2xl">
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 mb-3">
              <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
              <span>Week {selectedWeek} Mission</span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
              {currentMission.title}
            </h2>

            <p className="mt-2 text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
              <strong className="text-indigo-400">Goal: </strong>
              {currentMission.goal}
            </p>

            {/* Daily System Breakdown Badges */}
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {currentMission.dailyBreakdown.map((item, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-xl bg-slate-950/70 border border-slate-800/80 flex flex-col justify-between"
                >
                  <span className={`text-xs font-bold font-mono ${item.color}`}>
                    {item.time}
                  </span>
                  <span className="text-xs text-slate-300 mt-1 font-medium">
                    {item.task}
                  </span>
                </div>
              ))}
            </div>

            {/* DSA Rule Banner */}
            <div className="mt-4 p-3.5 rounded-xl bg-indigo-950/50 border border-indigo-500/20 text-xs sm:text-sm text-indigo-200 flex items-start gap-2.5">
              <Flame className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
              <div>
                <strong className="text-indigo-300">DSA Rule: </strong>
                {currentMission.dsaRule}
              </div>
            </div>
          </div>
        </div>

        {/* Weekly Scoreboard */}
        <Scoreboard tasks={tasks} />

        {/* Day Selector & Tabs */}
        <DaySelector
          days={currentDays}
          selectedDay={selectedDay}
          onSelectDay={setSelectedDay}
          tasks={tasks}
        />

        {/* Filter bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-slate-800/60">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-slate-400" />
            <span className="text-xs font-semibold text-slate-400">Filter Tasks:</span>
            <div className="flex items-center gap-1.5 bg-slate-900/60 p-1 rounded-lg border border-slate-800">
              <button
                onClick={() => setFilterType('all')}
                className={`px-3 py-1 rounded-md text-xs font-medium transition-colors ${
                  filterType === 'all'
                    ? 'bg-indigo-600 text-white font-semibold'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                All Tasks
              </button>
              <button
                onClick={() => setFilterType('leetcode')}
                className={`px-3 py-1 rounded-md text-xs font-medium transition-colors ${
                  filterType === 'leetcode'
                    ? 'bg-indigo-600 text-white font-semibold'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                LeetCode Only
              </button>
              <button
                onClick={() => setFilterType('incomplete')}
                className={`px-3 py-1 rounded-md text-xs font-medium transition-colors ${
                  filterType === 'incomplete'
                    ? 'bg-indigo-600 text-white font-semibold'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Incomplete Only
              </button>
              <button
                onClick={() => setFilterType('new_only')}
                className={`px-3 py-1 rounded-md text-xs font-medium transition-colors ${
                  filterType === 'new_only'
                    ? 'bg-amber-600 text-white font-semibold'
                    : 'text-slate-400 hover:text-white'
                }`}
                title="Show only problems not yet credited on LeetCode"
              >
                New Only (+1 Count)
              </button>
            </div>
          </div>

          <div className="text-xs text-slate-400">
            Showing tasks for{' '}
            <strong className="text-white">
              {selectedDay === 'ALL' ? 'Full Week' : selectedDay}
            </strong>
          </div>
        </div>

        {/* Days List */}
        <div className="space-y-10">
          {daysToRender.map((daySchedule) => {
            // Filter day's tasks
            let dayTasks = tasks.filter((t) => t.day === daySchedule.day);
            if (filterType === 'leetcode') {
              dayTasks = dayTasks.filter((t) => t.leetcodeNum);
            } else if (filterType === 'incomplete') {
              dayTasks = dayTasks.filter((t) => !t.isCompleted);
            } else if (filterType === 'new_only') {
              dayTasks = dayTasks.filter((t) => t.leetcodeNum && !t.isAlreadySolved);
            }

            const isTestDay = daySchedule.day === 'Saturday';

            return (
              <section
                key={daySchedule.day}
                className="rounded-2xl bg-slate-900/40 border border-slate-800/80 p-5 sm:p-7 shadow-lg"
              >
                {/* Day Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-4 mb-6 border-b border-slate-800">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span className="text-xl sm:text-2xl font-bold text-white">
                        {daySchedule.day}
                      </span>
                      <span className="text-sm font-semibold text-indigo-400">
                        — {daySchedule.title}
                      </span>
                      {isTestDay && (
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-rose-500/20 text-rose-400 border border-rose-500/30">
                          💀 Test Day
                        </span>
                      )}
                    </div>
                    <p className="text-xs sm:text-sm text-slate-400 mt-1">
                      {daySchedule.subtitle}
                    </p>
                  </div>

                  {/* Daily Tracks (Web Dev & Project focus) */}
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <div className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 flex items-center gap-2 text-cyan-300">
                      <Laptop className="w-3.5 h-3.5 text-cyan-400" />
                      <span>Web Dev: {daySchedule.webDevFocus}</span>
                    </div>
                    <div className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 flex items-center gap-2 text-amber-300">
                      <Briefcase className="w-3.5 h-3.5 text-amber-400" />
                      <span>Project: {daySchedule.projectFocus}</span>
                    </div>
                  </div>
                </div>

                {/* Special highlight banner if any */}
                {daySchedule.highlight && (
                  <div className="mb-5 p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs sm:text-sm text-amber-200 flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-amber-400 flex-shrink-0" />
                    <span className="font-semibold">{daySchedule.highlight}</span>
                  </div>
                )}

                {/* Task Cards Grid */}
                {dayTasks.length === 0 ? (
                  <div className="p-8 text-center text-slate-500 text-sm">
                    No tasks match the active filter.
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-3.5">
                    {dayTasks.map((task) => (
                      <TaskCard
                        key={task.id}
                        task={task}
                        onToggle={handleToggleTask}
                        onSaveNotes={handleSaveNotes}
                        onToggleAlreadySolved={handleToggleAlreadySolved}
                      />
                    ))}
                  </div>
                )}
              </section>
            );
          })}
        </div>
      </main>

      {/* Floating Focus Timer */}
      <FocusTimer
        isOpen={isTimerOpen}
        onClose={() => setIsTimerOpen(false)}
      />

      {/* Modals */}
      <PipelineModal
        isOpen={isPipelineOpen}
        onClose={() => setIsPipelineOpen(false)}
      />

      <SundayReviewModal
        isOpen={isSundayReviewOpen}
        onClose={() => setIsSundayReviewOpen(false)}
      />

      <SupabaseSetupModal
        isOpen={isSupabaseSetupOpen}
        onClose={() => setIsSupabaseSetupOpen(false)}
        status={supabaseStatus}
        onRefreshStatus={refreshSupabaseStatus}
      />

      {/* Footer */}
      <footer className="mt-16 border-t border-slate-800/80 bg-slate-950 py-8 px-4 sm:px-8 text-center text-xs text-slate-500">
        <p className="max-w-xl mx-auto leading-relaxed">
          "Stop collecting technologies. Your next level comes from depth: DSA + CS fundamentals + Web/backend + serious projects."
        </p>
        <p className="mt-2 text-slate-400">
          Built by <strong className="text-white">Shaik Yusuf John</strong> • Week 1: Linked List Mastery
        </p>
      </footer>
    </div>
  );
}

export default App;
