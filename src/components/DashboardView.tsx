import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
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
  RotateCcw,
  GitBranch,
  Flame,
  Award,
  Sparkles,
  AlertTriangle,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import {
  courseModules,
  getTopicById,
  midtermModules,
  midtermTopics,
  postMidtermModules,
  postMidtermTopics,
  topicsByModule
} from '../data/modules';
import { BadgeItem, ProgressState, Topic, ViewMode } from '../types/course';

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
    activeStreak: number;
    levelInfo: {
      level: number;
      title: string;
      currentXp: number;
      nextLevelXp: number;
      progressPct: number;
      isMax: boolean;
    };
    badges: BadgeItem[];
    weakModules: {
      moduleId: string;
      number: number;
      shortTitle: string;
      accuracy: number | null;
      missedCount: number;
    }[];
    recommendedTopic: Topic;
    missedQuestions: unknown[];
    readinessTips: string[];
    weeklyBars: { date: string; label: string; count: number; isToday: boolean }[];
    weeklyTotalActions: number;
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
  const prefersReduced = useReducedMotion();
  const [confirmReset, setConfirmReset] = useState(false);
  const [showMidterm, setShowMidterm] = useState(false);

  const postDone = postMidtermTopics.filter(t => progress.completedTopicIds.includes(t.id)).length;
  const postPct = postMidtermTopics.length > 0 ? Math.round((postDone / postMidtermTopics.length) * 100) : 0;
  const midDone = midtermTopics.filter(t => progress.completedTopicIds.includes(t.id)).length;
  const midPct = midtermTopics.length > 0 ? Math.round((midDone / midtermTopics.length) * 100) : 0;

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

  const maxWeekly = Math.max(1, ...stats.weeklyBars.map(d => d.count));

  return (
    <div className="space-y-7 animate-view-enter">
      {/* Hero Welcome Banner */}
      <section className="rounded-2xl bg-gradient-to-br from-[#141c38] via-[#1b2250] to-[#311f5e] text-white p-6 md:p-8 border border-indigo-900/50">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <div className="text-xs font-medium tracking-wide text-indigo-200">
              Welcome, Nazeer Ahmed! · CSC-352 Final Exam Preparation
            </div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight leading-tight">
              Welcome to Web Engineering Mastery
            </h1>
            <p className="text-sm sm:text-base text-slate-200/90 leading-relaxed max-w-xl">
              Learn visually through animated flow diagrams, live HTML/CSS/JS sandboxes, smart revision queues, teacher-style exams, and interactive concept simulators.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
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
                onClick={() => onNavigate('visual-labs')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-white font-medium text-sm border border-white/15 transition-colors cursor-pointer whitespace-nowrap"
              >
                <GitBranch className="w-4 h-4" />
                Explore Flow Diagrams
              </button>
            </div>
          </div>

          {/* Exam Readiness Ring */}
          <div className="shrink-0 flex items-center gap-5 bg-slate-950/35 border border-white/10 rounded-xl p-5">
            <div className="relative w-20 h-20">
              <svg className="w-20 h-20 -rotate-90" viewBox="0 0 80 80">
                <circle cx="40" cy="40" r="34" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="7" />
                <motion.circle
                  cx="40"
                  cy="40"
                  r="34"
                  fill="none"
                  stroke="#a78bfa"
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeDasharray={2 * Math.PI * 34}
                  initial={prefersReduced ? false : { strokeDashoffset: 2 * Math.PI * 34 }}
                  animate={{ strokeDashoffset: 2 * Math.PI * 34 * (1 - stats.examReadiness / 100) }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-lg font-bold tabular-nums">{stats.examReadiness}%</span>
              </div>
            </div>
            <div>
              <div className="text-xs text-indigo-200">Est. Preparation Indicator</div>
              <div className="text-base font-semibold mt-0.5">{readinessLabel}</div>
              <div className="text-xs text-slate-300/80 mt-1 tabular-nums">
                {stats.completedTopics}/{stats.totalTopics} topics · {stats.activeStreak}d streak
              </div>
              <div className="text-[10px] text-indigo-200/70 mt-1">
                Estimate only, not an exam prediction
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6 Core Metrics Strip */}
      <section className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
        {[
          { label: 'Total Topics', value: stats.totalTopics, sub: `${courseModules.length} modules (70/30 split)` },
          { label: 'Completed Topics', value: stats.completedTopics, sub: `${stats.topicPct}% of syllabus` },
          { label: 'Remaining Topics', value: stats.remainingTopics, sub: 'Ready to study' },
          { label: 'Avg Quiz Score', value: `${stats.avgQuizScore}%`, sub: `${progress.quizResults.length} attempt${progress.quizResults.length === 1 ? '' : 's'}` },
          { label: 'Daily Streak', value: `${stats.activeStreak}d`, sub: `${stats.levelInfo.currentXp} XP · Lv.${stats.levelInfo.level}` },
          { label: 'Overall Prep', value: `${stats.overallPreparation}%`, sub: 'Weighted progress' }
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

      {/* Gamification: XP Level + Weekly Summary + Badges */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* XP Level & Weekly Activity Chart */}
        <div className="lg:col-span-7 rounded-2xl p-6 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 flex items-center gap-1.5">
                <Flame className="w-3.5 h-3.5 text-amber-500" />
                Level {stats.levelInfo.level} · {stats.levelInfo.title}
              </div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white mt-0.5 tabular-nums">
                {stats.levelInfo.currentXp} XP Earned
              </h2>
            </div>
            <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              {stats.levelInfo.isMax
                ? 'Max level reached'
                : `${stats.levelInfo.nextLevelXp - stats.levelInfo.currentXp} XP to Lv.${stats.levelInfo.level + 1}`}
            </span>
          </div>

          <div className="h-2.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-violet-500 to-fuchsia-500"
              initial={prefersReduced ? false : { width: 0 }}
              animate={{ width: `${stats.levelInfo.progressPct}%` }}
              transition={{ duration: 0.55 }}
            />
          </div>

          {/* 7-Day Activity Bar Chart */}
          <div className="pt-2">
            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-3">
              <span>Weekly Learning Summary</span>
              <span className="tabular-nums">{stats.weeklyTotalActions} completed actions</span>
            </div>
            <div className="grid grid-cols-7 gap-2 items-end h-24">
              {stats.weeklyBars.map(bar => {
                const heightPct = bar.count === 0 ? 10 : Math.max(20, Math.round((bar.count / maxWeekly) * 100));
                return (
                  <div key={bar.date} className="flex flex-col items-center justify-end h-full gap-1.5">
                    <div className="w-full flex-1 flex items-end justify-center">
                      <div
                        title={`${bar.label}: ${bar.count} actions`}
                        className={`w-full max-w-[34px] rounded-t-md transition-all duration-300 ${
                          bar.count === 0
                            ? 'bg-slate-200/70 dark:bg-slate-800'
                            : bar.isToday
                            ? 'bg-gradient-to-t from-indigo-600 to-violet-500'
                            : 'bg-indigo-400/80 dark:bg-indigo-500/60'
                        }`}
                        style={{ height: `${heightPct}%` }}
                      />
                    </div>
                    <span className={`text-[11px] tabular-nums ${bar.isToday ? 'font-bold text-indigo-600 dark:text-indigo-400' : 'text-slate-500 dark:text-slate-400'}`}>
                      {bar.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Achievement Badges */}
        <div className="lg:col-span-5 rounded-2xl p-6 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Award className="w-4.5 h-4.5 text-amber-500" />
              Achievements
            </h2>
            <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              {stats.badges.filter(b => b.unlocked).length}/{stats.badges.length} unlocked
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            {stats.badges.map(badge => (
              <div
                key={badge.id}
                className={`p-3 rounded-xl border ${
                  badge.unlocked
                    ? 'bg-amber-50/70 dark:bg-amber-950/20 border-amber-300 dark:border-amber-700/60'
                    : 'bg-slate-50 dark:bg-[#0d1322] border-slate-200/70 dark:border-slate-800 opacity-75'
                }`}
              >
                <div className="text-xs font-bold text-slate-900 dark:text-white truncate">{badge.title}</div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-1">{badge.description}</div>
                <div className={`text-[11px] font-semibold mt-1.5 tabular-nums ${badge.unlocked ? 'text-amber-700 dark:text-amber-300' : 'text-slate-400'}`}>
                  {badge.unlocked ? 'Unlocked' : badge.progressText}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recommended Next Topic / Weak Modules + Quick Practice */}
      <section className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <div className="lg:col-span-2 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800/90 p-6 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <div className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              Recommended Next Topic
            </div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              {stats.recommendedTopic.title}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {stats.recommendedTopic.summary}
            </p>
            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <Clock className="w-3.5 h-3.5" />
              <span>{stats.recommendedTopic.estimatedMinutes} min study</span>
              <span aria-hidden="true">·</span>
              <span>{stats.missedQuestions.length} missed Qs queued</span>
            </div>

            {stats.weakModules.length > 0 && (
              <div className="p-3 rounded-xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200/80 dark:border-amber-800/50 text-xs text-amber-950 dark:text-amber-200 flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <span>
                  Focus area: <strong>M{stats.weakModules[0].number} {stats.weakModules[0].shortTitle}</strong>
                  {stats.weakModules[0].accuracy !== null ? ` (${stats.weakModules[0].accuracy}% accuracy)` : ''}.
                </span>
              </div>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => onNavigate('topic', stats.recommendedTopic.id)}
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              Open Topic
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('revision')}
              className="px-4 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer whitespace-nowrap"
            >
              Daily Plan
            </button>
          </div>
        </div>

        {/* Quick Practice */}
        <div className="lg:col-span-3 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800/90 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Quick Practice</h2>
            <span className="text-xs text-slate-500 dark:text-slate-400">Active visual &amp; exam drills</span>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('mock-exam')}
            className="w-full mb-3 flex items-center justify-between gap-4 p-4 rounded-xl border border-indigo-200 dark:border-indigo-500/35 bg-indigo-50/70 dark:bg-indigo-500/10 hover:border-indigo-400 dark:hover:border-indigo-400/70 transition-colors text-left cursor-pointer group"
          >
            <div className="flex items-center gap-3 min-w-0">
              <GraduationCap className="w-5 h-5 text-indigo-600 dark:text-indigo-400 shrink-0" />
              <div className="min-w-0">
                <div className="text-sm font-semibold text-slate-900 dark:text-slate-100 group-hover:text-indigo-700 dark:group-hover:text-indigo-300 truncate">
                  Final Exam Studio
                </div>
                <div className="text-xs text-slate-600 dark:text-slate-400 mt-0.5 truncate">
                  15 formats · 18 categories · 30% Mid / 70% Post-Mid · 97 practice questions
                </div>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
          </button>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {[
              { view: 'visual-labs' as ViewMode, label: 'Visual Flow Labs', detail: 'Diagrams & animations', icon: GitBranch },
              { view: 'quiz' as ViewMode, label: 'Start MCQ Quiz', detail: '66 exam questions', icon: HelpCircle },
              { view: 'js-playground' as ViewMode, label: 'Code Playground', detail: 'HTML / CSS / JS', icon: Code2 },
              { view: 'output-predictor' as ViewMode, label: 'Predict Output', detail: `${stats.solvedOutputs}/${stats.totalOutputs} solved`, icon: Terminal },
              { view: 'challenges' as ViewMode, label: 'Coding Challenges', detail: `${stats.completedChallenges}/${stats.totalChallenges} solved`, icon: CheckCircle2 },
              { view: 'flashcards' as ViewMode, label: 'Revise Flashcards', detail: `${stats.knownFlashcards}/${stats.totalFlashcards} known`, icon: Layers }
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

      {/* Course Modules — Prioritized 70% Post-Midterm / 30% Midterm */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              Post-Midterm Priority Modules <span className="text-sm font-semibold text-indigo-600 dark:text-indigo-400">(~70% Exam Share)</span>
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums">
              Focus here first: {postDone}/{postMidtermTopics.length} topics completed ({postPct}%). Covers JS through Promises &amp; ES6.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('modules')}
            className="text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
          >
            View all {stats.totalTopics} topics
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {postMidtermModules.map(mod => {
            const modTopics = topicsByModule[mod.id] || [];
            const done = modTopics.filter(t => progress.completedTopicIds.includes(t.id)).length;
            const pct = modTopics.length > 0 ? Math.round((done / modTopics.length) * 100) : 0;

            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => onNavigate('modules', mod.id)}
                className="flex flex-col justify-between text-left rounded-2xl p-5 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800/90 hover:border-indigo-400 dark:hover:border-indigo-500/60 transition-colors cursor-pointer group"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-2">
                    <span className="inline-flex items-center gap-1.5">
                      <BookOpen className="w-3.5 h-3.5 text-indigo-500" />
                      Module {mod.number}
                    </span>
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
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-indigo-600 to-violet-500"
                      initial={prefersReduced ? false : { width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ duration: 0.45 }}
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Collapsible Midterm Review (30% Weight) */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-5 space-y-4">
          <button
            type="button"
            onClick={() => setShowMidterm(s => !s)}
            className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
          >
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Midterm Review Modules <span className="text-xs font-semibold text-amber-600 dark:text-amber-400">(~30% Exam Share)</span>
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums">
                {midDone}/{midtermTopics.length} topics completed ({midPct}%) · Web Intro, DNS, Categories, Architecture, HTML &amp; CSS
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 dark:text-indigo-400 shrink-0">
              {showMidterm ? 'Hide' : 'Expand'}
              {showMidterm ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </span>
          </button>

          {showMidterm && (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
              {midtermModules.map(mod => {
                const modTopics = topicsByModule[mod.id] || [];
                const done = modTopics.filter(t => progress.completedTopicIds.includes(t.id)).length;
                const pct = modTopics.length > 0 ? Math.round((done / modTopics.length) * 100) : 0;

                return (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => onNavigate('modules', mod.id)}
                    className="flex flex-col justify-between text-left rounded-xl p-4 bg-slate-50/70 dark:bg-[#0d1322] border border-slate-200 dark:border-slate-800 hover:border-amber-400 dark:hover:border-amber-500/60 transition-colors cursor-pointer group"
                  >
                    <div>
                      <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-1.5">
                        <span className="font-semibold text-amber-700 dark:text-amber-300">
                          Mid M{mod.number}
                        </span>
                        <span className="tabular-nums">
                          {done}/{modTopics.length} · {pct}%
                        </span>
                      </div>
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-amber-600 dark:group-hover:text-amber-400">
                        {mod.title}
                      </h4>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 line-clamp-2">
                        {mod.description}
                      </p>
                    </div>
                    <div className="mt-3 h-1.5 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-amber-500"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Recent Activity & Exam Preparation Breakdown */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800/90 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Recent Activity</h2>
            <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              {progress.recentActivity.length} logged
            </span>
          </div>

          {progress.recentActivity.length === 0 ? (
            <div className="py-10 text-center space-y-2">
              <p className="text-sm text-slate-500 dark:text-slate-400">
                No activity recorded yet. Complete a topic, quiz, or flow diagram to start your streak.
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

        <div className="rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800/90 p-6 flex flex-col justify-between gap-5">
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

            <div className="mt-4 p-3 rounded-xl bg-slate-50 dark:bg-[#0d1322] text-xs text-slate-600 dark:text-slate-300">
              <strong className="text-slate-900 dark:text-white">Next priority: </strong>
              {stats.readinessTips[0]}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs text-slate-500 dark:text-slate-400">
              Saved automatically in your browser (LocalStorage).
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
