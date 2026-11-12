import { createClient } from '@supabase/supabase-js';
import { Task, WeeklyReflection } from '../types';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://hzbopydaninagltmhaww.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imh6Ym9weWRhbmluYWdsdG1oYXd3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODk5MDc3OTEsImV4cCI6MjEwNTQ4Mzc5MX0.wMiEbu9ZZd7WgtoArb3rOUMkvxht8FpFUwloIBh2z38';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

const LOCAL_STORAGE_TASKS_KEY = 'dsa_prep_tasks_week_1';
const LOCAL_STORAGE_REFLECTION_KEY = 'dsa_prep_reflection_week_1';

export interface SupabaseStatus {
  isConnected: boolean;
  hasTable: boolean;
  errorMessage?: string;
}

/**
 * Check Supabase connectivity and table existence
 */
export async function checkSupabaseConnection(): Promise<SupabaseStatus> {
  try {
    const { error } = await supabase.from('tasks').select('id').limit(1);
    if (error) {
      if (error.code === '42P01') {
        // Table doesn't exist yet
        return { isConnected: true, hasTable: false, errorMessage: 'Table "tasks" does not exist yet.' };
      }
      return { isConnected: false, hasTable: false, errorMessage: error.message };
    }
    return { isConnected: true, hasTable: true };
  } catch (err: unknown) {
    return { 
      isConnected: false, 
      hasTable: false, 
      errorMessage: err instanceof Error ? err.message : 'Unknown connection error' 
    };
  }
}

/**
 * Load tasks from Supabase, falling back to LocalStorage
 */
export async function fetchTasksFromStorage(initialTasks: Task[], weekNumber: number = 1): Promise<Task[]> {
  const storageKey = `dsa_prep_tasks_week_${weekNumber}`;
  const localSaved = localStorage.getItem(storageKey);
  let baseTasks = initialTasks;

  if (localSaved) {
    try {
      const parsed = JSON.parse(localSaved);
      baseTasks = initialTasks.map(t => {
        const found = parsed[t.id];
        return found ? { 
          ...t, 
          isCompleted: found.isCompleted, 
          notes: found.notes || '',
          isAlreadySolved: found.isAlreadySolved !== undefined ? found.isAlreadySolved : t.isAlreadySolved
        } : t;
      });
    } catch (e) {
      console.error('Error parsing localStorage tasks', e);
    }
  }

  try {
    const { data, error } = await supabase
      .from('tasks')
      .select('*')
      .eq('week_number', weekNumber);

    if (!error && data && data.length > 0) {
      const dbMap = new Map<string, { is_completed: boolean; notes: string }>(
        data.map((row) => [row.id, { is_completed: row.is_completed, notes: row.notes }])
      );

      const merged = baseTasks.map((t) => {
        const dbEntry = dbMap.get(t.id);
        if (dbEntry) {
          return {
            ...t,
            isCompleted: dbEntry.is_completed,
            notes: dbEntry.notes ?? t.notes,
          };
        }
        return t;
      });

      // Update localStorage with Supabase truth
      const saveObj: Record<string, { isCompleted: boolean; notes?: string }> = {};
      merged.forEach(t => {
        saveObj[t.id] = { isCompleted: t.isCompleted, notes: t.notes };
      });
      localStorage.setItem(storageKey, JSON.stringify(saveObj));

      return merged;
    }
  } catch (err) {
    console.warn('Supabase fetch failed, continuing with local storage:', err);
  }

  return baseTasks;
}

/**
 * Upsert task state in both Supabase and LocalStorage
 */
export async function updateTaskInStorage(task: Task, weekNumber: number = 1): Promise<void> {
  const storageKey = `dsa_prep_tasks_week_${weekNumber}`;
  // Always update local storage first for snappy UI
  try {
    const localSaved = localStorage.getItem(storageKey);
    const parsed = localSaved ? JSON.parse(localSaved) : {};
    parsed[task.id] = { 
      isCompleted: task.isCompleted, 
      notes: task.notes || '',
      isAlreadySolved: task.isAlreadySolved
    };
    localStorage.setItem(storageKey, JSON.stringify(parsed));
  } catch (e) {
    console.error('Failed to write to local storage', e);
  }

  // Then update Supabase
  try {
    const { error } = await supabase.from('tasks').upsert(
      {
        id: task.id,
        week_number: weekNumber,
        day: task.day,
        session_type: task.sessionType,
        title: task.title,
        is_completed: task.isCompleted,
        notes: task.notes || '',
        completed_at: task.isCompleted ? new Date().toISOString() : null,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'id' }
    );
    if (error) {
      console.warn('Supabase upsert warning:', error.message);
    }
  } catch (err) {
    console.warn('Supabase offline or table missing:', err);
  }
}

/**
 * Load weekly reflection
 */
export async function fetchReflection(): Promise<WeeklyReflection> {
  const defaultReflection: WeeklyReflection = {
    dsaLearning: '',
    academicWeakness: '',
    webBuilt: '',
    projectUpdate: '',
    nextWeekPriority: '',
  };

  const local = localStorage.getItem(LOCAL_STORAGE_REFLECTION_KEY);
  if (local) {
    try {
      return { ...defaultReflection, ...JSON.parse(local) };
    } catch {
      // ignore
    }
  }

  try {
    const { data, error } = await supabase
      .from('reflections')
      .select('*')
      .eq('week_number', 1)
      .single();

    if (!error && data) {
      const res: WeeklyReflection = {
        dsaLearning: data.dsa_learning || '',
        academicWeakness: data.academic_weakness || '',
        webBuilt: data.web_built || '',
        projectUpdate: data.project_update || '',
        nextWeekPriority: data.next_week_priority || '',
      };
      localStorage.setItem(LOCAL_STORAGE_REFLECTION_KEY, JSON.stringify(res));
      return res;
    }
  } catch (err) {
    console.warn('Supabase reflection fetch failed:', err);
  }

  return defaultReflection;
}

/**
 * Save weekly reflection
 */
export async function saveReflection(reflection: WeeklyReflection): Promise<void> {
  localStorage.setItem(LOCAL_STORAGE_REFLECTION_KEY, JSON.stringify(reflection));

  try {
    await supabase.from('reflections').upsert(
      {
        id: 'week-1-reflection',
        week_number: 1,
        dsa_learning: reflection.dsaLearning,
        academic_weakness: reflection.academicWeakness,
        web_built: reflection.webBuilt,
        project_update: reflection.projectUpdate,
        next_week_priority: reflection.nextWeekPriority,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'id' }
    );
  } catch (err) {
    console.warn('Supabase reflection save warning:', err);
  }
}
