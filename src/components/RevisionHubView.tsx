import React, { useState, useMemo } from 'react';
import {
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  RotateCcw,
  Check,
  X,
  Info,
  Sparkles,
  BookOpen
} from 'lucide-react';
import { DailyWorkflowState, QuestionStat, Topic, ViewMode } from '../types/course';
import { quizBank } from '../data/quizBank';
import { sirQuizBank } from '../data/sirQuizBank';
import { getModuleById } from '../data/modules';
import { CodeBlock } from './CodeBlock';

interface RevisionHubViewProps {
  dailyWorkflow: DailyWorkflowState;
  missedQuestions: QuestionStat[];
  masteredCount: number;
  weakModules: {
    moduleId: string;
    number: number;
    title: string;
    shortTitle: string;
    accuracy: number | null;
    topicCompletion: number;
    missedCount: number;
    completed: number;
    total: number;
  }[];
  recommendedTopic: Topic;
  examReadiness: number;
  readinessTips: string[];
  onToggleDailyTask: (key: keyof Omit<DailyWorkflowState, 'date'>) => void;
  onRecordQuestionOutcome: (payload: {
    questionId: string;
    source: 'quiz' | 'sir-quiz' | 'topic';
    moduleId: string;
    topicId?: string;
    isCorrect: boolean;
    fromRevision?: boolean;
  }) => void;
  onNavigate: (view: ViewMode, targetId?: string) => void;
}

