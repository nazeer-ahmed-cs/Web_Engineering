import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Check,
  X,
  Flag,
  Clock,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowDown,
  GripVertical,
  BookOpen,
  FileText,
  Lightbulb,
  RotateCcw,
  ExternalLink
} from 'lucide-react';
import { Difficulty, SirQuestion, SirQuestionType, ViewMode } from '../types/course';
import { sirQuizBank, sirQuestionTypeLabels } from '../data/sirQuizBank';
import { courseModules, getModuleById } from '../data/modules';
import { CodeBlock } from './CodeBlock';

interface SirQuizViewProps {
  onNavigate: (view: ViewMode, targetId?: string) => void;
  onRecordQuizResult: (result: { label: string; moduleId: string; score: number; total: number; percentage: number }) => void;
  onRecordQuestionOutcome?: (payload: {
    questionId: string;
    source: 'sir-quiz';
    moduleId: string;
    topicId?: string;
    isCorrect: boolean;
  }) => void;
}

type AnswerValue =
  | { kind: 'single'; index: number }
  | { kind: 'multi'; indices: number[] }
  | { kind: 'order'; lines: string[] }
  | { kind: 'match'; map: Record<string, string> }
  | { kind: 'output'; text: string };

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function formatTimer(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function evaluateSirAnswer(q: SirQuestion, val: AnswerValue | undefined): boolean {
  if (!val) return false;
  if ((q.type === 'mcq' || q.type === 'true-false' || q.type === 'debug' || q.type === 'scenario') && val.kind === 'single') {
    return val.index === q.correctIndex;
  }
  if (q.type === 'multi-select' && val.kind === 'multi') {
    const expected = [...(q.correctIndices || [])].sort((a, b) => a - b);
    const chosen = [...val.indices].sort((a, b) => a - b);
    return expected.length === chosen.length && expected.every((v, i) => v === chosen[i]);
  }
  if (q.type === 'drag-order' && val.kind === 'order') {
    const expected = q.orderedLines || [];
    return val.lines.length === expected.length && val.lines.every((line, i) => line === expected[i]);
  }
  if (q.type === 'matching' && val.kind === 'match') {
    const pairs = q.pairs || [];
    return pairs.length > 0 && pairs.every(p => val.map[p.expression] === p.description);
  }
  if (q.type === 'output' && val.kind === 'output') {
    const norm = (s: string) => s.trim().replace(/\s+/g, ' ').toLowerCase();
    const user = norm(val.text);
    if (!user) return false;
    const valid = [norm(q.expectedOutput || ''), ...(q.acceptedOutputs || []).map(norm)];
    return valid.includes(user);
  }
  return false;
}

interface QuestionWidgetProps {
  question: SirQuestion;
  value: AnswerValue | undefined;
  locked: boolean;
  onChange: (val: AnswerValue) => void;
  shuffledOrderLines: string[];
  shuffledDescriptions: string[];
}

function InteractiveQuestionInput({
  question,
  value,
  locked,
  onChange,
  shuffledOrderLines,
  shuffledDescriptions
}: QuestionWidgetProps) {
  const [dragIdx, setDragIdx] = useState<number | null>(null);
  const [draggedDesc, setDraggedDesc] = useState<string | null>(null);

  // Single-choice (MCQ, True/False, Debug, Scenario)
  if (question.type === 'mcq' || question.type === 'true-false' || question.type === 'debug' || question.type === 'scenario') {
    const chosen = value?.kind === 'single' ? value.index : -1;
    return (
      <div className="space-y-2.5">
        {(question.options || []).map((opt, idx) => {
          const isSelected = chosen === idx;
          let cls = 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-indigo-400';
          if (locked) {
            if (idx === question.correctIndex) cls = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/35 text-emerald-800 dark:text-emerald-300 font-semibold';
            else if (isSelected) cls = 'border-rose-500 bg-rose-50 dark:bg-rose-950/35 text-rose-800 dark:text-rose-300';
            else cls = 'border-slate-200 dark:border-slate-800 text-slate-400 opacity-75';
          } else if (isSelected) {
            cls = 'border-indigo-500 bg-indigo-50 dark:bg-indigo-500/20 text-indigo-900 dark:text-indigo-200 font-semibold';
          }
          return (
            <button
              key={idx}
              type="button"
              disabled={locked}
              onClick={() => onChange({ kind: 'single', index: idx })}
              className={`w-full flex items-center justify-between gap-3 px-4 py-3 rounded-xl border text-left text-sm transition-colors cursor-pointer disabled:cursor-default ${cls}`}
            >
              <span className="flex items-center gap-3">
                <span className="w-6 h-6 rounded-md bg-slate-100 dark:bg-slate-800 text-xs font-semibold flex items-center justify-center shrink-0">
                  {question.type === 'true-false' ? (idx === 0 ? 'T' : 'F') : String.fromCharCode(65 + idx)}
                </span>
                <span>{opt}</span>
              </span>
              {locked && idx === question.correctIndex && <Check className="w-4 h-4 shrink-0" />}
              {locked && isSelected && idx !== question.correctIndex && <X className="w-4 h-4 shrink-0" />}
            </button>
          );
        })}
      </div>
    );
  }

  // Multiple-Select
  if (question.type === 'multi-select') {
    const selectedSet = new Set(value?.kind === 'multi' ? value.indices : []);
    const toggle = (idx: number) => {
      if (locked) return;
      const next = new Set(selectedSet);
      if (next.has(idx)) next.delete(idx);
      else next.add(idx);
      onChange({ kind: 'multi', indices: Array.from(next) });
    };
    return (
      <div className="space-y-2.5">
        <div className="text-xs text-slate-500 dark:text-slate-400">Select all options that apply.</div>
        {(question.options || []).map((opt, idx) => {
          const checked = selectedSet.has(idx);
          const shouldBeChecked = (question.correctIndices || []).includes(idx);
          let cls = 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-indigo-400';
          if (locked) {
            if (shouldBeChecked) cls = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/35 text-emerald-800 dark:text-emerald-300 font-semibold';
            else if (checked) cls = 'border-rose-500 bg-rose-50 dark:bg-rose-950/35 text-rose-800 dark:text-rose-300';
          } else if (checked) {
            cls = 'border-indigo-500 bg-indigo-50 dark:bg-indigo-500/20 text-indigo-900 dark:text-indigo-200 font-medium';
          }
          return (
            <button
              key={idx}
              type="button"
              disabled={locked}
              onClick={() => toggle(idx)}
              className={`w-full flex items-center justify-between gap-3 px-4 py-3 rounded-xl border text-left text-sm transition-colors cursor-pointer disabled:cursor-default ${cls}`}
            >
              <span className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={checked}
                  readOnly
                  className="w-4 h-4 accent-indigo-600 pointer-events-none"
                />
                <span>{opt}</span>
              </span>
              {locked && shouldBeChecked && <Check className="w-4 h-4 shrink-0" />}
              {locked && checked && !shouldBeChecked && <X className="w-4 h-4 shrink-0" />}
            </button>
          );
        })}
      </div>
    );
  }

  // Drag-and-drop Code Ordering (+ Up/Down controls)
  if (question.type === 'drag-order') {
    const lines = value?.kind === 'order' ? value.lines : shuffledOrderLines;
    const move = (from: number, to: number) => {
      if (locked || to < 0 || to >= lines.length) return;
      const next = [...lines];
      const [moved] = next.splice(from, 1);
      next.splice(to, 0, moved);
      onChange({ kind: 'order', lines: next });
    };

    return (
      <div className="space-y-2">
        <div className="text-xs text-slate-500 dark:text-slate-400">
          Drag lines (or use arrow buttons) to arrange them in the correct execution order.
        </div>
        <div className="space-y-2">
          {lines.map((line, idx) => {
            const correctLine = (question.orderedLines || [])[idx];
            const rowMatches = locked && line === correctLine;
            return (
              <div
                key={`${idx}-${line}`}
                draggable={!locked}
                onDragStart={() => setDragIdx(idx)}
                onDragOver={e => e.preventDefault()}
                onDrop={() => {
                  if (dragIdx !== null && dragIdx !== idx) move(dragIdx, idx);
                  setDragIdx(null);
                }}
                className={`flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl border font-mono text-xs ${
                  locked
                    ? rowMatches
                      ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-500 text-emerald-800 dark:text-emerald-300'
                      : 'bg-rose-50 dark:bg-rose-950/30 border-rose-500 text-rose-800 dark:text-rose-300'
                    : 'bg-[#0b1120] border-slate-700 text-slate-100 cursor-grab active:cursor-grabbing'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <GripVertical className="w-4 h-4 text-slate-500 shrink-0" />
                  <span className="text-slate-500 tabular-nums shrink-0">{idx + 1}.</span>
                  <span className="truncate">{line}</span>
                </div>
                {!locked && (
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() => move(idx, idx - 1)}
                      aria-label="Move line up"
                      className="p-1 rounded hover:bg-slate-800 text-slate-300 disabled:opacity-30 cursor-pointer"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      disabled={idx === lines.length - 1}
                      onClick={() => move(idx, idx + 1)}
                      aria-label="Move line down"
                      className="p-1 rounded hover:bg-slate-800 text-slate-300 disabled:opacity-30 cursor-pointer"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // Drag-and-Drop + Accessible Dropdown Matching Expressions with Descriptions
  if (question.type === 'matching') {
    const currentMap = value?.kind === 'match' ? value.map : {};
    const usedDescs = new Set(Object.values(currentMap));
    const availableDescs = shuffledDescriptions.filter(d => !usedDescs.has(d));

    return (
      <div className="space-y-3">
        <div className="text-xs text-slate-500 dark:text-slate-400">
          Drag a description chip onto an expression row, or use the dropdown menu.
        </div>

        {!locked && availableDescs.length > 0 && (
          <div className="flex flex-wrap gap-2 p-3 rounded-xl bg-slate-50 dark:bg-[#0d1322] border border-dashed border-slate-300 dark:border-slate-700">
            {availableDescs.map((desc, idx) => (
              <div
                key={idx}
                draggable
                onDragStart={() => setDraggedDesc(desc)}
                onDragEnd={() => setDraggedDesc(null)}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white dark:bg-[#111827] border border-indigo-200 dark:border-indigo-500/40 text-xs text-slate-700 dark:text-slate-200 cursor-grab active:cursor-grabbing shadow-xs"
              >
                <GripVertical className="w-3 h-3 text-slate-400 shrink-0" />
                <span>{desc}</span>
              </div>
            ))}
          </div>
        )}

        {(question.pairs || []).map(pair => {
          const picked = currentMap[pair.expression] || '';
          const ok = locked && picked === pair.description;
          return (
            <div
              key={pair.expression}
              onDragOver={e => { if (!locked) e.preventDefault(); }}
              onDrop={e => {
                e.preventDefault();
                if (!locked && draggedDesc) {
                  onChange({
                    kind: 'match',
                    map: { ...currentMap, [pair.expression]: draggedDesc }
                  });
                  setDraggedDesc(null);
                }
              }}
              className={`grid grid-cols-1 md:grid-cols-12 gap-3 items-center p-3 rounded-xl border transition-colors ${
                locked
                  ? ok
                    ? 'border-emerald-500 bg-emerald-50/60 dark:bg-emerald-950/25'
                    : 'border-rose-500 bg-rose-50/60 dark:bg-rose-950/25'
                  : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0d1322]'
              }`}
            >
              <code className="md:col-span-5 text-xs font-mono font-semibold text-indigo-700 dark:text-indigo-300 break-words">
                {pair.expression}
              </code>
              <select
                disabled={locked}
                value={picked}
                onChange={e =>
                  onChange({
                    kind: 'match',
                    map: { ...currentMap, [pair.expression]: e.target.value }
                  })
                }
                className="md:col-span-7 px-3 py-2 text-xs rounded-lg bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
              >
                <option value="">Drop chip here or select description...</option>
                {shuffledDescriptions.map((desc, i) => (
                  <option key={i} value={desc}>
                    {desc}
                  </option>
                ))}
              </select>
            </div>
          );
        })}
      </div>
    );
  }

  // Output Prediction
  const text = value?.kind === 'output' ? value.text : '';
  return (
    <div className="space-y-2">
      <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
        Exact Predicted Output
      </label>
      <input
        type="text"
        disabled={locked}
        value={text}
        onChange={e => onChange({ kind: 'output', text: e.target.value })}
        placeholder="Type console output..."
        className="w-full px-4 py-2.5 rounded-lg bg-slate-50 dark:bg-[#0b1120] border border-slate-200 dark:border-slate-700 font-mono text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 disabled:opacity-75"
      />
    </div>
  );
}

/* Detailed Teacher Feedback Card */
function FeedbackBreakdown({
  question,
  isCorrect,
  onOpenTopic
}: {
  question: SirQuestion;
  isCorrect: boolean;
  onOpenTopic: (topicId: string) => void;
}) {
  const [showSimilar, setShowSimilar] = useState(false);
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22 }}
      className={`rounded-2xl p-5 border space-y-4 ${
        isCorrect
          ? 'bg-emerald-50/70 dark:bg-emerald-950/25 border-emerald-200 dark:border-emerald-800/80'
          : 'bg-rose-50/70 dark:bg-rose-950/25 border-rose-200 dark:border-rose-800/80'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
          {isCorrect ? <Check className="w-4 h-4 text-emerald-600" /> : <X className="w-4 h-4 text-rose-600" />}
          {isCorrect ? 'Correct Answer' : 'Incorrect Answer'}
        </div>
        <button
          type="button"
          onClick={() => onOpenTopic(question.topicId)}
          className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-700 dark:text-indigo-300 hover:underline cursor-pointer"
        >
          Study: {question.concept}
          <ExternalLink className="w-3 h-3" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs leading-relaxed">
        <div className="p-3 rounded-xl bg-white/80 dark:bg-[#0d1322] border border-slate-200/70 dark:border-slate-800">
          <div className="font-semibold text-slate-900 dark:text-white mb-1">Correct Answer</div>
          <p className="text-emerald-700 dark:text-emerald-300 font-medium">{question.correctAnswerLabel}</p>
        </div>
        <div className="p-3 rounded-xl bg-white/80 dark:bg-[#0d1322] border border-slate-200/70 dark:border-slate-800">
          <div className="font-semibold text-slate-900 dark:text-white mb-1">Why It Is Correct</div>
          <p className="text-slate-700 dark:text-slate-300">{question.whyCorrect}</p>
        </div>
        <div className="p-3 rounded-xl bg-white/80 dark:bg-[#0d1322] border border-slate-200/70 dark:border-slate-800">
          <div className="font-semibold text-slate-900 dark:text-white mb-1">Why Other Options Are Wrong</div>
          <p className="text-slate-700 dark:text-slate-300">{question.whyOthersWrong}</p>
        </div>
        <div className="p-3 rounded-xl bg-white/80 dark:bg-[#0d1322] border border-slate-200/70 dark:border-slate-800">
          <div className="font-semibold text-slate-900 dark:text-white mb-1">Detailed Explanation</div>
          <p className="text-slate-700 dark:text-slate-300">{question.detailedExplanation}</p>
        </div>
      </div>

      <div className="pt-2 border-t border-slate-200/70 dark:border-slate-800 space-y-2">
        <div className="flex items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-900 dark:text-white">
            <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
            Similar Practice Question
          </div>
          <button
            type="button"
            onClick={() => setShowSimilar(s => !s)}
            className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
          >
            {showSimilar ? 'Hide Answer' : 'Reveal Answer'}
          </button>
        </div>
        <p className="text-xs text-slate-700 dark:text-slate-300">{question.similarQuestion.prompt}</p>
        {showSimilar && (
          <p className="text-xs font-medium text-emerald-700 dark:text-emerald-300 p-2.5 rounded-lg bg-white/80 dark:bg-[#0b1120] border border-slate-200 dark:border-slate-800">
            Answer: {question.similarQuestion.answer}
          </p>
        )}
      </div>
    </motion.div>
  );
}

export function SirQuizView({ onNavigate, onRecordQuizResult, onRecordQuestionOutcome }: SirQuizViewProps) {
  const [tab, setTab] = useState<'practice' | 'exam' | 'pdf-ref'>('practice');

  // Practice Generator filters
  const [modFilter, setModFilter] = useState<string>('all');
  const [diffFilter, setDiffFilter] = useState<'all' | Difficulty>('all');
  const [typeFilter, setTypeFilter] = useState<'all' | SirQuestionType>('all');
  const [practiceIdx, setPracticeIdx] = useState(0);
  const [practiceAnswers, setPracticeAnswers] = useState<Record<string, AnswerValue>>({});
  const [practiceChecked, setPracticeChecked] = useState<Record<string, boolean>>({});

  // Precompute stable shuffled options for drag-order & matching
  const shuffledLookup = useMemo(() => {
    const orderMap: Record<string, string[]> = {};
    const descMap: Record<string, string[]> = {};
    for (const q of sirQuizBank) {
      if (q.orderedLines) orderMap[q.id] = shuffle(q.orderedLines);
      if (q.pairs) descMap[q.id] = shuffle(q.pairs.map(p => p.description));
    }
    return { orderMap, descMap };
  }, []);

  const filteredPractice = useMemo(() => {
    return sirQuizBank.filter(q => {
      if (modFilter !== 'all' && q.moduleId !== modFilter) return false;
      if (diffFilter !== 'all' && q.difficulty !== diffFilter) return false;
      if (typeFilter !== 'all' && q.type !== typeFilter) return false;
      return true;
    });
  }, [modFilter, diffFilter, typeFilter]);

  const safePracticeIdx = filteredPractice.length > 0 ? Math.min(practiceIdx, filteredPractice.length - 1) : 0;
  const activePractice = filteredPractice[safePracticeIdx];

  // Exam Simulation State
  const [examDuration, setExamDuration] = useState(20);
  const [examSize, setExamSize] = useState(12);
  const [examItems, setExamItems] = useState<SirQuestion[]>([]);
  const [examIdx, setExamIdx] = useState(0);
  const [examAnswers, setExamAnswers] = useState<Record<string, AnswerValue>>({});
  const [examFlags, setExamFlags] = useState<string[]>([]);
  const [examRemaining, setExamRemaining] = useState(0);
  const [examSubmitted, setExamSubmitted] = useState(false);

  const startExam = () => {
    const picked = shuffle(sirQuizBank).slice(0, Math.min(examSize, sirQuizBank.length));
    setExamItems(picked);
    setExamIdx(0);
    setExamAnswers({});
    setExamFlags([]);
    setExamRemaining(examDuration * 60);
    setExamSubmitted(false);
  };

  const submitExam = useCallback(() => {
    if (examItems.length === 0) return;
    const correct = examItems.filter(q => evaluateSirAnswer(q, examAnswers[q.id])).length;
    const total = examItems.length;
    const percentage = Math.round((correct / total) * 100);
    onRecordQuizResult({
      label: "Sir's Quiz Exam Simulation",
      moduleId: 'all',
      score: correct,
      total,
      percentage
    });
    examItems.forEach(q => {
      onRecordQuestionOutcome?.({
        questionId: q.id,
        source: 'sir-quiz',
        moduleId: q.moduleId,
        topicId: q.topicId,
        isCorrect: evaluateSirAnswer(q, examAnswers[q.id])
      });
    });
    setExamSubmitted(true);
  }, [examItems, examAnswers, onRecordQuizResult, onRecordQuestionOutcome]);

  useEffect(() => {
    if (tab !== 'exam' || examItems.length === 0 || examSubmitted) return;
    const id = window.setInterval(() => {
      setExamRemaining(sec => {
        if (sec <= 1) {
          window.clearInterval(id);
          submitExam();
          return 0;
        }
        return sec - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [tab, examItems.length, examSubmitted, submitExam]);

  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-view-enter">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
            Sir&apos;s Quiz &amp; Exam Practice
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            54 multi-format reasoning questions spanning all 6 CSC-352 modules and 8 interactive exam formats.
          </p>
        </div>

        {/* Mode Switch Tabs */}
        <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-200/70 dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shrink-0 self-start">
          {[
            { id: 'practice' as const, label: 'Practice Generator' },
            { id: 'exam' as const, label: 'Exam Simulation' },
            { id: 'pdf-ref' as const, label: 'Quiz1.pdf Reference' }
          ].map(t => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap cursor-pointer transition-colors ${
                tab === t.id
                  ? 'bg-white dark:bg-indigo-600 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* TAB 1: PRACTICE GENERATOR */}
      {tab === 'practice' && (
        <div className="space-y-5">
          {/* Filters */}
          <div className="rounded-xl p-4 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 grid grid-cols-1 md:grid-cols-3 gap-3">
            <select
              aria-label="Filter by module"
              value={modFilter}
              onChange={e => { setModFilter(e.target.value); setPracticeIdx(0); }}
              className="px-3 py-2 text-xs font-medium rounded-lg bg-slate-50 dark:bg-[#0d1322] border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100"
            >
              <option value="all">All Modules (54 Qs)</option>
              {courseModules.map(m => (
                <option key={m.id} value={m.id}>
                  Module {m.number}: {m.shortTitle}
                </option>
              ))}
            </select>

            <select
              aria-label="Filter by question format"
              value={typeFilter}
              onChange={e => { setTypeFilter(e.target.value as 'all' | SirQuestionType); setPracticeIdx(0); }}
              className="px-3 py-2 text-xs font-medium rounded-lg bg-slate-50 dark:bg-[#0d1322] border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100"
            >
              <option value="all">All 8 Question Formats</option>
              {(Object.keys(sirQuestionTypeLabels) as SirQuestionType[]).map(t => (
                <option key={t} value={t}>
                  {sirQuestionTypeLabels[t]}
                </option>
              ))}
            </select>

            <select
              aria-label="Filter by difficulty"
              value={diffFilter}
              onChange={e => { setDiffFilter(e.target.value as 'all' | Difficulty); setPracticeIdx(0); }}
              className="px-3 py-2 text-xs font-medium rounded-lg bg-slate-50 dark:bg-[#0d1322] border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100"
            >
              <option value="all">All Difficulty Levels</option>
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>
          </div>

          {!activePractice ? (
            <div className="p-12 text-center rounded-xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 text-sm text-slate-500">
              No questions match these filters. Try resetting one filter.
            </div>
          ) : (
            <div className="rounded-2xl p-6 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                <span className="tabular-nums">
                  Question {safePracticeIdx + 1} of {filteredPractice.length} · Module {getModuleById(activePractice.moduleId)?.number} · {sirQuestionTypeLabels[activePractice.type]} · {activePractice.difficulty} · {activePractice.marks} marks
                </span>
                <span className="font-medium text-indigo-600 dark:text-indigo-400">{activePractice.concept}</span>
              </div>

              <h2 className="text-lg font-bold text-slate-900 dark:text-white leading-snug">
                {activePractice.prompt}
              </h2>

              {activePractice.code && <CodeBlock code={activePractice.code} label="Code Snippet" />}

              <InteractiveQuestionInput
                question={activePractice}
                value={
                  practiceAnswers[activePractice.id] ||
                  (activePractice.type === 'drag-order'
                    ? { kind: 'order', lines: shuffledLookup.orderMap[activePractice.id] || [] }
                    : undefined)
                }
                locked={Boolean(practiceChecked[activePractice.id])}
                onChange={val => setPracticeAnswers(prev => ({ ...prev, [activePractice.id]: val }))}
                shuffledOrderLines={shuffledLookup.orderMap[activePractice.id] || []}
                shuffledDescriptions={shuffledLookup.descMap[activePractice.id] || []}
              />

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  disabled={safePracticeIdx === 0}
                  onClick={() => setPracticeIdx(i => Math.max(0, i - 1))}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-200 disabled:opacity-40 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Previous
                </button>

                {!practiceChecked[activePractice.id] ? (
                  <button
                    type="button"
                    onClick={() => {
                      let ans = practiceAnswers[activePractice.id];
                      if (activePractice.type === 'drag-order' && !ans) {
                        ans = { kind: 'order', lines: shuffledLookup.orderMap[activePractice.id] || [] };
                        setPracticeAnswers(prev => ({
                          ...prev,
                          [activePractice.id]: ans!
                        }));
                      }
                      setPracticeChecked(prev => ({ ...prev, [activePractice.id]: true }));
                      onRecordQuestionOutcome?.({
                        questionId: activePractice.id,
                        source: 'sir-quiz',
                        moduleId: activePractice.moduleId,
                        topicId: activePractice.topicId,
                        isCorrect: evaluateSirAnswer(activePractice, ans)
                      });
                    }}
                    className="px-5 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold cursor-pointer"
                  >
                    Check Answer
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setPracticeChecked(prev => {
                        const copy = { ...prev };
                        delete copy[activePractice.id];
                        return copy;
                      });
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Try Again
                  </button>
                )}

                <button
                  type="button"
                  disabled={safePracticeIdx >= filteredPractice.length - 1}
                  onClick={() => setPracticeIdx(i => Math.min(filteredPractice.length - 1, i + 1))}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold disabled:opacity-40 cursor-pointer"
                >
                  Next
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {practiceChecked[activePractice.id] && (
                <FeedbackBreakdown
                  question={activePractice}
                  isCorrect={evaluateSirAnswer(activePractice, practiceAnswers[activePractice.id])}
                  onOpenTopic={tid => onNavigate('topic', tid)}
                />
              )}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: EXAM SIMULATION */}
      {tab === 'exam' && (
        <div className="space-y-5">
          {examItems.length === 0 ? (
            <div className="rounded-2xl p-6 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 space-y-5">
              <div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">Teacher-Style Mixed-Format Exam</h2>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                  Randomizes across all 8 interactive question types with a live countdown timer and mark-for-review navigation.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">Timer Duration</div>
                  <div className="grid grid-cols-3 gap-2">
                    {[10, 20, 30].map(m => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setExamDuration(m)}
                        className={`py-2 text-xs font-semibold rounded-lg border tabular-nums cursor-pointer ${
                          examDuration === m
                            ? 'bg-indigo-600 text-white border-indigo-600'
                            : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        {m} min
                      </button>
                    ))}
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">Questions</div>
                  <div className="grid grid-cols-3 gap-2">
                    {[8, 12, 18].map(n => (
                      <button
                        key={n}
                        type="button"
                        onClick={() => setExamSize(n)}
                        className={`py-2 text-xs font-semibold rounded-lg border tabular-nums cursor-pointer ${
                          examSize === n
                            ? 'bg-indigo-600 text-white border-indigo-600'
                            : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        {n} Qs
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={startExam}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold cursor-pointer"
              >
                Start Teacher-Style Exam
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ) : examSubmitted ? (
            <div className="space-y-5">
              {(() => {
                const earned = examItems.reduce((sum, q) => sum + (evaluateSirAnswer(q, examAnswers[q.id]) ? q.marks : 0), 0);
                const max = examItems.reduce((sum, q) => sum + q.marks, 0);
                const pct = max > 0 ? Math.round((earned / max) * 100) : 0;
                return (
                  <div className="rounded-2xl p-6 bg-gradient-to-br from-[#141c38] to-[#2e1e5a] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <div className="text-xs text-indigo-200">Evaluation Complete</div>
                      <h2 className="text-3xl font-bold mt-1 tabular-nums">
                        {earned}/{max} Marks ({pct}%)
                      </h2>
                    </div>
                    <button
                      type="button"
                      onClick={() => setExamItems([])}
                      className="px-5 py-2.5 rounded-lg bg-white text-slate-900 font-semibold text-sm cursor-pointer self-start"
                    >
                      New Exam
                    </button>
                  </div>
                );
              })()}

              {examItems.map((q, idx) => (
                <div key={q.id} className="rounded-2xl p-5 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 space-y-3">
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    Q{idx + 1} · {sirQuestionTypeLabels[q.type]} · {q.difficulty} · {q.marks} marks
                  </div>
                  <div className="text-sm font-bold text-slate-900 dark:text-white">{q.prompt}</div>
                  {q.code && <CodeBlock code={q.code} label="Snippet" />}
                  <FeedbackBreakdown
                    question={q}
                    isCorrect={evaluateSirAnswer(q, examAnswers[q.id])}
                    onOpenTopic={tid => onNavigate('topic', tid)}
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              <div className="rounded-xl px-5 py-3 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
                <span className="text-sm font-semibold text-slate-900 dark:text-white tabular-nums">
                  Question {examIdx + 1} of {examItems.length} · {sirQuestionTypeLabels[examItems[examIdx].type]}
                </span>
                <div className="flex items-center gap-3">
                  <span className={`inline-flex items-center gap-1.5 font-mono text-sm font-bold tabular-nums ${examRemaining < 120 ? 'text-rose-500' : 'text-indigo-600 dark:text-indigo-400'}`}>
                    <Clock className="w-4 h-4" />
                    {formatTimer(examRemaining)}
                  </span>
                  <button
                    type="button"
                    onClick={submitExam}
                    className="px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold cursor-pointer"
                  >
                    Submit Examination
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                <div className="lg:col-span-8 rounded-2xl p-6 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 space-y-5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">{examItems[examIdx].prompt}</h3>
                    <button
                      type="button"
                      onClick={() => {
                        const id = examItems[examIdx].id;
                        setExamFlags(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
                      }}
                      className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border text-xs font-medium shrink-0 cursor-pointer ${
                        examFlags.includes(examItems[examIdx].id)
                          ? 'bg-amber-50 border-amber-400 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300'
                          : 'border-slate-200 dark:border-slate-700 text-slate-500'
                      }`}
                    >
                      <Flag className="w-3.5 h-3.5" />
                      {examFlags.includes(examItems[examIdx].id) ? 'Flagged' : 'Mark Review'}
                    </button>
                  </div>

                  {examItems[examIdx].code && <CodeBlock code={examItems[examIdx].code!} label="Code Snippet" />}

                  <InteractiveQuestionInput
                    question={examItems[examIdx]}
                    value={
                      examAnswers[examItems[examIdx].id] ||
                      (examItems[examIdx].type === 'drag-order'
                        ? { kind: 'order', lines: shuffledLookup.orderMap[examItems[examIdx].id] || [] }
                        : undefined)
                    }
                    locked={false}
                    onChange={val => setExamAnswers(prev => ({ ...prev, [examItems[examIdx].id]: val }))}
                    shuffledOrderLines={shuffledLookup.orderMap[examItems[examIdx].id] || []}
                    shuffledDescriptions={shuffledLookup.descMap[examItems[examIdx].id] || []}
                  />

                  <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800">
                    <button
                      type="button"
                      disabled={examIdx === 0}
                      onClick={() => setExamIdx(i => i - 1)}
                      className="px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-sm font-medium disabled:opacity-40 cursor-pointer"
                    >
                      Previous
                    </button>
                    <button
                      type="button"
                      disabled={examIdx >= examItems.length - 1}
                      onClick={() => setExamIdx(i => i + 1)}
                      className="px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm font-semibold disabled:opacity-40 cursor-pointer"
                    >
                      Next
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-4 rounded-2xl p-5 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 space-y-3">
                  <div className="text-sm font-bold text-slate-900 dark:text-white">Question Navigator</div>
                  <div className="grid grid-cols-4 gap-2">
                    {examItems.map((item, i) => {
                      const flagged = examFlags.includes(item.id);
                      const hasVal = Boolean(examAnswers[item.id]);
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setExamIdx(i)}
                          className={`h-9 rounded-lg text-xs font-semibold tabular-nums border cursor-pointer ${
                            i === examIdx
                              ? 'bg-indigo-600 text-white border-indigo-600'
                              : flagged
                              ? 'bg-amber-100 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 border-amber-400'
                              : hasVal
                              ? 'bg-emerald-50 dark:bg-emerald-950/35 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800'
                              : 'bg-slate-50 dark:bg-[#0d1322] text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700'
                          }`}
                        >
                          {i + 1}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 3: HONEST Quiz1.pdf REFERENCE */}
      {tab === 'pdf-ref' && (
        <div className="rounded-2xl p-7 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 space-y-4">
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-amber-50 dark:bg-amber-950/35 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
              <FileText className="w-5 h-5" />
            </div>
            <div className="space-y-2">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Quiz1.pdf Not Yet Attached
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Your uploaded file <code className="font-mono text-xs px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800">Quiz1.pdf</code> was not included in the project workspace or attached to your message, so I have deliberately avoided inventing fake &ldquo;extracted PDF questions.&rdquo;
              </p>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Attach <code className="font-mono text-xs px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800">Quiz1.pdf</code> in your next message and I will read all 13 pages, organize every original question verbatim by category, independently verify every answer key (without trusting screenshot selections), and add them directly into this tab.
              </p>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setTab('practice')}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5" />
              Practice 54 Multi-Format Questions
            </button>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              Covers MCQs, Multi-Select, True/False, Drag-and-Drop Order, Matching, Output Prediction, Debugging &amp; Scenarios.
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
