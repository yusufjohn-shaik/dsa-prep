import React from 'react';
import { X, ShieldAlert, Cpu, Code2, Database, Network, Binary, Layers, Terminal } from 'lucide-react';

interface PipelineModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PipelineModal: React.FC<PipelineModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl p-6 sm:p-8 text-slate-200 my-8">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Title */}
        <div className="mb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 mb-3">
            <Terminal className="w-3.5 h-3.5" />
            Core Philosophy
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            The Top-Tier SDE Pipeline
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Separating "I know 15 programming languages" from "Give me a problem, I'll figure it out."
          </p>
        </div>

        {/* The Pipeline Diagram */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {/* DSA Pillar */}
          <div className="p-5 rounded-xl bg-slate-800/60 border border-indigo-500/30 flex flex-col">
            <div className="flex items-center gap-2 text-indigo-400 font-bold text-base mb-3">
              <Binary className="w-5 h-5" />
              <span>DSA</span>
            </div>
            <ul className="space-y-2 text-xs text-slate-300 font-mono flex-1">
              <li className="p-1.5 rounded bg-slate-900/50 border border-slate-700/40 flex items-center justify-between">
                <span>Arrays & Strings</span>
                <span className="text-[10px] text-slate-400">Foundation</span>
              </li>
              <li className="p-1.5 rounded bg-indigo-950/40 border border-indigo-500/40 text-indigo-200 flex items-center justify-between font-semibold">
                <span>Linked List</span>
                <span className="text-[10px] bg-indigo-500/30 px-1.5 py-0.5 rounded text-indigo-300">Active Focus</span>
              </li>
              <li className="p-1.5 rounded bg-slate-900/50 border border-slate-700/40">Stack & Queue</li>
              <li className="p-1.5 rounded bg-slate-900/50 border border-slate-700/40">Trees & Binary Trees</li>
              <li className="p-1.5 rounded bg-slate-900/50 border border-slate-700/40">Graphs & BFS/DFS</li>
              <li className="p-1.5 rounded bg-slate-900/50 border border-slate-700/40">Dynamic Programming</li>
            </ul>
            <div className="mt-4 pt-3 border-t border-slate-700/60 text-center">
              <span className="text-xs font-semibold text-indigo-400">Problem Solving Mindset</span>
            </div>
          </div>

          {/* CS Fundamentals Pillar */}
          <div className="p-5 rounded-xl bg-slate-800/60 border border-emerald-500/30 flex flex-col">
            <div className="flex items-center gap-2 text-emerald-400 font-bold text-base mb-3">
              <Cpu className="w-5 h-5" />
              <span>CS Fundamentals</span>
            </div>
            <ul className="space-y-2 text-xs text-slate-300 font-mono flex-1">
              <li className="p-1.5 rounded bg-slate-900/50 border border-slate-700/40 flex items-center justify-between">
                <span>DBMS</span>
                <span className="text-[10px] text-slate-400">Indexes & Normalization</span>
              </li>
              <li className="p-1.5 rounded bg-slate-900/50 border border-slate-700/40">Operating Systems (OS)</li>
              <li className="p-1.5 rounded bg-slate-900/50 border border-slate-700/40">Computer Networks (CN)</li>
              <li className="p-1.5 rounded bg-slate-900/50 border border-slate-700/40">Object-Oriented (OOP)</li>
              <li className="p-1.5 rounded bg-slate-900/50 border border-slate-700/40">Computer Architecture (COA)</li>
            </ul>
            <div className="mt-4 pt-3 border-t border-slate-700/60 text-center">
              <span className="text-xs font-semibold text-emerald-400">Core Systems Knowledge</span>
            </div>
          </div>

          {/* Building Pillar */}
          <div className="p-5 rounded-xl bg-slate-800/60 border border-sky-500/30 flex flex-col">
            <div className="flex items-center gap-2 text-sky-400 font-bold text-base mb-3">
              <Code2 className="w-5 h-5" />
              <span>Building</span>
            </div>
            <ul className="space-y-2 text-xs text-slate-300 font-mono flex-1">
              <li className="p-1.5 rounded bg-slate-900/50 border border-slate-700/40">Web Development (Frontend)</li>
              <li className="p-1.5 rounded bg-slate-900/50 border border-slate-700/40">Backend & API Architecture</li>
              <li className="p-1.5 rounded bg-slate-900/50 border border-slate-700/40">Real Products & Startups</li>
              <li className="p-1.5 rounded bg-slate-900/50 border border-slate-700/40">Git & Daily GitHub Commits</li>
              <li className="p-1.5 rounded bg-slate-900/50 border border-slate-700/40">Production Deployment</li>
            </ul>
            <div className="mt-4 pt-3 border-t border-slate-700/60 text-center">
              <span className="text-xs font-semibold text-sky-400">Execution & Shipping</span>
            </div>
          </div>
        </div>

        {/* Engineering Thinking Equation */}
        <div className="p-4 rounded-xl bg-gradient-to-r from-indigo-950/40 via-purple-950/30 to-slate-900 border border-indigo-500/30 text-center mb-6">
          <span className="text-xs uppercase tracking-wider text-indigo-400 font-bold block mb-1">
            Engineering Thinking =
          </span>
          <div className="flex items-center justify-center gap-3 text-base sm:text-lg font-semibold text-white">
            <span className="text-indigo-300">Problem Solving (DSA)</span>
            <span className="text-slate-500">+</span>
            <span className="text-sky-300">Building (Projects)</span>
          </div>
        </div>

        {/* One Hard Rule Warning */}
        <div className="p-5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-200">
          <div className="flex items-center gap-2 font-bold text-amber-400 mb-2">
            <ShieldAlert className="w-5 h-5 text-amber-400" />
            <span>ONE HARD RULE: Stop Collecting Technologies</span>
          </div>
          <p className="text-sm leading-relaxed text-amber-200/90">
            You already know or are learning: <span className="font-semibold text-white">C, C++, Python, Java, DSA, Web, MERN, AI, PyTorch, TensorFlow, Flutter, etc.</span>
          </p>
          <p className="text-sm leading-relaxed mt-2 text-amber-100 font-medium">
            You do <span className="underline decoration-amber-400 font-bold text-white">NOT</span> need another technology right now. Your next level comes from <span className="text-white font-bold">depth</span>: DSA + CS fundamentals + Web/backend + serious projects. Everything else is secondary.
          </p>
        </div>

        <div className="mt-6 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition-colors shadow-lg shadow-indigo-600/30"
          >
            Understood, Let's Execute
          </button>
        </div>
      </div>
    </div>
  );
};
