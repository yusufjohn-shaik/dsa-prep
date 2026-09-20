import React, { useState } from 'react';
import { X, Copy, Check, ExternalLink, Database, Sparkles, RefreshCw } from 'lucide-react';
import { checkSupabaseConnection, SupabaseStatus } from '../lib/supabase';

interface SupabaseSetupModalProps {
  isOpen: boolean;
  onClose: () => void;
  status: SupabaseStatus;
  onRefreshStatus: () => void;
}

const SQL_SCHEMA = `-- 1. Tasks Table
CREATE TABLE IF NOT EXISTS public.tasks (
    id TEXT PRIMARY KEY,
    week_number INT DEFAULT 1,
    day TEXT NOT NULL,
    session_type TEXT NOT NULL,
    title TEXT NOT NULL,
    is_completed BOOLEAN DEFAULT FALSE,
    notes TEXT DEFAULT '',
    completed_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()),
    updated_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW())
);

-- Enable RLS
ALTER TABLE public.tasks ENABLE ROW LEVEL SECURITY;

-- Allow anonymous read and write access for personal use
CREATE POLICY "Allow public read access on tasks"
    ON public.tasks FOR SELECT TO anon, authenticated USING (true);

CREATE POLICY "Allow public insert access on tasks"
    ON public.tasks FOR INSERT TO anon, authenticated WITH CHECK (true);

CREATE POLICY "Allow public update access on tasks"
    ON public.tasks FOR UPDATE TO anon, authenticated USING (true);

CREATE POLICY "Allow public delete access on tasks"
    ON public.tasks FOR DELETE TO anon, authenticated USING (true);

-- 2. Weekly Reflections Table
CREATE TABLE IF NOT EXISTS public.reflections (
    id TEXT PRIMARY KEY,
    week_number INT DEFAULT 1,
    dsa_learning TEXT DEFAULT '',
    academic_weakness TEXT DEFAULT '',
    web_built TEXT DEFAULT '',
    project_update TEXT DEFAULT '',
    next_week_priority TEXT DEFAULT '',
    created_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()),
    updated_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW())
);

ALTER TABLE public.reflections ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access on reflections"
    ON public.reflections FOR SELECT TO anon, authenticated USING (true);

CREATE POLICY "Allow public insert/update access on reflections"
    ON public.reflections FOR ALL TO anon, authenticated USING (true);`;

export const SupabaseSetupModal: React.FC<SupabaseSetupModalProps> = ({
  isOpen,
  onClose,
  status,
  onRefreshStatus,
}) => {
  const [copied, setCopied] = useState(false);
  const [isChecking, setIsChecking] = useState(false);

  if (!isOpen) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(SQL_SCHEMA);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleCheck = async () => {
    setIsChecking(true);
    await onRefreshStatus();
    setIsChecking(false);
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
            <Database className="w-3.5 h-3.5" />
            Supabase Connection
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight flex items-center gap-3">
            Supabase Database Setup
            {status.hasTable ? (
              <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                Connected & Ready
              </span>
            ) : (
              <span className="text-xs px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/30">
                Setup Required
              </span>
            )}
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Your anon key and project URL are connected. Run the SQL script below once in your Supabase SQL Editor to enable cross-device sync.
          </p>
        </div>

        {/* Status info */}
        <div className="p-3.5 rounded-xl bg-slate-800/60 border border-slate-700/60 text-xs font-mono space-y-1.5 mb-6 text-slate-300">
          <div className="flex items-center justify-between">
            <span>Project URL:</span>
            <span className="text-indigo-400">https://hzbopydaninagltmhaww.supabase.co</span>
          </div>
          <div className="flex items-center justify-between">
            <span>Tables Status:</span>
            <span className={status.hasTable ? 'text-emerald-400 font-bold' : 'text-amber-400 font-bold'}>
              {status.hasTable ? 'Tables exist in database' : 'Tables not created yet (using local storage cache)'}
            </span>
          </div>
        </div>

        {/* Instructions */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-semibold text-slate-300">
              Quick Setup (2 Steps):
            </span>
            <div className="flex items-center gap-2">
              <a
                href="https://supabase.com/dashboard/project/hzbopydaninagltmhaww/sql"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-indigo-400 hover:text-indigo-300 flex items-center gap-1 font-medium underline underline-offset-2"
              >
                Open Supabase SQL Editor
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          <div className="relative">
            <pre className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-emerald-300/90 overflow-x-auto max-h-56 leading-relaxed">
              {SQL_SCHEMA}
            </pre>
            <button
              onClick={handleCopy}
              className="absolute top-2.5 right-2.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white border border-slate-700 flex items-center gap-1.5 transition-colors shadow-md"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? 'Copied!' : 'Copy SQL'}
            </button>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between pt-4 border-t border-slate-800">
          <p className="text-xs text-slate-400">
            Note: The app works seamlessly right now with local storage, and will automatically sync once the tables are created!
          </p>
          <div className="flex items-center gap-3">
            <button
              onClick={handleCheck}
              disabled={isChecking}
              className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-medium flex items-center gap-2 transition-colors border border-slate-700"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isChecking ? 'animate-spin' : ''}`} />
              Test Connection
            </button>
            <button
              onClick={onClose}
              className="px-5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition-colors"
            >
              Done
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
