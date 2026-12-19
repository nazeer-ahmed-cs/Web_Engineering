import React from 'react';
import { GraduationCap, Building2, BookOpen, Code2, ArrowRight, ExternalLink } from 'lucide-react';
import { ViewMode } from '../types/course';
import { allTopics } from '../data/modules';
import { quizBank } from '../data/quizBank';
import { codingChallenges } from '../data/codingChallenges';
import { flashcards } from '../data/flashcards';

interface AboutViewProps {
  onNavigate: (view: ViewMode) => void;
}

export function AboutView({ onNavigate }: AboutViewProps) {
  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-view-enter">
      <div className="space-y-1.5">
        <div className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
          Created by Nazeer Ahmed
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
          About the Developer
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Academic profile and project purpose for the Web Engineering (CSC-352) final examination preparation platform.
        </p>
      </div>

      {/* Developer Profile Card */}
      <section className="rounded-2xl p-7 sm:p-8 bg-gradient-to-br from-[#141c38] via-[#1b2250] to-[#311f5e] text-white border border-indigo-900/50">
        <div className="flex flex-col sm:flex-row sm:items-center gap-6">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-indigo-400 to-violet-500 text-slate-950 font-extrabold text-2xl flex items-center justify-center shrink-0 shadow-md">
            NA
          </div>
          <div className="space-y-1.5 min-w-0 flex-1">
            <div className="text-xs font-medium text-indigo-200">
              Web Engineering (CSC-352) · Final Exam Project
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Nazeer Ahmed
            </h2>
            <p className="text-sm text-slate-200/90">
              BS Computer Science · Department of Computer Science · Sukkur IBA University
            </p>
          </div>
          <a
            href="https://nazeer-ahmed-cs.github.io/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/20 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
          >
            Visit Portfolio
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </section>

      {/* Academic Information Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {[
          { icon: GraduationCap, label: 'Degree Program', value: 'BS Computer Science' },
          { icon: Building2, label: 'University', value: 'Sukkur IBA University' },
          { icon: Code2, label: 'Department', value: 'Computer Science' },
          { icon: BookOpen, label: 'Course', value: 'Web Engineering (CSC-352)' }
        ].map(item => {
          const Icon = item.icon;
          return (
            <div
              key={item.label}
              className="rounded-xl p-5 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 flex items-start gap-4"
            >
              <div className="w-10 h-10 rounded-lg bg-indigo-50 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs text-slate-500 dark:text-slate-400">{item.label}</div>
                <div className="text-base font-semibold text-slate-900 dark:text-white mt-0.5">
                  {item.value}
                </div>
              </div>
            </div>
          );
        })}
      </section>

      {/* Project Purpose */}
      <section className="rounded-2xl p-6 sm:p-7 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 space-y-4">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">Project Purpose</h2>
        <p className="text-[15px] text-slate-700 dark:text-slate-300 leading-relaxed">
          Web Engineering Mastery was built to turn passive exam revision into hands-on practice for BS Computer Science students preparing for the CSC-352 final examination. Instead of relying on static notes, every topic pairs beginner-friendly explanations and real-world examples with runnable JavaScript code, visual DOM manipulation, event propagation labs, and instant self-testing.
        </p>
        <p className="text-[15px] text-slate-700 dark:text-slate-300 leading-relaxed">
          The entire platform runs directly in the browser with progress saved locally via LocalStorage—so students can pick up where they left off, measure weak areas through mock exams, and revise confidently anytime.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
          {[
            { label: 'Syllabus Topics', value: allTopics.length },
            { label: 'MCQ Questions', value: quizBank.length },
            { label: 'Coding Challenges', value: codingChallenges.length },
            { label: 'Revision Flashcards', value: flashcards.length }
          ].map(stat => (
            <div key={stat.label}>
              <div className="text-xl font-bold text-indigo-600 dark:text-indigo-400 tabular-nums">
                {stat.value}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Actions */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <span className="text-xs text-slate-500 dark:text-slate-400">
          Created by Nazeer Ahmed · Sukkur IBA University
        </span>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onNavigate('modules')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold cursor-pointer"
          >
            Browse Modules
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('dashboard')}
            className="px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
}
