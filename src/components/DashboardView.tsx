import React, { useState } from 'react';
import {
  ArrowRight,
  HelpCircle,
  Code2,
  Terminal,
  GraduationCap,
  Layers,
  CheckCircle2,
  Clock,
  BookOpen,
  RotateCcw
} from 'lucide-react';
import { courseModules, getTopicById, topicsByModule } from '../data/modules';
import { ProgressState, ViewMode } from '../types/course';

interface DashboardViewProps {
  progress: ProgressState;
  stats: {
    totalTopics: number;
    completedTopics: number;
    remainingTopics: number;
    topicPct: number;
    avgQuizScore: number;
    completedChallenges: number;
    totalChallenges: number;
    challengePct: number;
    knownFlashcards: number;
    totalFlashcards: number;
    solvedOutputs: number;
    totalOutputs: number;
    overallPreparation: number;
    examReadiness: number;
    bestExamPct: number;
  };
  onNavigate: (view: ViewMode, targetId?: string) => void;
  onResetProgress: () => void;
}

export function DashboardView({
  progress,
  stats,
  onNavigate,
  onResetProgress
}: DashboardViewProps) {
  const [confirmReset, setConfirmReset] = useState(false);

  const lastTopic = progress.lastVisitedTopicId
    ? getTopicById(progress.lastVisitedTopicId)
    : getTopicById('m1-intro-js');

  const readinessLabel =
    stats.examReadiness >= 80
      ? 'Exam Ready'
      : stats.examReadiness >= 50
      ? 'Making Strong Progress'
      : stats.examReadiness > 0
      ? 'Building Foundations'
      : 'Just Getting Started';

  const readinessColor =
    stats.examReadiness >= 80
      ? 'text-emerald-600 dark:text-emerald-400'
      : stats.examReadiness >= 50
      ? 'text-indigo-600 dark:text-indigo-400'
      : 'text-amber-600 dark:text-amber-400';

  const formatTime = (ts: number) => {
    const diff = Math.floor((Date.now() - ts) / 60000);
    if (diff < 1) return 'Just now';
    if (diff < 60) return `${diff}m ago`;
    const hours = Math.floor(diff / 60);
    if (hours < 24) return `${hours}h ago`;
    return `${Math.floor(hours / 24)}d ago`;
  };

  return (
    <div className="space-y-8 animate-view-enter">
      {/* Hero Welcome Banner */}
      <section className="rounded-2xl bg-gradient-to-br from-[#141c38] via-[#1b2250] to-[#311f5e] text-white p-7 md:p-9 border border-indigo-900/50">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <div className="text-xs font-medium tracking-wide text-indigo-200">
              Welcome, Nazeer Ahmed! · CSC-352 Final Exam Preparation
            </div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight leading-tight">
              Welcome to Web Engineering Mastery
            </h1>
            <p className="text-sm sm:text-base text-slate-200/90 leading-relaxed max-w-xl">
              Master all 6 syllabus modules through concise lessons, live JavaScript and DOM sandboxes, exam-style MCQs, output prediction drills, coding challenges, and timed mock exams.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('topic', lastTopic?.id || 'm1-intro-js')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white text-slate-900 font-semibold text-sm hover:bg-indigo-50 transition-colors cursor-pointer whitespace-nowrap"
              >
                {progress.lastVisitedTopicId ? 'Continue Learning' : 'Start Module 1'}
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('mock-exam')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-white font-medium text-sm border border-white/15 transition-colors cursor-pointer whitespace-nowrap"
              >
                <GraduationCap className="w-4 h-4" />
                Take Mock Exam
              </button>
            </div>
          </div>

          {/* Exam Readiness Ring */}
          <div className="shrink-0 flex items-center gap-5 bg-slate-950/35 border border-white/10 rounded-xl p-5">
            <div className="relative w-20 h-20">
              <svg className="w-20 h-20 -rotate-90" viewBox="0 0 80 80">
                <circle
                  cx="40"
                  cy="40"
                  r="34"
                  fill="none"
                  stroke="rgba(255,255,255,0.12)"
                  strokeWidth="7"
                />
                <circle
                  cx="40"
                  cy="40"
                  r="34"
                  fill="none"
                  stroke="#a78bfa"
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeDasharray={2 * Math.PI * 34}
                  strokeDashoffset={2 * Math.PI * 34 * (1 - stats.examReadiness / 100)}
                  className="transition-all duration-500"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-lg font-bold tabular-nums">{stats.examReadiness}%</span>
              </div>
            </div>
            <div>
              <div className="text-xs text-indigo-200">Exam Readiness</div>
              <div className="text-base font-semibold mt-0.5">{readinessLabel}</div>
              <div className="text-xs text-slate-300/80 mt-1 tabular-nums">
                {stats.completedTopics}/{stats.totalTopics} topics done
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6 Key Metrics Strip */}
      <section className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
        {[
          { label: 'Total Topics', value: stats.totalTopics, sub: '6 syllabus modules' },
          { label: 'Completed Topics', value: stats.completedTopics, sub: `${stats.topicPct}% of syllabus` },
          { label: 'Remaining Topics', value: stats.remainingTopics, sub: 'Ready to study' },
          { label: 'Avg Quiz Score', value: `${stats.avgQuizScore}%`, sub: `${progress.quizResults.length} attempt${progress.quizResults.length === 1 ? '' : 's'}` },
          { label: 'Challenges Solved', value: `${stats.completedChallenges}/${stats.totalChallenges}`, sub: `${stats.challengePct}% complete` },
          { label: 'Overall Preparation', value: `${stats.overallPreparation}%`, sub: 'Weighted progress' }
        ].map(kpi => (
          <div
            key={kpi.label}
            className="rounded-xl p-4 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800/90"
          >
            <div className="text-xs text-slate-500 dark:text-slate-400 truncate">{kpi.label}</div>
            <div className="text-2xl font-bold text-slate-900 dark:text-white mt-1.5 tabular-nums">
              {kpi.value}
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400 mt-1 tabular-nums truncate">
              {kpi.sub}
            </div>
          </div>
        ))}
      </section>

      {/* Continue Learning + Quick Practice */}
      <section className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* A. Continue Learning */}
        <div className="lg:col-span-2 rounded-xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800/90 p-6 flex flex-col justify-between gap-4">
          <div className="space-y-2">
            <div className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
              Continue Learning
            </div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              {lastTopic?.title}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {lastTopic?.summary}
            </p>
            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 pt-1">
              <Clock className="w-3.5 h-3.5" />
              <span>{lastTopic?.estimatedMinutes ?? 8} min study</span>
              <span aria-hidden="true">·</span>
              <span>
                {lastTopic && progress.completedTopicIds.includes(lastTopic.id) ? 'Completed' : 'In progress'}
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => lastTopic && onNavigate('topic', lastTopic.id)}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            Open Topic
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* C. Quick Practice */}
        <div className="lg:col-span-3 rounded-xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800/90 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Quick Practice</h2>
            <span className="text-xs text-slate-500 dark:text-slate-400">Jump straight into active drills</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {[
              { view: 'quiz' as ViewMode, label: 'Start MCQ Quiz', detail: '66 exam questions', icon: HelpCircle },
              { view: 'js-playground' as ViewMode, label: 'Practice JavaScript', detail: 'Live sandbox runner', icon: Code2 },
              { view: 'output-predictor' as ViewMode, label: 'Predict Output', detail: `${stats.solvedOutputs}/${stats.totalOutputs} solved`, icon: Terminal },
              { view: 'mock-exam' as ViewMode, label: 'Start Mock Exam', detail: 'Timed simulator', icon: GraduationCap },
              { view: 'flashcards' as ViewMode, label: 'Revise Flashcards', detail: `${stats.knownFlashcards}/${stats.totalFlashcards} known`, icon: Layers },
              { view: 'dom-playground' as ViewMode, label: 'DOM Playground', detail: 'Visual manipulation', icon: BookOpen }
            ].map(action => {
              const Icon = action.icon;
              return (
                <button
                  key={action.view}
                  type="button"
                  onClick={() => onNavigate(action.view)}
                  className="flex flex-col items-start gap-2 p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0d1322] hover:border-indigo-400 dark:hover:border-indigo-500/60 hover:bg-indigo-50/40 dark:hover:bg-indigo-500/10 transition-colors text-left cursor-pointer group"
                >
                  <Icon className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                  <div>
                    <div className="text-sm font-semibold text-slate-900 dark:text-slate-100 group-hover:text-indigo-700 dark:group-hover:text-indigo-300">
                      {action.label}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums">
                      {action.detail}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* B. Course Modules */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">Course Modules</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
              Complete all 6 CSC-352 syllabus modules in order or focus on weak areas.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('modules')}
            className="text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
          >
            View all topics
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {courseModules.map(mod => {
            const modTopics = topicsByModule[mod.id] || [];
            const done = modTopics.filter(t => progress.completedTopicIds.includes(t.id)).length;
            const pct = modTopics.length > 0 ? Math.round((done / modTopics.length) * 100) : 0;

            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => onNavigate('modules', mod.id)}
                className="flex flex-col justify-between text-left rounded-xl p-5 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800/90 hover:border-indigo-400 dark:hover:border-indigo-500/60 transition-colors cursor-pointer group"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-2">
                    <span>Module {mod.number}</span>
                    <span className="tabular-nums">
                      {done}/{modTopics.length} topics · {pct}%
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    {mod.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">
                    {mod.description}
                  </p>
                </div>

                <div className="mt-5">
                  <div className="h-2 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-indigo-600 to-violet-500 transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* D. Recent Activity & E. Exam Preparation Breakdown */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <div className="rounded-xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800/90 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Recent Activity</h2>
            <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              {progress.recentActivity.length} logged
            </span>
          </div>

          {progress.recentActivity.length === 0 ? (
            <div className="py-10 text-center space-y-2">
              <p className="text-sm text-slate-500 dark:text-slate-400">
                No activity recorded yet. Complete a topic, quiz, or coding challenge to build your study log.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('topic', 'm1-intro-js')}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
              >
                Start with Introduction to JavaScript
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <div className="divide-y divide-slate-100 dark:divide-slate-800/80">
              {progress.recentActivity.slice(0, 6).map(item => (
                <div key={item.id} className="py-3 flex items-start justify-between gap-3">
                  <div className="flex items-start gap-2.5 min-w-0">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                    <div className="min-w-0">
                      <div className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">
                        {item.title}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 truncate">
                        {item.detail}
                      </div>
                    </div>
                  </div>
                  <span className="text-xs text-slate-400 dark:text-slate-500 shrink-0 tabular-nums">
                    {formatTime(item.timestamp)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Exam Preparation Breakdown */}
        <div className="rounded-xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800/90 p-6 flex flex-col justify-between gap-5">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">Exam Preparation</h2>
              <span className={`text-sm font-semibold ${readinessColor}`}>
                {readinessLabel}
              </span>
            </div>

            <div className="space-y-4">
              {[
                { label: 'Syllabus Topics Completed', pct: stats.topicPct, meta: `${stats.completedTopics}/${stats.totalTopics}` },
                { label: 'Average MCQ Quiz Score', pct: stats.avgQuizScore, meta: `${progress.quizResults.length} taken` },
                { label: 'Coding Challenges Solved', pct: stats.challengePct, meta: `${stats.completedChallenges}/${stats.totalChallenges}` },
                { label: 'Flashcards Marked Known', pct: stats.totalFlashcards ? Math.round((stats.knownFlashcards / stats.totalFlashcards) * 100) : 0, meta: `${stats.knownFlashcards}/${stats.totalFlashcards}` },
                { label: 'Best Mock Final Exam', pct: stats.bestExamPct, meta: `${progress.examHistory.length} attempt${progress.examHistory.length === 1 ? '' : 's'}` }
              ].map(row => (
                <div key={row.label} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-slate-700 dark:text-slate-300">{row.label}</span>
                    <span className="text-slate-500 dark:text-slate-400 tabular-nums">
                      {row.meta} · {row.pct}%
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-indigo-600 dark:bg-violet-500 transition-all duration-300"
                      style={{ width: `${row.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs text-slate-500 dark:text-slate-400">
              All progress is saved automatically in your browser.
            </span>
            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-rose-600 dark:text-slate-400 dark:hover:text-rose-400 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset Progress
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onResetProgress();
                    setConfirmReset(false);
                  }}
                  className="px-2.5 py-1 text-xs font-semibold bg-rose-600 hover:bg-rose-700 text-white rounded-md cursor-pointer"
                >
                  Confirm Reset
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="px-2.5 py-1 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
