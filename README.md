# 🚀 DSA Mastery Hub — Week 1: Linked List

A sleek, study-friendly daily timetable and task management web application designed for mastering Data Structures & Algorithms, maintaining consistent CS fundamentals revision, and shipping daily progress on Web Development and Startups.

---

## 🎯 Week 1 Mission: Linked List → Mastered
> **Goal:** Not *"I watched a linked-list tutorial"* — see a problem and immediately think pointers, traversal, modification, cycles, edge cases.

### Daily 3.5-Hour System:
- **Morning (1 hr):** DSA Learning (concept + dry runs)
- **Night (1 hr):** Class Revision (20m understand + 20m notes + 20m recall)
- **Night (30 min):** Web Development (build, not tutorial-watching)
- **Night (30 min):** Project / Startup (push ONE active project forward)

### 📌 DSA Rule:
> **Morning = Learn → Night/Evening = Practice on the same topic.**  
> If morning is Linked List, you are not solving random tree/DP problems at night.

---

## ⚡ Features
- 🧠 **Study-Friendly Dark Mode UI**: Built for long focus sessions with distraction-free typography and deep slate/indigo aesthetics.
- ⏱️ **Integrated Deep Work Timer**: Quick presets for 60m (DSA/Class Revision), 30m (Web Dev/Project), 20m (Active Recall), and 5m (Breaks) with Web Audio sound alerts.
- 🔗 **LeetCode Quick Launcher**: Direct links to all curated problems with difficulty badges (Easy, Medium, Hard) and deep understanding prompts (e.g. Floyd's cycle math).
- 📝 **Dry Run & Notes Scratchpad**: Expandable personal scratchpad for every problem and task, auto-saved for review.
- 💀 **Saturday Test Day Protocol**: Dedicated memory recall checklist and timed test suite with zero help/tutorials.
- 📊 **Weekly Scoreboard**: Live tracking of target vs actual hours for DSA, Class Revision, Web Dev, and Projects.
- 🏆 **The Top-Tier SDE Pipeline**: Interactive architecture diagram and the *"One Hard Rule: Stop Collecting Technologies"*.
- ☁️ **Supabase Sync**: Persistent cross-device sync with instant fallback to local storage cache.

---

## 🛠️ Tech Stack
- **Framework:** [React 18](https://react.dev/) + [Vite](https://vite.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Backend / Database:** [Supabase](https://supabase.com/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Celebration Effects:** [canvas-confetti](https://www.npmjs.com/package/canvas-confetti)
- **Deployment:** [Vercel](https://vercel.com/)

---

## 🗄️ Supabase Setup (Optional for Sync)
Run this in your [Supabase SQL Editor](https://supabase.com/dashboard/project/hzbopydaninagltmhaww/sql):

```sql
-- 1. Tasks Table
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

ALTER TABLE public.tasks ENABLE ROW LEVEL SECURITY;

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
    ON public.reflections FOR ALL TO anon, authenticated USING (true);
```

---

## 🚀 Local Development

```bash
# 1. Clone repository
git clone https://github.com/yusufjohn-shaik/dsa-prep.git
cd dsa-prep

# 2. Install dependencies
npm install

# 3. Start local development server
npm run dev
```

---

## 🌐 Deploy to Vercel

1. Push your code to GitHub:
   ```bash
   git push -u origin main
   ```
2. Go to [Vercel Dashboard](https://vercel.com/new).
3. Import the `yusufjohn-shaik/dsa-prep` repository.
4. Add the following Environment Variables in the Vercel project settings:
   - `VITE_SUPABASE_URL`: `https://hzbopydaninagltmhaww.supabase.co`
   - `VITE_SUPABASE_ANON_KEY`: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`
5. Click **Deploy**. Vercel will detect Vite and deploy in seconds!
