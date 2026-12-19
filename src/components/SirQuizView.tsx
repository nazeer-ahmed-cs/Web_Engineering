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
  Lightbulb,
  RotateCcw,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  FileCheck2,
  Sparkles,
  Plus,
  Trash2,
  Info
} from 'lucide-react';
import { Difficulty, SirQuestion, SirQuestionType, ViewMode } from '../types/course';
import { sirQuizBank, sirQuestionTypeLabels } from '../data/sirQuizBank';
import { sirActualQuestions, sirQuestionPatterns, sirExtraPracticeTopics } from '../data/sirActualQuiz';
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

const ACTUAL_STATS_STORAGE_KEY = 'csc352-sir-actual-stats-v1';

interface ActualStats {
  attempts: number;
  bestPct: number;
  lastPct: number;
  missedIds: string[];
  conceptScores: Record<string, { correct: number; total: number }>;
}

function loadActualStats(): ActualStats {
  try {
    const raw = window.localStorage.getItem(ACTUAL_STATS_STORAGE_KEY);
    if (!raw) return { attempts: 0, bestPct: 0, lastPct: 0, missedIds: [], conceptScores: {} };
    const p = JSON.parse(raw);
    return {
      attempts: typeof p.attempts === 'number' ? p.attempts : 0,
      bestPct: typeof p.bestPct === 'number' ? p.bestPct : 0,
      lastPct: typeof p.lastPct === 'number' ? p.lastPct : 0,
      missedIds: Array.isArray(p.missedIds) ? p.missedIds : [],
      conceptScores: p.conceptScores && typeof p.conceptScores === 'object' ? p.conceptScores : {}
    };
  } catch {
    return { attempts: 0, bestPct: 0, lastPct: 0, missedIds: [], conceptScores: {} };
  }
}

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
              <span className="flex items-center gap-3 min-w-0">
                <span className="w-6 h-6 rounded-md bg-slate-100 dark:bg-slate-800 text-xs font-semibold flex items-center justify-center shrink-0">
                  {question.type === 'true-false' ? (idx === 0 ? 'T' : 'F') : String.fromCharCode(65 + idx)}
                </span>
                <span className="font-mono sm:font-sans break-words">{opt}</span>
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
              <span className="flex items-center gap-3 min-w-0">
                <input
                  type="checkbox"
                  checked={checked}
                  readOnly
                  className="w-4 h-4 accent-indigo-600 pointer-events-none shrink-0"
                />
                <span className="font-mono sm:font-sans break-words">{opt}</span>
              </span>
              {locked && shouldBeChecked && <Check className="w-4 h-4 shrink-0" />}
              {locked && checked && !shouldBeChecked && <X className="w-4 h-4 shrink-0" />}
            </button>
          );
        })}
      </div>
    );
  }

  // Drag-and-drop Code Ordering (handles BOTH full ordering AND subset ordering with unused distractors!)
  if (question.type === 'drag-order') {
    const hasDistractor = Boolean(question.requiredOrderCount && question.options && question.options.length > question.requiredOrderCount);

    if (hasDistractor && question.options) {
      const selected = value?.kind === 'order' ? value.lines : [];
      const requiredCount = question.requiredOrderCount || (question.orderedLines || []).length;
      const pool = question.options.filter(opt => !selected.includes(opt));

      const addLine = (line: string) => {
        if (locked || selected.length >= requiredCount) return;
        onChange({ kind: 'order', lines: [...selected, line] });
      };
      const removeLine = (idx: number) => {
        if (locked) return;
        onChange({ kind: 'order', lines: selected.filter((_, i) => i !== idx) });
      };
      const move = (from: number, to: number) => {
        if (locked || to < 0 || to >= selected.length) return;
        const next = [...selected];
        const [moved] = next.splice(from, 1);
        next.splice(to, 0, moved);
        onChange({ kind: 'order', lines: next });
      };

      return (
        <div className="space-y-4">
          <div className="text-xs text-slate-500 dark:text-slate-400">
            Click or drag exactly <strong>{requiredCount}</strong> statements into the execution order slots below. Leave the unused distractor in the tray.
          </div>

          {/* Available Statements Tray */}
          {!locked && (
            <div className="space-y-2 p-3.5 rounded-xl bg-slate-50 dark:bg-[#0d1322] border border-dashed border-slate-300 dark:border-slate-700">
              <div className="text-[11px] font-semibold text-slate-500">Available Statements</div>
              <div className="space-y-1.5">
                {pool.map((line, i) => (
                  <button
                    key={i}
                    type="button"
                    disabled={selected.length >= requiredCount}
                    onClick={() => addLine(line)}
                    className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-[#0b1120] border border-slate-700 text-slate-100 font-mono text-xs text-left hover:border-indigo-400 disabled:opacity-45 cursor-pointer"
                  >
                    <span className="break-all">{line}</span>
                    <Plus className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Ordered Execution Slots */}
          <div className="space-y-2">
            <div className="text-[11px] font-semibold text-slate-500">
              Your Execution Order ({selected.length}/{requiredCount})
            </div>
            {selected.length === 0 ? (
              <div className="p-4 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 text-xs text-slate-400 text-center">
                Add statements from the tray above to build your sequence.
              </div>
            ) : (
              selected.map((line, idx) => {
                const expectedLine = (question.orderedLines || [])[idx];
                const ok = locked && line === expectedLine;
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
                        ? ok
                          ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-500 text-emerald-800 dark:text-emerald-300'
                          : 'bg-rose-50 dark:bg-rose-950/30 border-rose-500 text-rose-800 dark:text-rose-300'
                        : 'bg-[#0b1120] border-indigo-500/70 text-slate-100 cursor-grab active:cursor-grabbing'
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <GripVertical className="w-4 h-4 text-slate-500 shrink-0" />
                      <span className="text-slate-500 tabular-nums shrink-0">{idx + 1}.</span>
                      <span className="break-all">{line}</span>
                    </div>
                    {!locked && (
                      <div className="flex items-center gap-1 shrink-0">
                        <button type="button" disabled={idx === 0} onClick={() => move(idx, idx - 1)} aria-label="Move up" className="p-1 rounded hover:bg-slate-800 text-slate-300 disabled:opacity-30 cursor-pointer"><ArrowUp className="w-3.5 h-3.5" /></button>
                        <button type="button" disabled={idx === selected.length - 1} onClick={() => move(idx, idx + 1)} aria-label="Move down" className="p-1 rounded hover:bg-slate-800 text-slate-300 disabled:opacity-30 cursor-pointer"><ArrowDown className="w-3.5 h-3.5" /></button>
                        <button type="button" onClick={() => removeLine(idx)} aria-label="Remove line" className="p-1 rounded hover:bg-rose-900/50 text-rose-300 cursor-pointer"><Trash2 className="w-3.5 h-3.5" /></button>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      );
    }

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
                  <span className="break-all">{line}</span>
                </div>
                {!locked && (
                  <div className="flex items-center gap-1 shrink-0">
                    <button type="button" disabled={idx === 0} onClick={() => move(idx, idx - 1)} aria-label="Move line up" className="p-1 rounded hover:bg-slate-800 text-slate-300 disabled:opacity-30 cursor-pointer"><ArrowUp className="w-3.5 h-3.5" /></button>
                    <button type="button" disabled={idx === lines.length - 1} onClick={() => move(idx, idx + 1)} aria-label="Move line down" className="p-1 rounded hover:bg-slate-800 text-slate-300 disabled:opacity-30 cursor-pointer"><ArrowDown className="w-3.5 h-3.5" /></button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // Drag-and-Drop + Accessible Dropdown Matching
  if (question.type === 'matching') {
    const currentMap = value?.kind === 'match' ? value.map : {};
    const usedDescs = new Set(Object.values(currentMap));
    const availableDescs = shuffledDescriptions.filter(d => !usedDescs.has(d));

    return (
      <div className="space-y-3">
        <div className="text-xs text-slate-500 dark:text-slate-400">
          Drag a chip onto its matching row, or select from the dropdown menu.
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
                  onChange({ kind: 'match', map: { ...currentMap, [pair.expression]: draggedDesc } });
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
                onChange={e => onChange({ kind: 'match', map: { ...currentMap, [pair.expression]: e.target.value } })}
                className="md:col-span-7 px-3 py-2 text-xs rounded-lg bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
              >
                <option value="">Drop chip here or select...</option>
                {shuffledDescriptions.map((desc, i) => (
                  <option key={i} value={desc}>{desc}</option>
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
        Exact Predicted Console Output
      </label>
      <input
        type="text"
        disabled={locked}
        value={text}
        onChange={e => onChange({ kind: 'output', text: e.target.value })}
        placeholder="Type exact console output..."
        className="w-full px-4 py-2.5 rounded-lg bg-slate-50 dark:bg-[#0b1120] border border-slate-200 dark:border-slate-700 font-mono text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 disabled:opacity-75"
      />
    </div>
  );
}

/* Detailed Feedback Panel (rendered strictly AFTER submission) */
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
        <div className="p-3 rounded-xl bg-white/85 dark:bg-[#0d1322] border border-slate-200/70 dark:border-slate-800">
          <div className="font-semibold text-slate-900 dark:text-white mb-1">Verified Answer</div>
          <p className="text-emerald-700 dark:text-emerald-300 font-medium">{question.correctAnswerLabel}</p>
        </div>
        <div className="p-3 rounded-xl bg-white/85 dark:bg-[#0d1322] border border-slate-200/70 dark:border-slate-800">
          <div className="font-semibold text-slate-900 dark:text-white mb-1">Why It Is Correct</div>
          <p className="text-slate-700 dark:text-slate-300">{question.whyCorrect}</p>
        </div>
        <div className="p-3 rounded-xl bg-white/85 dark:bg-[#0d1322] border border-slate-200/70 dark:border-slate-800">
          <div className="font-semibold text-slate-900 dark:text-white mb-1">Why Other Options Are Wrong</div>
          <p className="text-slate-700 dark:text-slate-300">{question.whyOthersWrong}</p>
        </div>
        <div className="p-3 rounded-xl bg-white/85 dark:bg-[#0d1322] border border-slate-200/70 dark:border-slate-800">
          <div className="font-semibold text-slate-900 dark:text-white mb-1">Detailed Explanation</div>
          <p className="text-slate-700 dark:text-slate-300">{question.detailedExplanation}</p>
        </div>
      </div>

      {question.unusedItemNote && (
        <div className="text-xs text-slate-600 dark:text-slate-400 italic">
          {question.unusedItemNote}
        </div>
      )}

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
          <p className="text-xs font-medium text-emerald-700 dark:text-emerald-300 p-2.5 rounded-lg bg-white/85 dark:bg-[#0b1120] border border-slate-200 dark:border-slate-800">
            Answer: {question.similarQuestion.answer}
          </p>
        )}
      </div>
    </motion.div>
  );
}

export function SirQuizView({ onNavigate, onRecordQuizResult, onRecordQuestionOutcome }: SirQuizViewProps) {
  const [tab, setTab] = useState<'actual' | 'style' | 'exam'>('actual');

  // === TAB 1: SIR'S ACTUAL QUIZ (20 original questions, Pages 1–13) ===
  const [actualStats, setActualStats] = useState<ActualStats>(loadActualStats);
  const [actualPool, setActualPool] = useState<SirQuestion[]>(sirActualQuestions);
  const [actualIdx, setActualIdx] = useState(0);
  const [actualAnswers, setActualAnswers] = useState<Record<string, AnswerValue>>({});
  const [actualChecked, setActualChecked] = useState<Record<string, boolean>>({});
  const [actualSummaryOpen, setActualSummaryOpen] = useState(false);
  const [showAnalysis, setShowAnalysis] = useState(false);
  const [actualRetryMode, setActualRetryMode] = useState(false);

  // Persist Sir's Actual Quiz stats locally
  useEffect(() => {
    try {
      window.localStorage.setItem(ACTUAL_STATS_STORAGE_KEY, JSON.stringify(actualStats));
    } catch {
      // ignore storage errors
    }
  }, [actualStats]);

  // === TAB 2: SIR'S STYLE PRACTICE (54 generated questions) ===
  const [modFilter, setModFilter] = useState<string>('all');
  const [diffFilter, setDiffFilter] = useState<'all' | Difficulty>('all');
  const [typeFilter, setTypeFilter] = useState<'all' | SirQuestionType>('all');
  const [practiceIdx, setPracticeIdx] = useState(0);
  const [practiceAnswers, setPracticeAnswers] = useState<Record<string, AnswerValue>>({});
  const [practiceChecked, setPracticeChecked] = useState<Record<string, boolean>>({});

  // === TAB 3: TIMED EXAM SIMULATION ===
  const [examSource, setExamSource] = useState<'actual' | 'style' | 'both'>('both');
  const [examDuration, setExamDuration] = useState(20);
  const [examSize, setExamSize] = useState(12);
  const [examItems, setExamItems] = useState<SirQuestion[]>([]);
  const [examIdx, setExamIdx] = useState(0);
  const [examAnswers, setExamAnswers] = useState<Record<string, AnswerValue>>({});
  const [examFlags, setExamFlags] = useState<string[]>([]);
  const [examRemaining, setExamRemaining] = useState(0);
  const [examSubmitted, setExamSubmitted] = useState(false);

  // Stable shuffled options across BOTH Actual + Style question banks
  const shuffledLookup = useMemo(() => {
    const orderMap: Record<string, string[]> = {};
    const descMap: Record<string, string[]> = {};
    for (const q of [...sirActualQuestions, ...sirQuizBank]) {
      if (q.orderedLines && !q.requiredOrderCount) orderMap[q.id] = shuffle(q.orderedLines);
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
  const activeActual = actualPool[Math.min(actualIdx, Math.max(0, actualPool.length - 1))];

  const finishActualQuiz = () => {
    let correctCount = 0;
    const missed: string[] = [];
    const nextConcepts = { ...actualStats.conceptScores };

    actualPool.forEach(q => {
      const ok = evaluateSirAnswer(q, actualAnswers[q.id]);
      if (ok) correctCount++;
      else missed.push(q.id);
      const prev = nextConcepts[q.concept] || { correct: 0, total: 0 };
      nextConcepts[q.concept] = { correct: prev.correct + (ok ? 1 : 0), total: prev.total + 1 };
    });

    const pct = actualPool.length > 0 ? Math.round((correctCount / actualPool.length) * 100) : 0;
    setActualStats(prev => ({
      attempts: prev.attempts + 1,
      bestPct: Math.max(prev.bestPct, pct),
      lastPct: pct,
      missedIds: missed,
      conceptScores: nextConcepts
    }));
    onRecordQuizResult({
      label: actualRetryMode ? "Sir's Actual Quiz (Retry)" : "Sir's Actual Quiz (13-Page)",
      moduleId: 'mod-3',
      score: correctCount,
      total: actualPool.length,
      percentage: pct
    });
    setActualSummaryOpen(true);
  };

  const startActualRetry = (idsToRetry: string[]) => {
    const subset = sirActualQuestions.filter(q => idsToRetry.includes(q.id));
    if (subset.length === 0) return;
    setActualPool(subset);
    setActualIdx(0);
    setActualAnswers({});
    setActualChecked({});
    setActualSummaryOpen(false);
    setActualRetryMode(true);
  };

  const resetActualAll = () => {
    setActualPool(sirActualQuestions);
    setActualIdx(0);
    setActualAnswers({});
    setActualChecked({});
    setActualSummaryOpen(false);
    setActualRetryMode(false);
  };

  const startExam = () => {
    const basePool =
      examSource === 'actual'
        ? sirActualQuestions
        : examSource === 'style'
        ? sirQuizBank
        : [...sirActualQuestions, ...sirQuizBank];
    const picked = shuffle(basePool).slice(0, Math.min(examSize, basePool.length));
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
      label:
        examSource === 'actual'
          ? "Sir's Actual Quiz Timed Exam"
          : examSource === 'style'
          ? "Sir's Style Practice Exam"
          : "Combined Sir's Quiz Exam",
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
  }, [examItems, examAnswers, examSource, onRecordQuizResult, onRecordQuestionOutcome]);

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
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
            Sir&apos;s Quiz &amp; Exam Practice
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Original 13-page teacher quiz (20 questions) kept strictly separate from 54 generated teacher-style practice questions.
          </p>
        </div>

        {/* 3 Clear Section Tabs */}
        <div className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-slate-200/70 dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shrink-0 self-start">
          <button
            type="button"
            onClick={() => setTab('actual')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap cursor-pointer transition-colors ${
              tab === 'actual' ? 'bg-white dark:bg-indigo-600 text-slate-900 dark:text-white shadow-xs' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <FileCheck2 className="w-3.5 h-3.5" />
            Sir&apos;s Actual Quiz (20)
          </button>
          <button
            type="button"
            onClick={() => setTab('style')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap cursor-pointer transition-colors ${
              tab === 'style' ? 'bg-white dark:bg-indigo-600 text-slate-900 dark:text-white shadow-xs' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            Sir&apos;s Style Practice (54)
          </button>
          <button
            type="button"
            onClick={() => setTab('exam')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap cursor-pointer transition-colors ${
              tab === 'exam' ? 'bg-white dark:bg-indigo-600 text-slate-900 dark:text-white shadow-xs' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            Timed Exam
          </button>
        </div>
      </div>

      {/* ================= TAB 1: SIR'S ACTUAL QUIZ (20 ORIGINAL QUESTIONS) ================= */}
      {tab === 'actual' && (
        <div className="space-y-5">
          {/* Source Attribution & Stats Bar */}
          <div className="rounded-xl p-4 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-0.5">
              <div className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                Original Teacher&apos;s 13-Page Quiz · JavaScript DOM Manipulation
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                Attempts: {actualStats.attempts} · Best: {actualStats.bestPct}% · Last: {actualStats.lastPct}% · Missed: {actualStats.missedIds.length}
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {actualStats.missedIds.length > 0 && (
                <button
                  type="button"
                  onClick={() => startActualRetry(actualStats.missedIds)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500/15 text-amber-800 dark:text-amber-300 border border-amber-400/40 text-xs font-semibold cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Retry Missed ({actualStats.missedIds.length})
                </button>
              )}
              {actualRetryMode && (
                <button
                  type="button"
                  onClick={resetActualAll}
                  className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium cursor-pointer"
                >
                  Back to All 20
                </button>
              )}
              <button
                type="button"
                onClick={() => setShowAnalysis(s => !s)}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 cursor-pointer"
              >
                Question Patterns
                {showAnalysis ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>

          {/* Collapsible Teacher Style Analysis */}
          {showAnalysis && (
            <div className="rounded-2xl p-5 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 grid grid-cols-1 md:grid-cols-2 gap-5 text-xs">
              <div className="space-y-2">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">9 Teacher Question Patterns</h3>
                <ul className="space-y-1.5 text-slate-600 dark:text-slate-300 leading-relaxed">
                  {sirQuestionPatterns.map((p, i) => (
                    <li key={i}>{i + 1}. {p}</li>
                  ))}
                </ul>
              </div>
              <div className="space-y-2">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">High-Yield Topics Tested</h3>
                <div className="flex flex-wrap gap-x-3 gap-y-1.5 text-slate-600 dark:text-slate-300 font-mono text-[11px]">
                  {sirExtraPracticeTopics.map((t, i) => (
                    <span key={i}>• {t}</span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Summary Screen after completing Sir's Actual Quiz */}
          {actualSummaryOpen ? (
            <div className="space-y-5">
              {(() => {
                const earned = actualPool.filter(q => evaluateSirAnswer(q, actualAnswers[q.id])).length;
                const total = actualPool.length;
                const pct = total > 0 ? Math.round((earned / total) * 100) : 0;
                const missedIds = actualPool.filter(q => !evaluateSirAnswer(q, actualAnswers[q.id])).map(q => q.id);

                return (
                  <div className="rounded-2xl p-6 bg-gradient-to-br from-[#141c38] to-[#2e1e5a] text-white space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <div className="text-xs text-indigo-200">
                          {actualRetryMode ? 'Retry Session Complete' : "Sir's Actual Quiz Complete"}
                        </div>
                        <h2 className="text-3xl font-bold mt-1 tabular-nums">
                          {earned}/{total} Correct ({pct}%)
                        </h2>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {missedIds.length > 0 && (
                          <button
                            type="button"
                            onClick={() => startActualRetry(missedIds)}
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-amber-400 text-slate-950 font-semibold text-xs cursor-pointer"
                          >
                            <RotateCcw className="w-3.5 h-3.5" />
                            Retry {missedIds.length} Incorrect
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={resetActualAll}
                          className="px-4 py-2 rounded-lg bg-white text-slate-900 font-semibold text-xs cursor-pointer"
                        >
                          Retake Full Quiz
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })()}

              {/* Topic-wise performance breakdown */}
              <div className="rounded-2xl p-5 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 space-y-3">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">Topic-Wise Performance</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 text-xs">
                  {Object.entries(actualStats.conceptScores).map(([concept, sc]) => {
                    const p = sc.total > 0 ? Math.round((sc.correct / sc.total) * 100) : 0;
                    return (
                      <div key={concept} className="p-3 rounded-xl bg-slate-50 dark:bg-[#0d1322] border border-slate-200/80 dark:border-slate-800">
                        <div className="font-semibold text-slate-900 dark:text-white truncate">{concept}</div>
                        <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mt-1 tabular-nums">
                          <span>{sc.correct}/{sc.total}</span>
                          <span className={p >= 75 ? 'text-emerald-600 font-semibold' : 'text-amber-600 font-semibold'}>{p}%</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Full verified answer review */}
              <div className="space-y-4">
                {actualPool.map((q, i) => (
                  <div key={q.id} className="rounded-2xl p-5 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 space-y-3">
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      Question {i + 1} · {q.sourcePage} · {sirQuestionTypeLabels[q.type]} · {q.concept}
                    </div>
                    <div className="text-sm font-bold text-slate-900 dark:text-white">{q.prompt}</div>
                    {q.htmlCode && <CodeBlock code={q.htmlCode} label="HTML" language="html" />}
                    {q.code && <CodeBlock code={q.code} label="JavaScript" />}
                    <FeedbackBreakdown
                      question={q}
                      isCorrect={evaluateSirAnswer(q, actualAnswers[q.id])}
                      onOpenTopic={tid => onNavigate('topic', tid)}
                    />
                  </div>
                ))}
              </div>
            </div>
          ) : activeActual ? (
            <div className="space-y-4">
              {/* Compact Question Jumper Strip */}
              <div className="flex flex-wrap gap-1.5">
                {actualPool.map((item, i) => {
                  const checked = Boolean(actualChecked[item.id]);
                  const ok = checked && evaluateSirAnswer(item, actualAnswers[item.id]);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActualIdx(i)}
                      className={`w-8 h-8 rounded-lg text-xs font-semibold tabular-nums border cursor-pointer ${
                        i === actualIdx
                          ? 'bg-indigo-600 text-white border-indigo-600'
                          : checked
                          ? ok
                            ? 'bg-emerald-50 dark:bg-emerald-950/35 text-emerald-700 dark:text-emerald-300 border-emerald-400'
                            : 'bg-rose-50 dark:bg-rose-950/35 text-rose-700 dark:text-rose-300 border-rose-400'
                          : 'bg-white dark:bg-[#111827] text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      {i + 1}
                    </button>
                  );
                })}
              </div>

              {/* Active Actual Question Card */}
              <div className="rounded-2xl p-6 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span className="tabular-nums">
                    Question {actualIdx + 1} of {actualPool.length} · {activeActual.sourcePage} · {sirQuestionTypeLabels[activeActual.type]} · {activeActual.difficulty} · {activeActual.marks} marks
                  </span>
                  <span className="font-medium text-indigo-600 dark:text-indigo-400">{activeActual.concept}</span>
                </div>

                {activeActual.croppedNote && (
                  <div className="flex items-start gap-2 p-3 rounded-xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200/70 dark:border-amber-800/50 text-xs text-amber-900 dark:text-amber-200">
                    <Info className="w-4 h-4 shrink-0 mt-0.5 text-amber-600 dark:text-amber-400" />
                    <span>{activeActual.croppedNote}</span>
                  </div>
                )}

                <h2 className="text-lg font-bold text-slate-900 dark:text-white leading-snug">
                  {activeActual.prompt}
                </h2>

                {activeActual.htmlCode && <CodeBlock code={activeActual.htmlCode} label="HTML" language="html" />}
                {activeActual.code && <CodeBlock code={activeActual.code} label="JavaScript" />}

                <InteractiveQuestionInput
                  question={activeActual}
                  value={actualAnswers[activeActual.id]}
                  locked={Boolean(actualChecked[activeActual.id])}
                  onChange={val => setActualAnswers(prev => ({ ...prev, [activeActual.id]: val }))}
                  shuffledOrderLines={shuffledLookup.orderMap[activeActual.id] || []}
                  shuffledDescriptions={shuffledLookup.descMap[activeActual.id] || []}
                />

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <button
                    type="button"
                    disabled={actualIdx === 0}
                    onClick={() => setActualIdx(i => Math.max(0, i - 1))}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-200 disabled:opacity-40 cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Previous
                  </button>

                  {!actualChecked[activeActual.id] ? (
                    <button
                      type="button"
                      onClick={() => {
                        const ans = actualAnswers[activeActual.id];
                        setActualChecked(prev => ({ ...prev, [activeActual.id]: true }));
                        onRecordQuestionOutcome?.({
                          questionId: activeActual.id,
                          source: 'sir-quiz',
                          moduleId: activeActual.moduleId,
                          topicId: activeActual.topicId,
                          isCorrect: evaluateSirAnswer(activeActual, ans)
                        });
                      }}
                      className="px-5 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold cursor-pointer"
                    >
                      Submit &amp; Verify Answer
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setActualChecked(prev => {
                          const c = { ...prev };
                          delete c[activeActual.id];
                          return c;
                        });
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      Retry This Question
                    </button>
                  )}

                  {actualIdx < actualPool.length - 1 ? (
                    <button
                      type="button"
                      onClick={() => setActualIdx(i => Math.min(actualPool.length - 1, i + 1))}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold cursor-pointer"
                    >
                      Next
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={finishActualQuiz}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold cursor-pointer"
                    >
                      Finish &amp; View Report
                    </button>
                  )}
                </div>

                {/* Verified Answer Key shown STRICTLY after submit */}
                {actualChecked[activeActual.id] && (
                  <FeedbackBreakdown
                    question={activeActual}
                    isCorrect={evaluateSirAnswer(activeActual, actualAnswers[activeActual.id])}
                    onOpenTopic={tid => onNavigate('topic', tid)}
                  />
                )}
              </div>
            </div>
          ) : null}
        </div>
      )}

      {/* ================= TAB 2: SIR'S STYLE PRACTICE (54 GENERATED QUESTIONS) ================= */}
      {tab === 'style' && (
        <div className="space-y-5">
          <div className="rounded-xl px-4 py-3 bg-indigo-50/70 dark:bg-indigo-500/10 border border-indigo-200/80 dark:border-indigo-500/25 text-xs text-indigo-950 dark:text-indigo-200">
            These <strong>54 practice questions</strong> are newly written in the style of the teacher&apos;s quiz across all 6 CSC-352 modules. They are kept strictly separate from <strong>Sir&apos;s Actual Quiz</strong>.
          </div>

          <div className="rounded-xl p-4 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 grid grid-cols-1 md:grid-cols-3 gap-3">
            <select
              aria-label="Filter by module"
              value={modFilter}
              onChange={e => { setModFilter(e.target.value); setPracticeIdx(0); }}
              className="px-3 py-2 text-xs font-medium rounded-lg bg-slate-50 dark:bg-[#0d1322] border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100"
            >
              <option value="all">All Modules (54 Qs)</option>
              {courseModules.map(m => (
                <option key={m.id} value={m.id}>Module {m.number}: {m.shortTitle}</option>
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
                <option key={t} value={t}>{sirQuestionTypeLabels[t]}</option>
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
                  Practice {safePracticeIdx + 1} of {filteredPractice.length} · Module {getModuleById(activePractice.moduleId)?.number} · {sirQuestionTypeLabels[activePractice.type]} · {activePractice.difficulty} · {activePractice.marks} marks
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
                        setPracticeAnswers(prev => ({ ...prev, [activePractice.id]: ans! }));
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
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium cursor-pointer"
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

      {/* ================= TAB 3: TIMED EXAM SIMULATION ================= */}
      {tab === 'exam' && (
        <div className="space-y-5">
          {examItems.length === 0 ? (
            <div className="rounded-2xl p-6 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 space-y-5">
              <div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">Teacher-Style Timed Exam Simulation</h2>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                  Choose which question bank to draw from, set a timer, flag tricky items, and get full post-submission evaluation.
                </p>
              </div>

              <div className="space-y-2">
                <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">Question Source</div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {[
                    { id: 'actual' as const, label: "Sir's Actual Quiz (20 Qs)" },
                    { id: 'style' as const, label: "Sir's Style Practice (54 Qs)" },
                    { id: 'both' as const, label: 'Combined Mix (74 Qs)' }
                  ].map(src => (
                    <button
                      key={src.id}
                      type="button"
                      onClick={() => setExamSource(src.id)}
                      className={`py-2.5 px-3 text-xs font-semibold rounded-lg border cursor-pointer ${
                        examSource === src.id ? 'bg-indigo-600 text-white border-indigo-600' : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {src.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">Timer Duration</div>
                  <div className="grid grid-cols-3 gap-2">
                    {[10, 20, 30].map(m => (
                      <button key={m} type="button" onClick={() => setExamDuration(m)} className={`py-2 text-xs font-semibold rounded-lg border tabular-nums cursor-pointer ${examDuration === m ? 'bg-indigo-600 text-white border-indigo-600' : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'}`}>{m} min</button>
                    ))}
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">Questions</div>
                  <div className="grid grid-cols-3 gap-2">
                    {[8, 12, 20].map(n => (
                      <button key={n} type="button" onClick={() => setExamSize(n)} className={`py-2 text-xs font-semibold rounded-lg border tabular-nums cursor-pointer ${examSize === n ? 'bg-indigo-600 text-white border-indigo-600' : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'}`}>{n} Qs</button>
                    ))}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={startExam}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold cursor-pointer"
              >
                Start Timed Exam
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
                      <h2 className="text-3xl font-bold mt-1 tabular-nums">{earned}/{max} Marks ({pct}%)</h2>
                    </div>
                    <button type="button" onClick={() => setExamItems([])} className="px-5 py-2.5 rounded-lg bg-white text-slate-900 font-semibold text-sm cursor-pointer self-start">
                      New Exam
                    </button>
                  </div>
                );
              })()}

              {examItems.map((q, idx) => (
                <div key={q.id} className="rounded-2xl p-5 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 space-y-3">
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    Q{idx + 1} · {q.sourcePage ? `Actual Quiz (${q.sourcePage})` : 'Generated Practice'} · {sirQuestionTypeLabels[q.type]} · {q.marks} marks
                  </div>
                  <div className="text-sm font-bold text-slate-900 dark:text-white">{q.prompt}</div>
                  {q.htmlCode && <CodeBlock code={q.htmlCode} label="HTML" language="html" />}
                  {q.code && <CodeBlock code={q.code} label="JavaScript" />}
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
                  Question {examIdx + 1} of {examItems.length} · {examItems[examIdx].sourcePage ? `Actual (${examItems[examIdx].sourcePage})` : 'Practice'}
                </span>
                <div className="flex items-center gap-3">
                  <span className={`inline-flex items-center gap-1.5 font-mono text-sm font-bold tabular-nums ${examRemaining < 120 ? 'text-rose-500' : 'text-indigo-600 dark:text-indigo-400'}`}>
                    <Clock className="w-4 h-4" />
                    {formatTimer(examRemaining)}
                  </span>
                  <button type="button" onClick={submitExam} className="px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold cursor-pointer">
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

                  {examItems[examIdx].htmlCode && <CodeBlock code={examItems[examIdx].htmlCode!} label="HTML" language="html" />}
                  {examItems[examIdx].code && <CodeBlock code={examItems[examIdx].code!} label="JavaScript" />}

                  <InteractiveQuestionInput
                    question={examItems[examIdx]}
                    value={
                      examAnswers[examItems[examIdx].id] ||
                      (examItems[examIdx].type === 'drag-order' && !examItems[examIdx].requiredOrderCount
                        ? { kind: 'order', lines: shuffledLookup.orderMap[examItems[examIdx].id] || [] }
                        : undefined)
                    }
                    locked={false}
                    onChange={val => setExamAnswers(prev => ({ ...prev, [examItems[examIdx].id]: val }))}
                    shuffledOrderLines={shuffledLookup.orderMap[examItems[examIdx].id] || []}
                    shuffledDescriptions={shuffledLookup.descMap[examItems[examIdx].id] || []}
                  />

                  <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800">
                    <button type="button" disabled={examIdx === 0} onClick={() => setExamIdx(i => i - 1)} className="px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-sm font-medium disabled:opacity-40 cursor-pointer">
                      Previous
                    </button>
                    <button type="button" disabled={examIdx >= examItems.length - 1} onClick={() => setExamIdx(i => i + 1)} className="px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm font-semibold disabled:opacity-40 cursor-pointer">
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
    </div>
  );
}
