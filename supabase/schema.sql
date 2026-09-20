-- Supabase Schema for DSA Mastery & Daily Routine App
-- Run this in your Supabase SQL Editor: https://supabase.com/dashboard/project/hzbopydaninagltmhaww/sql

-- 1. Tasks Table (stores completion status, notes, timestamps)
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
    ON public.tasks FOR SELECT
    TO anon, authenticated
    USING (true);

CREATE POLICY "Allow public insert access on tasks"
    ON public.tasks FOR INSERT
    TO anon, authenticated
    WITH CHECK (true);

CREATE POLICY "Allow public update access on tasks"
    ON public.tasks FOR UPDATE
    TO anon, authenticated
    USING (true);

CREATE POLICY "Allow public delete access on tasks"
    ON public.tasks FOR DELETE
    TO anon, authenticated
    USING (true);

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
    ON public.reflections FOR SELECT
    TO anon, authenticated
    USING (true);

CREATE POLICY "Allow public insert/update access on reflections"
    ON public.reflections FOR ALL
    TO anon, authenticated
    USING (true);
