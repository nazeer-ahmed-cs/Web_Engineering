import React, { useState, useEffect, useCallback } from 'react';
import { Clock, Flag, CheckCircle2, ArrowLeft, ArrowRight, AlertCircle } from 'lucide-react';
import { quizBank } from '../data/quizBank';
import { outputChallenges } from '../data/outputChallenges';
import { codingChallenges } from '../data/codingChallenges';
import { allTopics, courseModules, getModuleById } from '../data/modules';
import { ExamAttempt, ViewMode } from '../types/course';
import { CodeBlock } from './CodeBlock';

interface ExamItem {
  id: string;
  moduleId: string;
  kind: 'MCQ' | 'Conceptual' | 'Output' | 'Coding';
  marks: number;
  prompt: string;
  code?: string;
  options?: [string, string, string, string];
  correctIndex?: number;
  expectedAnswerText?: string;
  explanation: string;
}

interface MockExamViewProps {
  examHistory: ExamAttempt[];
  onRecordExam: (attempt: Omit<ExamAttempt, 'id' | 'timestamp'>) => void;
  onNavigate: (view: ViewMode, targetId?: string) => void;
}

function shuffle<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function formatTimer(totalSec: number): string {
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function MockExamView({ examHistory, onRecordExam, onNavigate }: MockExamViewProps) {
  const [durationMinutes, setDurationMinutes] = useState(20);
  const [questionCount, setQuestionCount] = useState(15);
  const [includedModules, setIncludedModules] = useState<string[]>(courseModules.map(m => m.id));

  const [examItems, setExamItems] = useState<ExamItem[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [mcqAnswers, setMcqAnswers] = useState<Record<string, number>>({});
  const [textAnswers, setTextAnswers] = useState<Record<string, string>>({});
  const [flaggedIds, setFlaggedIds] = useState<string[]>([]);
  const [remainingSec, setRemainingSec] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [confirmSubmit, setConfirmSubmit] = useState(false);
  const [lastAttempt, setLastAttempt] = useState<Omit<ExamAttempt, 'id' | 'timestamp'> | null>(null);

  const toggleModule = (modId: string) => {
    setIncludedModules(prev =>
      prev.includes(modId)
        ? prev.length > 1
          ? prev.filter(id => id !== modId)
          : prev
        : [...prev, modId]
    );
  };

  const buildExam = () => {
    const mcqPool: ExamItem[] = quizBank
      .filter(q => includedModules.includes(q.moduleId))
      .map(q => ({
        id: `exam-${q.id}`,
        moduleId: q.moduleId,
        kind: q.category === 'Conceptual' ? 'Conceptual' : 'MCQ',
        marks: 2,
        prompt: q.question,
        code: q.code,
        options: q.options,
        correctIndex: q.correctIndex,
        explanation: q.explanation
      }));

    const outPool: ExamItem[] = outputChallenges
      .filter(o => includedModules.includes(o.moduleId))
      .map(o => ({
        id: `exam-${o.id}`,
        moduleId: o.moduleId,
        kind: 'Output',
        marks: 3,
        prompt: `Predict the exact console output for this ${o.topic} snippet:`,
        code: o.code,
        expectedAnswerText: o.expectedOutput,
        explanation: o.explanation
      }));

    const codingPool: ExamItem[] = codingChallenges
      .filter(c => includedModules.includes(c.moduleId))
      .slice(0, 2)
      .map(c => ({
        id: `exam-${c.id}`,
        moduleId: c.moduleId,
        kind: 'Coding',
        marks: 5,
        prompt: `${c.title}: ${c.problemStatement}`,
        code: c.starterCode,
        expectedAnswerText: c.solution,
        explanation: c.explanation
      }));

    const selectedOut = shuffle(outPool).slice(0, Math.min(3, Math.floor(questionCount / 4)));
    const selectedCoding = questionCount >= 10 ? shuffle(codingPool).slice(0, 1) : [];
    const remainingSlots = Math.max(1, questionCount - selectedOut.length - selectedCoding.length);
    const selectedMcq = shuffle(mcqPool).slice(0, remainingSlots);

    const combined = shuffle([...selectedMcq, ...selectedOut, ...selectedCoding]);
    setExamItems(combined);
    setCurrentIdx(0);
    setMcqAnswers({});
    setTextAnswers({});
    setFlaggedIds([]);
    setRemainingSec(durationMinutes * 60);
    setSubmitted(false);
    setConfirmSubmit(false);
    setLastAttempt(null);
  };

  const evaluateItem = (item: ExamItem): { earned: number; isCorrect: boolean; isAnswered: boolean } => {
    if (item.kind === 'MCQ' || item.kind === 'Conceptual') {
      const chosen = mcqAnswers[item.id];
      const isAnswered = chosen !== undefined;
      const isCorrect = isAnswered && chosen === item.correctIndex;
      return { earned: isCorrect ? item.marks : 0, isCorrect, isAnswered };
    }
    if (item.kind === 'Output') {
      const raw = (textAnswers[item.id] || '').trim().replace(/\s+/g, ' ').toLowerCase();
      const target = (item.expectedAnswerText || '').trim().replace(/\s+/g, ' ').toLowerCase();
      const isAnswered = raw.length > 0;
      const isCorrect = isAnswered && raw === target;
      return { earned: isCorrect ? item.marks : 0, isCorrect, isAnswered };
    }
    // Coding question: award partial/full credit based on non-trivial solution containing return/console
    const code = (textAnswers[item.id] || '').trim();
    const isAnswered = code.length > 0;
    const starterLen = (item.code || '').trim().length;
    const meaningful = code.length > starterLen + 10 && /(return|resolve|closest|JSON\.|filter|map|reduce|for|if)/.test(code);
    return {
      earned: meaningful ? item.marks : isAnswered ? Math.floor(item.marks / 2) : 0,
      isCorrect: meaningful,
      isAnswered
    };
  };

  const submitExam = useCallback(() => {
    let totalMarks = 0;
    let obtainedMarks = 0;
    let correctCount = 0;
    let incorrectCount = 0;
    let unansweredCount = 0;

    const moduleScores: Record<string, { earned: number; max: number }> = {};

    for (const item of examItems) {
      const res = evaluateItem(item);
      totalMarks += item.marks;
      obtainedMarks += res.earned;
      if (!res.isAnswered) unansweredCount++;
      else if (res.isCorrect) correctCount++;
      else incorrectCount++;

      if (!moduleScores[item.moduleId]) moduleScores[item.moduleId] = { earned: 0, max: 0 };
      moduleScores[item.moduleId].earned += res.earned;
      moduleScores[item.moduleId].max += item.marks;
    }

    const percentage = totalMarks > 0 ? Math.round((obtainedMarks / totalMarks) * 100) : 0;
    const weakModules = Object.entries(moduleScores)
      .map(([moduleId, sc]) => ({
        moduleId,
        moduleTitle: getModuleById(moduleId)?.title || moduleId,
        accuracy: sc.max > 0 ? Math.round((sc.earned / sc.max) * 100) : 0
      }))
      .filter(m => m.accuracy < 75)
      .sort((a, b) => a.accuracy - b.accuracy);

    const recommendedTopicIds = weakModules
      .flatMap(wm => allTopics.filter(t => t.moduleId === wm.moduleId).slice(0, 2).map(t => t.id))
      .slice(0, 6);

    const attempt: Omit<ExamAttempt, 'id' | 'timestamp'> = {
      durationMinutes,
      timeUsedSeconds: Math.max(0, durationMinutes * 60 - remainingSec),
      totalMarks,
      obtainedMarks,
      percentage,
      correctCount,
      incorrectCount,
      unansweredCount,
      weakModules,
      recommendedTopicIds
    };

    setLastAttempt(attempt);
    setSubmitted(true);
    setConfirmSubmit(false);
    onRecordExam(attempt);
  }, [examItems, mcqAnswers, textAnswers, durationMinutes, remainingSec, onRecordExam]);

  useEffect(() => {
    if (examItems.length === 0 || submitted) return;
    const timer = window.setInterval(() => {
      setRemainingSec(prev => {
        if (prev <= 1) {
          window.clearInterval(timer);
          submitExam();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [examItems.length, submitted, submitExam]);

  // Config Screen
  if (examItems.length === 0) {
    return (
      <div className="max-w-4xl mx-auto space-y-6 animate-view-enter">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
            Mock Final Exam Simulator
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Configure your own timed exam combining MCQs, conceptual questions, output prediction, and coding problems.
          </p>
        </div>

        <div className="rounded-2xl p-6 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">Exam Duration</div>
              <div className="grid grid-cols-4 gap-2">
                {[10, 20, 30, 45].map(min => (
                  <button
                    key={min}
                    type="button"
                    onClick={() => setDurationMinutes(min)}
                    className={`py-2 text-xs font-semibold rounded-lg border tabular-nums cursor-pointer ${
                      durationMinutes === min
                        ? 'bg-indigo-600 text-white border-indigo-600'
                        : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {min}m
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">Question Count</div>
              <div className="grid grid-cols-3 gap-2">
                {[10, 15, 25].map(cnt => (
                  <button
                    key={cnt}
                    type="button"
                    onClick={() => setQuestionCount(cnt)}
                    className={`py-2 text-xs font-semibold rounded-lg border tabular-nums cursor-pointer ${
                      questionCount === cnt
                        ? 'bg-indigo-600 text-white border-indigo-600'
                        : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {cnt} Qs
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">Modules Included</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
              {courseModules.map(m => {
                const checked = includedModules.includes(m.id);
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => toggleModule(m.id)}
                    className={`flex items-center gap-2 px-3 py-2.5 rounded-lg border text-left text-xs font-medium cursor-pointer ${
                      checked
                        ? 'bg-indigo-50 dark:bg-indigo-500/15 border-indigo-400 text-indigo-800 dark:text-indigo-200'
                        : 'border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    <CheckCircle2 className={`w-4 h-4 shrink-0 ${checked ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-300 dark:text-slate-600'}`} />
                    <span className="truncate">M{m.number}: {m.shortTitle}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
            <span className="text-xs text-slate-500 dark:text-slate-400">
              Configurable format · Auto-grades MCQs &amp; output predictions · Coding items self-verified with rubric solution.
            </span>
            <button
              type="button"
              onClick={buildExam}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold cursor-pointer"
            >
              Start Mock Exam
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* History */}
        {examHistory.length > 0 && (
          <div className="rounded-xl p-5 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white mb-3">Previous Mock Exam Attempts</h2>
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {examHistory.slice(0, 6).map(a => (
                <div key={a.id} className="py-2.5 flex items-center justify-between text-sm">
                  <span className="text-slate-600 dark:text-slate-300">
                    {new Date(a.timestamp).toLocaleDateString()} · {a.durationMinutes} min paper
                  </span>
                  <span className="font-semibold tabular-nums text-indigo-600 dark:text-indigo-400">
                    {a.obtainedMarks}/{a.totalMarks} marks · {a.percentage}%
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
  if (submitted && lastAttempt) {
    return (
      <div className="max-w-4xl mx-auto space-y-6 animate-view-enter">
        <div className="rounded-2xl p-7 bg-gradient-to-br from-[#141c38] to-[#2e1e5a] text-white border border-indigo-800/60 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="text-xs text-indigo-200">Mock Final Exam Results</div>
              <h1 className="text-3xl sm:text-4xl font-bold mt-1 tabular-nums">
                {lastAttempt.obtainedMarks}/{lastAttempt.totalMarks} Marks ({lastAttempt.percentage}%)
              </h1>
              <p className="text-sm text-indigo-100/90 mt-1 tabular-nums">
                Time used: {formatTimer(lastAttempt.timeUsedSeconds)} / {lastAttempt.durationMinutes}:00
              </p>
            </div>
            <button
              type="button"
              onClick={() => setExamItems([])}
              className="px-5 py-2.5 rounded-lg bg-white text-slate-900 font-semibold text-sm hover:bg-indigo-50 cursor-pointer self-start"
            >
              Take Another Exam
            </button>
          </div>

          <div className="grid grid-cols-3 gap-3 pt-2">
            <div className="p-3.5 rounded-xl bg-white/10 border border-white/10">
              <div className="text-xs text-indigo-200">Correct</div>
              <div className="text-2xl font-bold text-emerald-300 tabular-nums">{lastAttempt.correctCount}</div>
            </div>
            <div className="p-3.5 rounded-xl bg-white/10 border border-white/10">
              <div className="text-xs text-indigo-200">Incorrect</div>
              <div className="text-2xl font-bold text-rose-300 tabular-nums">{lastAttempt.incorrectCount}</div>
            </div>
            <div className="p-3.5 rounded-xl bg-white/10 border border-white/10">
              <div className="text-xs text-indigo-200">Unanswered</div>
              <div className="text-2xl font-bold text-amber-200 tabular-nums">{lastAttempt.unansweredCount}</div>
            </div>
          </div>
        </div>

        {/* Weak Topics & Recommended Revision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl p-5 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 space-y-3">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">Weak Modules</h2>
            {lastAttempt.weakModules.length === 0 ? (
              <p className="text-sm text-emerald-600 dark:text-emerald-400">
                No weak modules — strong performance across every module tested!
              </p>
            ) : (
              <div className="space-y-2">
                {lastAttempt.weakModules.map(wm => (
                  <div key={wm.moduleId} className="flex items-center justify-between text-sm">
                    <span className="text-slate-700 dark:text-slate-200">{wm.moduleTitle}</span>
                    <span className="text-rose-600 dark:text-rose-400 font-semibold tabular-nums">{wm.accuracy}%</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-xl p-5 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 space-y-3">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">Recommended Revision Topics</h2>
            {lastAttempt.recommendedTopicIds.length === 0 ? (
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Keep revising flashcards to stay sharp for exam day.
              </p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {lastAttempt.recommendedTopicIds.map(tid => {
                  const topic = allTopics.find(t => t.id === tid);
                  if (!topic) return null;
                  return (
                    <button
                      key={tid}
                      type="button"
                      onClick={() => onNavigate('topic', tid)}
                      className="px-3 py-1.5 text-xs font-medium rounded-lg border border-indigo-200 dark:border-indigo-700 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-50 dark:hover:bg-indigo-500/15 cursor-pointer"
                    >
                      {topic.title}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Full Answer Explanations */}
        <div className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">Detailed Explanations</h2>
          {examItems.map((item, idx) => {
            const res = evaluateItem(item);
            return (
              <div key={item.id} className="rounded-xl p-5 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 space-y-3">
                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <span>Q{idx + 1} · {item.kind} · {item.marks} marks</span>
                  <span className={`font-semibold tabular-nums ${res.isCorrect ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
                    {res.earned}/{item.marks} marks
                  </span>
                </div>
                <div className="text-sm font-semibold text-slate-900 dark:text-white">{item.prompt}</div>
                {item.code && <CodeBlock code={item.code} label={item.kind === 'Coding' ? 'Starter Code' : 'Code'} />}
                {item.options && (
                  <div className="text-xs text-emerald-700 dark:text-emerald-400 font-medium">
                    Correct Answer: {item.options[item.correctIndex ?? 0]}
                  </div>
                )}
                {item.expectedAnswerText && item.kind === 'Output' && (
                  <pre className="p-2.5 rounded-lg bg-[#0b1120] text-emerald-300 font-mono text-xs">
                    Expected: {item.expectedAnswerText}
                  </pre>
                )}
                {item.expectedAnswerText && item.kind === 'Coding' && (
                  <CodeBlock code={item.expectedAnswerText} label="Reference Solution" />
                )}
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{item.explanation}</p>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // Active Exam Screen
  const active = examItems[currentIdx];
  const isFlagged = flaggedIds.includes(active.id);
  const lowTime = remainingSec < 120;

  return (
    <div className="space-y-5 animate-view-enter">
      {/* Top Exam Bar */}
      <div className="rounded-xl px-5 py-3.5 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
        <div className="text-sm font-semibold text-slate-900 dark:text-white tabular-nums">
          Question {currentIdx + 1} of {examItems.length} · {active.kind} · {active.marks} marks
        </div>
        <div className="flex items-center gap-4">
          <div className={`inline-flex items-center gap-1.5 font-mono text-sm font-bold tabular-nums ${lowTime ? 'text-rose-600 dark:text-rose-400' : 'text-indigo-600 dark:text-indigo-400'}`}>
            <Clock className="w-4 h-4" />
            {formatTimer(remainingSec)}
          </div>
          {!confirmSubmit ? (
            <button
              type="button"
              onClick={() => setConfirmSubmit(true)}
              className="px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold cursor-pointer"
            >
              Submit Exam
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={submitExam}
                className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold cursor-pointer"
              >
                Confirm Submit
              </button>
              <button
                type="button"
                onClick={() => setConfirmSubmit(false)}
                className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs text-slate-600 dark:text-slate-300 cursor-pointer"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Question Card */}
        <div className="lg:col-span-8 rounded-2xl p-6 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 space-y-5">
          <div className="flex items-start justify-between gap-4">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white leading-snug">
              {active.prompt}
            </h2>
            <button
              type="button"
              onClick={() =>
                setFlaggedIds(prev =>
                  prev.includes(active.id) ? prev.filter(id => id !== active.id) : [...prev, active.id]
                )
              }
              className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium border shrink-0 cursor-pointer ${
                isFlagged
                  ? 'bg-amber-50 border-amber-400 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300'
                  : 'border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400'
              }`}
            >
              <Flag className="w-3.5 h-3.5" />
              {isFlagged ? 'Flagged' : 'Mark for Review'}
            </button>
          </div>

          {active.code && active.kind !== 'Coding' && <CodeBlock code={active.code} label="Code" />}

          {(active.kind === 'MCQ' || active.kind === 'Conceptual') && active.options && (
            <div className="space-y-2.5">
              {active.options.map((opt, i) => {
                const selected = mcqAnswers[active.id] === i;
                return (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setMcqAnswers(prev => ({ ...prev, [active.id]: i }))}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl border text-left text-sm transition-colors cursor-pointer ${
                      selected
                        ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-500/20 text-indigo-900 dark:text-indigo-200 font-semibold'
                        : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-indigo-400'
                    }`}
                  >
                    <span className="w-6 h-6 rounded-md bg-slate-100 dark:bg-slate-800 text-xs font-semibold flex items-center justify-center shrink-0">
                      {String.fromCharCode(65 + i)}
                    </span>
                    <span>{opt}</span>
                  </button>
                );
              })}
            </div>
          )}

          {active.kind === 'Output' && (
            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                Enter Exact Expected Output
              </label>
              <input
                type="text"
                value={textAnswers[active.id] || ''}
                onChange={e => setTextAnswers(prev => ({ ...prev, [active.id]: e.target.value }))}
                placeholder="Type console output..."
                className="w-full px-4 py-2.5 rounded-lg bg-slate-50 dark:bg-[#0b1120] border border-slate-200 dark:border-slate-700 font-mono text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
              />
            </div>
          )}

          {active.kind === 'Coding' && (
            <div className="space-y-2">
              <div className="flex items-center gap-1.5 text-xs text-amber-700 dark:text-amber-300">
                <AlertCircle className="w-3.5 h-3.5" />
                <span>Write your JavaScript implementation below; reference solution is shown upon submission.</span>
              </div>
              <textarea
                value={textAnswers[active.id] ?? active.code ?? ''}
                onChange={e => setTextAnswers(prev => ({ ...prev, [active.id]: e.target.value }))}
                rows={9}
                spellCheck={false}
                className="code-editor w-full p-4 rounded-xl bg-[#0b1120] text-slate-100 border border-slate-800 text-[13px] leading-relaxed focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
              />
            </div>
          )}

          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <button
              type="button"
              disabled={currentIdx === 0}
              onClick={() => setCurrentIdx(i => i - 1)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-200 disabled:opacity-40 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Previous
            </button>
            <button
              type="button"
              disabled={currentIdx === examItems.length - 1}
              onClick={() => setCurrentIdx(i => i + 1)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold disabled:opacity-40 cursor-pointer"
            >
              Next Question
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Question Navigator */}
        <div className="lg:col-span-4 rounded-2xl p-5 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">Question Navigator</h3>
          <div className="grid grid-cols-5 gap-2">
            {examItems.map((item, idx) => {
              const answered =
                item.kind === 'MCQ' || item.kind === 'Conceptual'
                  ? mcqAnswers[item.id] !== undefined
                  : (textAnswers[item.id] || '').trim().length > 0;
              const flagged = flaggedIds.includes(item.id);
              const isCurrent = idx === currentIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setCurrentIdx(idx)}
                  className={`h-9 rounded-lg text-xs font-semibold tabular-nums border cursor-pointer transition-colors ${
                    isCurrent
                      ? 'bg-indigo-600 text-white border-indigo-600'
                      : flagged
                      ? 'bg-amber-100 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 border-amber-400'
                      : answered
                      ? 'bg-emerald-50 dark:bg-emerald-950/35 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800'
                      : 'bg-slate-50 dark:bg-[#0d1322] text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400 space-y-1 pt-2 border-t border-slate-100 dark:border-slate-800">
            <div>Current: Indigo · Answered: Emerald · Flagged: Amber</div>
          </div>
        </div>
      </div>
    </div>
  );
}