export function RevisionHubView({
  dailyWorkflow,
  missedQuestions,
  masteredCount,
  weakModules,
  recommendedTopic,
  examReadiness,
  readinessTips,
  onToggleDailyTask,
  onRecordQuestionOutcome,
  onNavigate
}: RevisionHubViewProps) {
  const [sessionActive, setSessionActive] = useState(false);
  const [sessionIdx, setSessionIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);

  // Build revisable MCQ list from missed questionStats
  const revisionPool = useMemo(() => {
    return missedQuestions
      .map(stat => {
        if (stat.source === 'quiz') {
          const q = quizBank.find(item => item.id === stat.questionId);
          if (q) {
            return {
              id: q.id,
              source: 'quiz' as const,
              moduleId: q.moduleId,
              topicId: q.topicId,
              prompt: q.question,
              code: q.code,
              options: q.options as string[],
              correctIndex: q.correctIndex,
              explanation: q.explanation,
              consecutiveCorrect: stat.consecutiveCorrect
            };
          }
        }
        if (stat.source === 'sir-quiz') {
          const s = sirQuizBank.find(item => item.id === stat.questionId);
          if (s && s.options && s.correctIndex !== undefined) {
            return {
              id: s.id,
              source: 'sir-quiz' as const,
              moduleId: s.moduleId,
              topicId: s.topicId,
              prompt: s.prompt,
              code: s.code,
              options: s.options,
              correctIndex: s.correctIndex,
              explanation: s.detailedExplanation,
              consecutiveCorrect: stat.consecutiveCorrect
            };
          }
        }
        return null;
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);
  }, [missedQuestions]);

  const dailySteps: {
    key: keyof Omit<DailyWorkflowState, 'date'>;
    label: string;
    detail: string;
    actionLabel: string;
    view: ViewMode;
    targetId?: string;
  }[] = [
    {
      key: 'topicDone',
      label: "1. Study today's recommended topic",
      detail: recommendedTopic.title,
      actionLabel: 'Open Topic',
      view: 'topic',
      targetId: recommendedTopic.id
    },
    {
      key: 'reviewDone',
      label: '2. Review previously learned concepts',
      detail: 'Explore a flow diagram or revise flashcards',
      actionLabel: 'Visual Labs',
      view: 'visual-labs'
    },
    {
      key: 'quizDone',
      label: '3. Complete a short practice quiz',
      detail: 'Test retention with randomized MCQs',
      actionLabel: 'Start Quiz',
      view: 'quiz'
    },
    {
      key: 'challengeDone',
      label: '4. Solve one coding challenge',
      detail: 'Write real JS in the sandboxed runner',
      actionLabel: 'Challenges',
      view: 'challenges'
    },
    {
      key: 'missedDone',
      label: '5. Review incorrect answers',
      detail: `${revisionPool.length} missed question${revisionPool.length === 1 ? '' : 's'} queued`,
      actionLabel: 'Revise Below',
      view: 'revision'
    }
  ];

  const completedDailyCount = dailySteps.filter(s => dailyWorkflow[s.key]).length;
  const activeItem = revisionPool[Math.min(sessionIdx, Math.max(0, revisionPool.length - 1))];

  return (
    <div className="space-y-6 animate-view-enter">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
            Smart Revision &amp; Daily Study Plan
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Automated local study workflow tracking weak modules, missed questions, and exam readiness in your browser.
          </p>
        </div>
        <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
          {masteredCount} mastered · {missedQuestions.length} to revise · {examReadiness}% readiness
        </div>
      </div>

      {/* Honest Local-Only Automation Notice */}
      <div className="rounded-xl px-4 py-3 bg-indigo-50/70 dark:bg-indigo-500/10 border border-indigo-200/80 dark:border-indigo-500/25 flex items-start gap-2.5 text-xs text-indigo-950 dark:text-indigo-200">
        <Info className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
        <span>
          All automation runs locally inside your browser using LocalStorage—no backend server, cloud sync, or background push notifications are used. Progress updates immediately whenever you study, solve challenges, or answer questions.
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Daily Study Workflow */}
        <section className="lg:col-span-7 rounded-2xl p-6 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 space-y-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">Today&apos;s Study Workflow</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums">
                {completedDailyCount} of {dailySteps.length} daily goals completed
              </p>
            </div>
            <span className="text-sm font-bold text-indigo-600 dark:text-indigo-400 tabular-nums">
              {Math.round((completedDailyCount / dailySteps.length) * 100)}%
            </span>
          </div>

          <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-indigo-600 to-violet-500 transition-all duration-300"
              style={{ width: `${(completedDailyCount / dailySteps.length) * 100}%` }}
            />
          </div>

          <div className="divide-y divide-slate-100 dark:divide-slate-800/80">
            {dailySteps.map(step => {
              const done = dailyWorkflow[step.key];
              return (
                <div key={step.key} className="py-3.5 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onToggleDailyTask(step.key)}
                    className="flex items-start gap-3 text-left min-w-0 cursor-pointer"
                  >
                    <CheckCircle2
                      className={`w-5 h-5 mt-0.5 shrink-0 ${done ? 'text-emerald-500' : 'text-slate-300 dark:text-slate-600'}`}
                    />
                    <div className="min-w-0">
                      <div className={`text-sm font-semibold ${done ? 'line-through text-slate-400' : 'text-slate-900 dark:text-white'}`}>
                        {step.label}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 truncate">
                        {step.detail}
                      </div>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (step.key === 'missedDone') {
                        if (revisionPool.length > 0) {
                          setSessionActive(true);
                          setSessionIdx(0);
                          setPicked(null);
                        }
                      } else {
                        onNavigate(step.view, step.targetId);
                      }
                    }}
                    className="px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 dark:border-slate-700 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-500/10 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {step.actionLabel}
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        {/* Weak Topics & Readiness Guidance */}
        <section className="lg:col-span-5 space-y-5">
          <div className="rounded-2xl p-6 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 space-y-4">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4.5 h-4.5 text-amber-500" />
              <h2 className="text-base font-bold text-slate-900 dark:text-white">Weak Modules Detected</h2>
            </div>

            {weakModules.length === 0 ? (
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                No weak modules flagged yet. Complete quizzes or teacher-style exams and this panel will automatically highlight areas under 75% accuracy.
              </p>
            ) : (
              <div className="space-y-3">
                {weakModules.map(m => (
                  <div key={m.moduleId} className="p-3 rounded-xl bg-slate-50 dark:bg-[#0d1322] border border-slate-200/80 dark:border-slate-800 space-y-2">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-slate-900 dark:text-white">
                        M{m.number}: {m.shortTitle}
                      </span>
                      <span className="text-amber-600 dark:text-amber-400 font-semibold tabular-nums">
                        {m.accuracy !== null ? `${m.accuracy}% accuracy` : `${m.missedCount} missed`}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                      <span>{m.completed}/{m.total} topics done</span>
                      <button
                        type="button"
                        onClick={() => onNavigate('modules', m.moduleId)}
                        className="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
                      >
                        Revise module
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-2xl p-6 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 space-y-3">
            <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-indigo-500" />
              How to Raise Exam Readiness
            </h2>
            <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              {readinessTips.map((tip, i) => (
                <li key={i} className="flex items-start gap-2">
                  <ArrowRight className="w-3.5 h-3.5 text-indigo-500 shrink-0 mt-0.5" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>

      {/* Missed Question Revision Session */}
      <section className="rounded-2xl p-6 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Missed Question Revision Session</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Questions you miss in quizzes are queued here automatically. Answer correctly 2 times in a row to mark them mastered.
            </p>
          </div>
          {revisionPool.length > 0 && !sessionActive && (
            <button
              type="button"
              onClick={() => { setSessionActive(true); setSessionIdx(0); setPicked(null); }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Start Revision ({revisionPool.length} Qs)
            </button>
          )}
        </div>

        {revisionPool.length === 0 ? (
          <div className="p-8 rounded-xl bg-slate-50 dark:bg-[#0d1322] border border-dashed border-slate-300 dark:border-slate-700 text-center space-y-3">
            <BookOpen className="w-6 h-6 text-slate-400 mx-auto" />
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Zero missed questions waiting for revision right now.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('quiz')}
              className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold cursor-pointer"
            >
              Take a Practice Quiz
            </button>
          </div>
        ) : sessionActive && activeItem ? (
          <div className="space-y-4 p-5 rounded-xl bg-slate-50 dark:bg-[#0d1322] border border-slate-200 dark:border-slate-800">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
              <span className="tabular-nums">
                Card {Math.min(sessionIdx + 1, revisionPool.length)} of {revisionPool.length} · Module {getModuleById(activeItem.moduleId)?.number} · Streak: {activeItem.consecutiveCorrect}/2 to master
              </span>
              <button
                type="button"
                onClick={() => setSessionActive(false)}
                className="font-medium hover:text-slate-900 dark:hover:text-white cursor-pointer"
              >
                Close Session
              </button>
            </div>

            <h3 className="text-base font-bold text-slate-900 dark:text-white">{activeItem.prompt}</h3>
            {activeItem.code && <CodeBlock code={activeItem.code} label="Snippet" />}

            <div className="space-y-2">
              {activeItem.options.map((opt, idx) => {
                const answered = picked !== null;
                let cls = 'border-slate-200 dark:border-slate-700 bg-white dark:bg-[#111827] hover:border-indigo-400';
                if (answered) {
                  if (idx === activeItem.correctIndex) cls = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/35 text-emerald-800 dark:text-emerald-300 font-semibold';
                  else if (idx === picked) cls = 'border-rose-500 bg-rose-50 dark:bg-rose-950/35 text-rose-800 dark:text-rose-300';
                }
                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={answered}
                    onClick={() => {
                      setPicked(idx);
                      onRecordQuestionOutcome({
                        questionId: activeItem.id,
                        source: activeItem.source,
                        moduleId: activeItem.moduleId,
                        topicId: activeItem.topicId,
                        isCorrect: idx === activeItem.correctIndex,
                        fromRevision: true
                      });
                    }}
                    className={`w-full flex items-center justify-between gap-2 px-4 py-2.5 rounded-lg border text-left text-sm cursor-pointer disabled:cursor-default ${cls}`}
                  >
                    <span>{opt}</span>
                    {answered && idx === activeItem.correctIndex && <Check className="w-4 h-4 shrink-0" />}
                    {answered && idx === picked && idx !== activeItem.correctIndex && <X className="w-4 h-4 shrink-0" />}
                  </button>
                );
              })}
            </div>

            {picked !== null && (
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                  <strong className={picked === activeItem.correctIndex ? 'text-emerald-600' : 'text-rose-600'}>
                    {picked === activeItem.correctIndex ? 'Correct! ' : 'Try again next pass. '}
                  </strong>
                  {activeItem.explanation}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setPicked(null);
                    setSessionIdx(i => (i + 1 >= revisionPool.length ? 0 : i + 1));
                  }}
                  className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shrink-0 cursor-pointer"
                >
                  Next Revision Card
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {revisionPool.slice(0, 4).map(item => (
              <div key={item.id} className="p-4 rounded-xl bg-slate-50 dark:bg-[#0d1322] border border-slate-200/80 dark:border-slate-800 space-y-1">
                <div className="text-[11px] text-amber-600 dark:text-amber-400 font-medium tabular-nums">
                  Module {getModuleById(item.moduleId)?.number} · {item.consecutiveCorrect}/2 correct streak
                </div>
                <div className="text-sm font-medium text-slate-900 dark:text-white line-clamp-2">
                  {item.prompt}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
