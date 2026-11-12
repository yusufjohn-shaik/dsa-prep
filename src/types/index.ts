export type SessionType = 
  | 'morning_dsa'
  | 'night_lc'
  | 'class_rev'
  | 'web_dev'
  | 'project'
  | 'saturday_test'
  | 'sunday_assessment'
  | 'sunday_review';

export type Difficulty = 'Easy' | 'Medium' | 'Hard';

export interface Task {
  id: string;
  day: string;
  sessionType: SessionType;
  title: string;
  description?: string;
  isCompleted: boolean;
  notes?: string;
  durationMinutes?: number;
  leetcodeNum?: number;
  leetcodeUrl?: string;
  difficulty?: Difficulty;
  specialBadge?: string;
  reflectionPrompt?: string;
  isMemoryRecall?: boolean;
  isAlreadySolved?: boolean;
}

export interface DaySchedule {
  day: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';
  shortName: string;
  title: string;
  subtitle: string;
  highlight?: string;
  tasks: Task[];
  webDevFocus: string;
  projectFocus: string;
}

export interface WeeklyScoreboard {
  dsaHoursTarget: number;
  dsaProblemsTarget: number;
  classRevHoursTarget: number;
  webDevHoursTarget: number;
  projectHoursTarget: number;
}

export interface WeeklyReflection {
  dsaLearning: string;
  academicWeakness: string;
  webBuilt: string;
  projectUpdate: string;
  nextWeekPriority: string;
}
