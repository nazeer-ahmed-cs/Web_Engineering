import React, { useState, useMemo } from 'react';
import { Check, X, RotateCcw, ArrowRight, Eye } from 'lucide-react';
import { quizBank } from '../data/quizBank';
import { postMidtermModules, getModuleById } from '../data/modules';
import { Difficulty, QuizQuestion, QuizResult } from '../types/course';
import { CodeBlock } from './CodeBlock';

interface QuizViewProps {
  quizHistory: QuizResult[];
  onRecordResult: (result: Omit<QuizResult, 'id' | 'timestamp'>) => void;
  onRecordQuestionOutcome?: (payload: {
    questionId: string;
    source: 'quiz';
    moduleId: string;
    topicId?: string;
    isCorrect: boolean;
  }) => void;
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function QuizView({ quizHistory, onRecordResult, onRecordQuestionOutcome }: QuizViewProps) {
  const [selectedModule, setSelectedModule] = useState<string>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<'all' | Difficulty>('all');
  const [questionCount, setQuestionCount] = useState<number>(10);

  const [sessionQuestions, setSessionQuestions] = useState<QuizQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [finished, setFinished] = useState(false);
  const [reviewIncorrectOnly, setReviewIncorrectOnly] = useState(false);

  const pool = useMemo(() => {
    return quizBank.filter(q => {
      if (selectedModule !== 'all' && q.moduleId !== selectedModule) return false;
      if (selectedDifficulty !== 'all' && q.difficulty !== selectedDifficulty) return false;
      return true;
    });
  }, [selectedModule, selectedDifficulty]);

  const startQuiz = () => {
    const chosen = shuffle(pool).slice(0, Math.min(questionCount, pool.length));
    setSessionQuestions(chosen);
    setCurrentIdx(0);
    setAnswers({});
    setFinished(false);
    setReviewIncorrectOnly(false);
  };

  const handleSelectOption = (q: QuizQuestion, optIdx: number) => {
    if (answers[q.id] !== undefined) return;
    setAnswers(prev => ({ ...prev, [q.id]: optIdx }));
    onRecordQuestionOutcome?.({
      questionId: q.id,
      source: 'quiz',
      moduleId: q.moduleId,
      topicId: q.topicId,
      isCorrect: optIdx === q.correctIndex
    });
  };

  const handleFinish = () => {
    const correct = sessionQuestions.filter(q => answers[q.id] === q.correctIndex).length;
    const total = sessionQuestions.length;
    const percentage = total > 0 ? Math.round((correct / total) * 100) : 0;
    const mod = getModuleById(selectedModule);
    onRecordResult({
      label: selectedModule === 'all' ? 'All Modules Quiz' : `${mod?.shortTitle ?? 'Module'} Quiz`,
      moduleId: selectedModule,
      score: correct,
      total,
      percentage
    });
    setFinished(true);
  };

  // Setup Screen
  if (sessionQuestions.length === 0) {
    return (
      <div className="max-w-4xl mx-auto space-y-6 animate-view-enter">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
            MCQ Quiz System
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Practice {quizBank.length} unique conceptual, code, output, and error-identification questions across the 6 post-midterm CSC-352 modules.
          </p>
        </div>

        <div className="rounded-2xl p-6 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 space-y-6">
          <div className="space-y-2">
            <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">Select Module</div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setSelectedModule('all')}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg border cursor-pointer ${
                  selectedModule === 'all'
                    ? 'bg-indigo-600 text-white border-indigo-600'
                    : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                All Modules (66)
              </button>
              {postMidtermModules.map(m => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setSelectedModule(m.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg border cursor-pointer ${
                    selectedModule === m.id
                      ? 'bg-indigo-600 text-white border-indigo-600'
                      : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  M{m.number}: {m.shortTitle}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">Difficulty</div>
              <div className="flex gap-2">
                {(['all', 'Easy', 'Medium', 'Hard'] as const).map(d => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setSelectedDifficulty(d)}
                    className={`flex-1 py-2 text-xs font-medium rounded-lg border capitalize cursor-pointer ${
                      selectedDifficulty === d
                        ? 'bg-indigo-600 text-white border-indigo-600'
                        : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">Number of Questions</div>
              <div className="flex gap-2">
                {[5, 10, 15, 20].map(cnt => (
                  <button
                    key={cnt}
                    type="button"
                    onClick={() => setQuestionCount(cnt)}
                    className={`flex-1 py-2 text-xs font-medium rounded-lg border tabular-nums cursor-pointer ${
                      questionCount === cnt
                        ? 'bg-indigo-600 text-white border-indigo-600'
                        : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    {cnt}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
            <span className="text-sm text-slate-600 dark:text-slate-400 tabular-nums">
              {pool.length} matching question{pool.length === 1 ? '' : 's'} available
            </span>
            <button
              type="button"
              disabled={pool.length === 0}
              onClick={startQuiz}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold disabled:opacity-40 cursor-pointer"
            >
              Start Randomized Quiz
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Recent Quiz Scores */}
        {quizHistory.length > 0 && (
          <div className="rounded-xl p-5 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white mb-3">Recent Quiz Attempts</h2>
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {quizHistory.slice(0, 5).map(r => (
                <div key={r.id} className="py-2.5 flex items-center justify-between text-sm">
                  <span className="text-slate-700 dark:text-slate-200">{r.label}</span>
                  <span className="font-semibold tabular-nums text-indigo-600 dark:text-indigo-400">
                    {r.score}/{r.total} · {r.percentage}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  // Results Screen
  if (finished) {
    const correctCount = sessionQuestions.filter(q => answers[q.id] === q.correctIndex).length;
    const total = sessionQuestions.length;
    const pct = total > 0 ? Math.round((correctCount / total) * 100) : 0;
    const reviewItems = reviewIncorrectOnly
      ? sessionQuestions.filter(q => answers[q.id] !== q.correctIndex)
      : sessionQuestions;

    return (
      <div className="max-w-4xl mx-auto space-y-6 animate-view-enter">
        <div className="rounded-2xl p-7 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <div className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">Quiz Complete</div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white tabular-nums">
              {correctCount}/{total} Correct ({pct}%)
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {pct >= 80
                ? 'Excellent mastery! Keep testing harder modules.'
                : pct >= 50
                ? 'Good progress — review the missed explanations below.'
                : 'Revisit the lesson notes for these topics and try again.'}
            </p>
          </div>
          <div className="flex flex-wrap gap-2 shrink-0">
            <button
              type="button"
              onClick={startQuiz}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              Retake Quiz
            </button>
            <button
              type="button"
              onClick={() => setSessionQuestions([])}
              className="px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              New Setup
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">Answer Review</h2>
          <button
            type="button"
            onClick={() => setReviewIncorrectOnly(v => !v)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" />
            {reviewIncorrectOnly ? 'Show All Questions' : 'Review Incorrect Only'}
          </button>
        </div>

        <div className="space-y-4">
          {reviewItems.length === 0 ? (
            <div className="p-8 text-center rounded-xl bg-emerald-50 dark:bg-emerald-950/25 border border-emerald-200 dark:border-emerald-800 text-sm text-emerald-800 dark:text-emerald-300">
              Perfect score! Zero incorrect answers to review.
            </div>
          ) : (
            reviewItems.map((q, idx) => {
              const userAns = answers[q.id];
              const ok = userAns === q.correctIndex;
              return (
                <div
                  key={q.id}
                  className="rounded-xl p-5 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span>Question {idx + 1} · {q.category} · {q.difficulty}</span>
                    <span className={ok ? 'text-emerald-600 dark:text-emerald-400 font-semibold' : 'text-rose-600 dark:text-rose-400 font-semibold'}>
                      {ok ? 'Correct' : 'Incorrect'}
                    </span>
                  </div>
                  <div className="text-sm font-semibold text-slate-900 dark:text-white">{q.question}</div>
                  {q.code && <CodeBlock code={q.code} label="Snippet" />}
                  <div className="text-xs space-y-1">
                    <div>
                      <span className="text-slate-500 dark:text-slate-400">Your answer: </span>
                      <span className={ok ? 'text-emerald-600 dark:text-emerald-400 font-medium' : 'text-rose-600 dark:text-rose-400 font-medium'}>
                        {userAns !== undefined ? q.options[userAns] : 'Unanswered'}
                      </span>
                    </div>
                    {!ok && (
                      <div>
                        <span className="text-slate-500 dark:text-slate-400">Correct answer: </span>
                        <span className="text-emerald-600 dark:text-emerald-400 font-medium">{q.options[q.correctIndex]}</span>
                      </div>
                    )}
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-[#0d1322] p-3 rounded-lg">
                    {q.explanation}
                  </p>
                </div>
              );
            })
          )}
        </div>
      </div>
    );
  }

  // Active Quiz Question Screen
  const q = sessionQuestions[currentIdx];
  const chosen = answers[q.id];
  const isAnswered = chosen !== undefined;
  const mod = getModuleById(q.moduleId);
  const progressPct = Math.round(((currentIdx + 1) / sessionQuestions.length) * 100);

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-view-enter">
      <div className="flex items-center justify-between gap-4">
        <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
          Question {currentIdx + 1} of {sessionQuestions.length} · Module {mod?.number} · {q.category} · {q.difficulty}
        </div>
        <button
          type="button"
          onClick={() => setSessionQuestions([])}
          className="text-xs font-medium text-slate-500 hover:text-slate-900 dark:hover:text-white cursor-pointer"
        >
          Exit Quiz
        </button>
      </div>

      <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-indigo-600 to-violet-500 transition-all duration-300"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      <div className="rounded-2xl p-6 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 space-y-5">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white leading-snug">
          {q.question}
        </h2>

        {q.code && <CodeBlock code={q.code} label="Code Snippet" />}

        <div className="space-y-2.5">
          {q.options.map((opt, idx) => {
            let cls =
              'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-indigo-400 hover:bg-indigo-50/40 dark:hover:bg-indigo-500/10';
            if (isAnswered) {
              if (idx === q.correctIndex) {
                cls = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/35 text-emerald-800 dark:text-emerald-300 font-semibold';
              } else if (idx === chosen) {
                cls = 'border-rose-500 bg-rose-50 dark:bg-rose-950/35 text-rose-800 dark:text-rose-300';
              } else {
                cls = 'border-slate-200 dark:border-slate-800 text-slate-400 dark:text-slate-500 opacity-75';
              }
            }
            return (
              <button
                key={idx}
                type="button"
                disabled={isAnswered}
                onClick={() => handleSelectOption(q, idx)}
                className={`w-full flex items-center justify-between gap-3 px-4 py-3 rounded-xl border text-left text-sm transition-colors cursor-pointer disabled:cursor-default ${cls}`}
              >
                <span className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-md bg-slate-100 dark:bg-slate-800 text-xs font-semibold flex items-center justify-center shrink-0">
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span>{opt}</span>
                </span>
                {isAnswered && idx === q.correctIndex && <Check className="w-4 h-4 shrink-0" />}
                {isAnswered && idx === chosen && idx !== q.correctIndex && <X className="w-4 h-4 shrink-0" />}
              </button>
            );
          })}
        </div>

        {isAnswered && (
          <div
            className={`p-4 rounded-xl text-sm leading-relaxed ${
              chosen === q.correctIndex
                ? 'bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200'
                : 'bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800 text-rose-900 dark:text-rose-200'
            }`}
          >
            <div className="font-semibold mb-1">
              {chosen === q.correctIndex ? 'Correct Answer' : 'Incorrect Answer'}
            </div>
            <p className="text-xs leading-relaxed">{q.explanation}</p>
          </div>
        )}

        <div className="flex items-center justify-end pt-2">
          {currentIdx < sessionQuestions.length - 1 ? (
            <button
              type="button"
              disabled={!isAnswered}
              onClick={() => setCurrentIdx(i => i + 1)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold disabled:opacity-40 cursor-pointer"
            >
              Next Question
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              disabled={!isAnswered}
              onClick={handleFinish}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold disabled:opacity-40 cursor-pointer"
            >
              View Final Score
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
