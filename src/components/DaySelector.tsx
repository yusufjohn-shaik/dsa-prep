import React from 'react';
import { DaySchedule, Task } from '../types';
import { Skull, Calendar, CheckCircle2 } from 'lucide-react';

interface DaySelectorProps {
  days: DaySchedule[];
  selectedDay: string; // 'ALL' or Day name
  onSelectDay: (day: string) => void;
  tasks: Task[];
}

export const DaySelector: React.FC<DaySelectorProps> = ({
  days,
  selectedDay,
  onSelectDay,
  tasks,
}) => {
  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
          Weekly Roadmap
        </span>
        <button
          onClick={() => onSelectDay('ALL')}
          className={`text-xs px-3 py-1 rounded-lg border transition-all ${
            selectedDay === 'ALL'
              ? 'bg-indigo-600 text-white border-indigo-500 font-semibold'
              : 'bg-slate-900/60 text-slate-400 border-slate-800 hover:text-slate-200'
          }`}
        >
          View Full Week
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
        {days.map((d) => {
          const isSelected = selectedDay === d.day;
          const dayTasks = tasks.filter((t) => t.day === d.day);
          const completedCount = dayTasks.filter((t) => t.isCompleted).length;
          const isComplete = dayTasks.length > 0 && completedCount === dayTasks.length;
          const isTestDay = d.day === 'Saturday';

          return (
            <button
              key={d.day}
              onClick={() => onSelectDay(d.day)}
              className={`p-3 rounded-xl text-left border transition-all relative overflow-hidden flex flex-col justify-between ${
                isSelected
                  ? 'bg-indigo-950/40 border-indigo-500/80 shadow-lg shadow-indigo-500/10'
                  : 'bg-slate-900/60 border-slate-800/80 hover:bg-slate-800/60 hover:border-slate-700'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className={`text-xs font-bold ${
                    isSelected ? 'text-indigo-300' : isTestDay ? 'text-rose-400' : 'text-slate-200'
                  }`}>
                    {d.shortName}
                  </span>

                  {isTestDay ? (
                    <Skull className="w-3.5 h-3.5 text-rose-400" />
                  ) : isComplete ? (
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <span className="text-[10px] font-mono text-slate-500">
                      {completedCount}/{dayTasks.length}
                    </span>
                  )}
                </div>

                <div className="text-xs font-semibold text-white truncate">
                  {d.title}
                </div>
              </div>

              <div className="mt-2 text-[10px] text-slate-400 truncate">
                {d.subtitle}
              </div>

              {/* Progress bar inside tab */}
              <div className="mt-2.5 w-full bg-slate-800 h-1 rounded-full overflow-hidden">
                <div
                  className={`h-full transition-all duration-300 ${
                    isTestDay ? 'bg-rose-500' : 'bg-indigo-500'
                  }`}
                  style={{
                    width: `${dayTasks.length > 0 ? (completedCount / dayTasks.length) * 100 : 0}%`,
                  }}
                />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
