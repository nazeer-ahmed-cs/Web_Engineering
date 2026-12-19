import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  AlertCircle,
  ArrowUp,
  ArrowDown,
  X,
  RotateCcw,
  GitBranch,
  PenTool,
  ChevronRight,
  Lightbulb
} from 'lucide-react';
import { FinalExamQuestion } from '../types/course';
import {
  deterministicShuffle,
  evaluateFinalAnswer,
  FinalAnswerValue
} from '../utils/finalExamEvaluator';
import { getCategoryMeta, getFormatMeta } from '../data/finalExamBank';
import { CodeBlock } from './CodeBlock';
import { FlowSketchCanvas } from './FlowSketchCanvas';

interface FinalQuestionCardProps {
  question: FinalExamQuestion;
  value: FinalAnswerValue | undefined;
  onChange: (val: FinalAnswerValue) => void;
  /** When true, locks inputs and reveals grading + explanations + reference solutions */
  revealed: boolean;
  /** Marks override (e.g., when exam paper scales marks to hit target total) */
  maxMarks?: number;
  /** Optional sketch data URL for flow diagram questions */
  sketchDataUrl?: string;
  onSketchChange?: (dataUrl: string) => void;
  questionNumber?: number;
}

export function FinalQuestionCard({
  question,
  value,
  onChange,
  revealed,
  maxMarks = question.marks,
  sketchDataUrl,
  onSketchChange,
  questionNumber
}: FinalQuestionCardProps) {
  const formatMeta = getFormatMeta(question.format);
  const categoryMeta = getCategoryMeta(question.category);
  const [flowMode, setFlowMode] = useState<'arrange' | 'sketch'>('arrange');
  const [activeCompareCell, setActiveCompareCell] = useState<string | null>(null);

  const evalResult = useMemo(
    () => (revealed ? evaluateFinalAnswer(question, value, maxMarks) : null),
    [revealed, question, value, maxMarks]
  );

  // Shuffled options for matching / code ordering / flow diagram
  const shuffledMatches = useMemo(() => {
    if (question.format !== 'matching' || !question.pairs) return [];
    const list = question.pairs.map(p => p.match);
    if (question.unusedDistractor) list.push(question.unusedDistractor);
    return deterministicShuffle(list, `${question.id}-match`);
  }, [question]);

  const shuffledCodeLines = useMemo(() => {
    if (question.format !== 'arrange-code' || !question.orderedLines) return [];
    return deterministicShuffle(question.orderedLines, `${question.id}-code`);
  }, [question]);

  const shuffledDiagramLabels = useMemo(() => {
    if (question.format !== 'flow-diagram' || !question.diagramSteps) return [];
    return deterministicShuffle(
      question.diagramSteps.map(s => s.label),
      `${question.id}-flow`
    );
  }, [question]);

  const difficultyClass =
    question.difficulty === 'Easy'
      ? 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800/70'
      : question.difficulty === 'Medium'
      ? 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-800/70'
      : 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/40 dark:text-rose-300 dark:border-rose-800/70';

  const renderOrderedInteraction = (
    pool: string[],
    selected: string[],
    requiredCount: number,
    isCode: boolean
  ) => {
    const unused = pool.filter(item => !selected.includes(item));

    const add = (item: string) => {
      if (revealed || selected.length >= requiredCount) return;
      onChange([...selected, item]);
    };
    const remove = (idx: number) => {
      if (revealed) return;
      onChange(selected.filter((_, i) => i !== idx));
    };
    const move = (idx: number, dir: -1 | 1) => {
      if (revealed) return;
      const target = idx + dir;
      if (target < 0 || target >= selected.length) return;
      const next = [...selected];
      [next[idx], next[target]] = [next[target], next[idx]];
      onChange(next);
    };

    return (
      <div className="space-y-4">
        {/* Live SVG Flow Preview for Flow Diagram format */}
        {!isCode && (
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#0b1120] border border-slate-200 dark:border-slate-800 overflow-x-auto">
            <div className="flex items-center min-w-[540px] gap-1.5">
              {Array.from({ length: requiredCount }).map((_, slotIdx) => {
                const label = selected[slotIdx];
                const expectedLabel = question.diagramSteps?.[slotIdx]?.label;
                const slotStatus = revealed
                  ? label === expectedLabel
                    ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-200'
                    : 'border-rose-400 bg-rose-50 dark:bg-rose-950/40 text-rose-800 dark:text-rose-200'
                  : label
                  ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-500/20 text-indigo-900 dark:text-indigo-100'
                  : 'border-dashed border-slate-300 dark:border-slate-700 text-slate-400 dark:text-slate-500';
                return (
                  <React.Fragment key={slotIdx}>
                    <div
                      className={`flex-1 min-w-[92px] px-2.5 py-3 rounded-xl border-2 text-center transition-colors ${slotStatus}`}
                    >
                      <div className="text-[10px] font-bold uppercase tracking-wider opacity-70 mb-0.5">
                        Step {slotIdx + 1}
                      </div>
                      <div className="text-xs font-semibold leading-tight">
                        {label || 'Empty slot'}
                      </div>
                    </div>
                    {slotIdx < requiredCount - 1 && (
                      <ChevronRight className="w-4 h-4 text-slate-400 dark:text-slate-600 shrink-0" />
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </div>
        )}

        {/* Selected Slots */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-600 dark:text-slate-400">
            <span>
              Your Sequence ({selected.length}/{requiredCount})
            </span>
            {!revealed && selected.length > 0 && (
              <button
                type="button"
                onClick={() => onChange([])}
                className="inline-flex items-center gap-1 text-slate-500 hover:text-indigo-600 cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                Reset
              </button>
            )}
          </div>
          {selected.length === 0 ? (
            <div className="p-4 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 text-xs text-slate-400 dark:text-slate-500 text-center">
              Click items from the pool below to place them in order.
            </div>
          ) : (
            <div className="space-y-1.5">
              {selected.map((item, idx) => (
                <div
                  key={`${item}-${idx}`}
                  className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-xs ${
                    revealed
                      ? (isCode ? question.orderedLines?.[idx] : question.diagramSteps?.[idx]?.label) === item
                        ? 'border-emerald-400 bg-emerald-50/70 dark:bg-emerald-950/30 text-emerald-900 dark:text-emerald-200'
                        : 'border-rose-400 bg-rose-50/70 dark:bg-rose-950/30 text-rose-900 dark:text-rose-200'
                      : 'border-indigo-300 dark:border-indigo-700 bg-indigo-50/50 dark:bg-indigo-500/10 text-slate-800 dark:text-slate-100'
                  }`}
                >
                  <span className="w-5 h-5 rounded-md bg-indigo-600 text-white font-bold text-[11px] flex items-center justify-center shrink-0 tabular-nums">
                    {idx + 1}
                  </span>
                  <span className={`flex-1 min-w-0 ${isCode ? 'font-mono' : 'font-medium'} break-words`}>
                    {item}
                  </span>
                  {!revealed && (
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() => move(idx, -1)}
                        className="p-1 rounded hover:bg-slate-200 dark:hover:bg-slate-800 disabled:opacity-30 cursor-pointer"
                        aria-label="Move up"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={idx === selected.length - 1}
                        onClick={() => move(idx, 1)}
                        className="p-1 rounded hover:bg-slate-200 dark:hover:bg-slate-800 disabled:opacity-30 cursor-pointer"
                        aria-label="Move down"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => remove(idx)}
                        className="p-1 rounded text-rose-500 hover:bg-rose-100 dark:hover:bg-rose-950/40 cursor-pointer"
                        aria-label="Remove"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Available Pool */}
        {!revealed && unused.length > 0 && (
          <div className="space-y-1.5">
            <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              Available {isCode ? 'Statements' : 'Workflow Stages'} (click to add)
            </div>
            <div className="flex flex-wrap gap-2">
              {unused.map(item => (
                <button
                  key={item}
                  type="button"
                  disabled={selected.length >= requiredCount}
                  onClick={() => add(item)}
                  className={`px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0d1322] hover:border-indigo-400 dark:hover:border-indigo-500 text-left text-xs text-slate-700 dark:text-slate-200 transition-colors disabled:opacity-40 cursor-pointer ${
                    isCode ? 'font-mono' : 'font-medium'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-4">
      {/* Meta Row */}
      <div className="flex flex-wrap items-center gap-2 text-xs">
        {questionNumber !== undefined && (
          <span className="font-bold text-slate-900 dark:text-white tabular-nums">
            Q{questionNumber}.
          </span>
        )}
        <span className="px-2 py-0.5 rounded-md font-semibold bg-indigo-50 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border border-indigo-200/70 dark:border-indigo-500/30">
          {formatMeta.label}
        </span>
        <span className="px-2 py-0.5 rounded-md font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
          {categoryMeta.shortLabel}
        </span>
        <span className={`px-2 py-0.5 rounded-md font-medium border ${difficultyClass}`}>
          {question.difficulty}
        </span>
        <span className="ml-auto font-semibold text-slate-600 dark:text-slate-400 tabular-nums">
          {maxMarks} {maxMarks === 1 ? 'mark' : 'marks'}
        </span>
      </div>

      {/* Title & Prompt */}
      <div>
        <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-snug">
          {question.title}
        </h3>
        <p className="text-sm text-slate-700 dark:text-slate-300 mt-1.5 leading-relaxed">
          {question.prompt}
        </p>
      </div>

      {/* Attached HTML / JS / Buggy Code */}
      {question.htmlCode && <CodeBlock code={question.htmlCode} label="HTML Markup" />}
      {question.code && question.format !== 'debug-rewrite' && question.format !== 'programming' && (
        <CodeBlock code={question.code} label="JavaScript / CSS" />
      )}
      {question.buggyCode && <CodeBlock code={question.buggyCode} label="Buggy Code (Find & Rewrite)" />}

      {/* ================= FORMAT-SPECIFIC INTERACTION ================= */}

      {/* SINGLE-CHOICE: MCQ / TRUE-FALSE / SCENARIO */}
      {(question.format === 'mcq' || question.format === 'true-false' || question.format === 'scenario') &&
        question.options && (
          <div className={`grid gap-2.5 ${question.format === 'true-false' ? 'grid-cols-2' : 'grid-cols-1'}`}>
            {question.options.map((opt, i) => {
              const selected = value === i;
              const isCorrectOpt = i === question.correctIndex;
              let cls =
                'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-indigo-400';
              if (revealed) {
                if (isCorrectOpt) {
                  cls = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 font-semibold';
                } else if (selected && !isCorrectOpt) {
                  cls = 'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200';
                } else {
                  cls = 'border-slate-200 dark:border-slate-800 text-slate-400 dark:text-slate-500';
                }
              } else if (selected) {
                cls = 'border-indigo-500 bg-indigo-50 dark:bg-indigo-500/20 text-indigo-900 dark:text-indigo-100 font-semibold';
              }
              return (
                <button
                  key={i}
                  type="button"
                  disabled={revealed}
                  onClick={() => onChange(i)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl border text-left text-sm transition-colors ${revealed ? 'cursor-default' : 'cursor-pointer'} ${cls}`}
                >
                  {question.format !== 'true-false' && (
                    <span className="w-6 h-6 rounded-md bg-slate-100 dark:bg-slate-800 text-xs font-bold flex items-center justify-center shrink-0">
                      {String.fromCharCode(65 + i)}
                    </span>
                  )}
                  <span className="flex-1">{opt}</span>
                  {revealed && isCorrectOpt && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />}
                  {revealed && selected && !isCorrectOpt && <XCircle className="w-4 h-4 text-rose-600 shrink-0" />}
                </button>
              );
            })}
          </div>
        )}

      {/* MULTIPLE SELECT */}
      {question.format === 'multi-select' && question.options && (
        <div className="space-y-2">
          <div className="text-xs font-medium text-indigo-600 dark:text-indigo-400">
            Select all options that apply ({(question.correctIndices || []).length} required).
          </div>
          {question.options.map((opt, i) => {
            const arr = Array.isArray(value) ? (value as number[]) : [];
            const checked = arr.includes(i);
            const isCorrectOpt = (question.correctIndices || []).includes(i);
            let cls =
              'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-indigo-400';
            if (revealed) {
              if (isCorrectOpt) cls = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 font-semibold';
              else if (checked) cls = 'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200';
            } else if (checked) {
              cls = 'border-indigo-500 bg-indigo-50 dark:bg-indigo-500/20 text-indigo-900 dark:text-indigo-100 font-semibold';
            }
            return (
              <button
                key={i}
                type="button"
                disabled={revealed}
                onClick={() => {
                  const next = checked ? arr.filter(x => x !== i) : [...arr, i];
                  onChange(next);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl border text-left text-sm transition-colors ${revealed ? 'cursor-default' : 'cursor-pointer'} ${cls}`}
              >
                <span
                  className={`w-5 h-5 rounded border flex items-center justify-center shrink-0 ${
                    checked ? 'bg-indigo-600 border-indigo-600 text-white' : 'border-slate-400'
                  }`}
                >
                  {checked && <span className="text-xs font-bold">✓</span>}
                </span>
                <span className="flex-1">{opt}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* FILL IN THE BLANKS / COMPLETE MISSING CODE */}
      {(question.format === 'fill-blank' || question.format === 'complete-code') &&
        question.blankLabels && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {question.blankLabels.map((lbl, i) => {
              const arr = Array.isArray(value) ? (value as string[]) : [];
              return (
                <div key={lbl} className="space-y-1">
                  <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                    {lbl}
                  </label>
                  <input
                    type="text"
                    disabled={revealed}
                    value={arr[i] || ''}
                    onChange={e => {
                      const next = [...arr];
                      next[i] = e.target.value;
                      onChange(next);
                    }}
                    placeholder="Type exact keyword/expression..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0b1120] border border-slate-200 dark:border-slate-700 font-mono text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 disabled:opacity-75"
                  />
                  {revealed && question.acceptedBlanks?.[i] && (
                    <div className="text-[11px] font-mono text-emerald-700 dark:text-emerald-400">
                      Expected: {question.acceptedBlanks[i][0]}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

      {/* MATCHING */}
      {question.format === 'matching' && question.pairs && (
        <div className="space-y-2.5">
          {question.pairs.map(pair => {
            const map =
              typeof value === 'object' && value !== null && !Array.isArray(value)
                ? (value as Record<string, string>)
                : {};
            const picked = map[pair.prompt] || '';
            const right = revealed && picked === pair.match;
            const wrong = revealed && picked !== pair.match;
            return (
              <div
                key={pair.prompt}
                className={`grid grid-cols-1 md:grid-cols-2 gap-3 p-3 rounded-xl border ${
                  right
                    ? 'border-emerald-400 bg-emerald-50/60 dark:bg-emerald-950/25'
                    : wrong
                    ? 'border-rose-400 bg-rose-50/60 dark:bg-rose-950/25'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-[#0d1322]'
                }`}
              >
                <div className="flex items-center font-mono text-xs sm:text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {pair.prompt}
                </div>
                <div className="space-y-1">
                  <select
                    disabled={revealed}
                    value={picked}
                    onChange={e => onChange({ ...map, [pair.prompt]: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
                  >
                    <option value="">-- Select match --</option>
                    {shuffledMatches.map(opt => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  {wrong && (
                    <div className="text-[11px] text-emerald-700 dark:text-emerald-400 font-medium">
                      Correct: {pair.match}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ARRANGE CODE */}
      {question.format === 'arrange-code' && question.orderedLines &&
        renderOrderedInteraction(
          shuffledCodeLines,
          Array.isArray(value) ? (value as string[]) : [],
          question.requiredOrderCount ?? question.orderedLines.length,
          true
        )}

      {/* FLOW DIAGRAM (Arrange SVG OR Sketch Canvas) */}
      {question.format === 'flow-diagram' && question.diagramSteps && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex rounded-xl p-1 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setFlowMode('arrange')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                  flowMode === 'arrange'
                    ? 'bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 shadow-xs'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                <GitBranch className="w-3.5 h-3.5" />
                Arrange Flow (Auto-Graded)
              </button>
              <button
                type="button"
                onClick={() => setFlowMode('sketch')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                  flowMode === 'sketch'
                    ? 'bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 shadow-xs'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                <PenTool className="w-3.5 h-3.5" />
                Sketch Pad Canvas
              </button>
            </div>
            {question.diagramHint && !revealed && (
              <span className="inline-flex items-center gap-1 text-[11px] text-amber-600 dark:text-amber-400">
                <Lightbulb className="w-3.5 h-3.5" />
                {question.diagramHint}
              </span>
            )}
          </div>

          {flowMode === 'arrange' ? (
            renderOrderedInteraction(
              shuffledDiagramLabels,
              Array.isArray(value) ? (value as string[]) : [],
              question.diagramSteps.length,
              false
            )
          ) : (
            <FlowSketchCanvas
              questionId={question.id}
              initialDataUrl={sketchDataUrl}
              onChange={onSketchChange}
              readOnly={revealed}
            />
          )}
        </div>
      )}

      {/* COMPARE TECHNOLOGIES */}
      {question.format === 'compare' && question.compareHeaders && question.compareRows && (
        <div className="space-y-3">
          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
            <table className="w-full text-xs sm:text-sm">
              <thead className="bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-200">
                <tr>
                  {question.compareHeaders.map(h => (
                    <th key={h} className="px-3.5 py-2.5 text-left font-bold">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {question.compareRows.map((row, idx) => {
                  const map =
                    typeof value === 'object' && value !== null && !Array.isArray(value)
                      ? (value as Record<string, string>)
                      : {};
                  const renderCell = (col: 'A' | 'B', expected: string) => {
                    const isBlank = row.blankCol === col || row.blankCol === 'both';
                    if (!isBlank) {
                      return <span className="text-slate-700 dark:text-slate-300">{expected}</span>;
                    }
                    const key = `${idx}-${col}`;
                    const userVal = map[key] || '';
                    const isRight =
                      revealed && userVal.trim().toLowerCase() === expected.trim().toLowerCase();
                    return (
                      <div className="space-y-1">
                        <input
                          type="text"
                          disabled={revealed}
                          value={userVal}
                          onFocus={() => setActiveCompareCell(key)}
                          onChange={e => onChange({ ...map, [key]: e.target.value })}
                          placeholder="Click word bank or type..."
                          className={`w-full px-2.5 py-1.5 rounded-lg border text-xs font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/40 ${
                            revealed
                              ? isRight
                                ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/35 text-emerald-800 dark:text-emerald-200'
                                : 'border-rose-400 bg-rose-50 dark:bg-rose-950/35 text-rose-800 dark:text-rose-200'
                              : activeCompareCell === key
                              ? 'border-indigo-500 bg-indigo-50/40 dark:bg-indigo-500/10'
                              : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0b1120]'
                          }`}
                        />
                        {revealed && !isRight && (
                          <div className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                            Answer: {expected}
                          </div>
                        )}
                      </div>
                    );
                  };
                  return (
                    <tr key={row.criterion} className="bg-white dark:bg-[#111827]">
                      <td className="px-3.5 py-2.5 font-semibold text-slate-900 dark:text-slate-100">
                        {row.criterion}
                      </td>
                      <td className="px-3.5 py-2.5">{renderCell('A', row.colA)}</td>
                      <td className="px-3.5 py-2.5">{renderCell('B', row.colB)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {!revealed && question.compareWordBank && (
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Word Bank:
              </span>
              {question.compareWordBank.map(word => (
                <button
                  key={word}
                  type="button"
                  onClick={() => {
                    const map =
                      typeof value === 'object' && value !== null && !Array.isArray(value)
                        ? (value as Record<string, string>)
                        : {};
                    const targetKey =
                      activeCompareCell ||
                      question.compareRows!
                        .flatMap((r, i) => [
                          ...(r.blankCol === 'A' || r.blankCol === 'both' ? [`${i}-A`] : []),
                          ...(r.blankCol === 'B' || r.blankCol === 'both' ? [`${i}-B`] : [])
                        ])
                        .find(k => !(map[k] || '').trim());
                    if (targetKey) onChange({ ...map, [targetKey]: word });
                  }}
                  className="px-2.5 py-1 rounded-lg border border-indigo-200 dark:border-indigo-700 bg-indigo-50/70 dark:bg-indigo-500/10 text-xs font-medium text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-500/20 cursor-pointer"
                >
                  {word}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* OUTPUT PREDICTION / CALCULATION */}
      {(question.format === 'output' || question.format === 'calculation') && (
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
            {question.format === 'calculation' ? 'Enter Calculated Result' : 'Enter Exact Console Output'}
          </label>
          <input
            type="text"
            disabled={revealed}
            value={typeof value === 'string' ? value : ''}
            onChange={e => onChange(e.target.value)}
            placeholder={question.format === 'calculation' ? 'e.g. 310' : 'e.g. 1 4 3 2'}
            className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0b1120] border border-slate-200 dark:border-slate-700 font-mono text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 disabled:opacity-75"
          />
        </div>
      )}

      {/* SHORT CONCEPTUAL DIFFERENCE */}
      {question.format === 'short-diff' && (
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
            Your One-Sentence Answer
          </label>
          <textarea
            disabled={revealed}
            rows={3}
            value={typeof value === 'string' ? value : ''}
            onChange={e => onChange(e.target.value)}
            placeholder="Write one clear, technically accurate sentence..."
            className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-[#0b1120] border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 disabled:opacity-75"
          />
        </div>
      )}

      {/* DEBUG & REWRITE / PROGRAMMING */}
      {(question.format === 'debug-rewrite' || question.format === 'programming') && (
        <div className="space-y-2">
          <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
            <AlertCircle className="w-3.5 h-3.5 text-indigo-500" />
            <span>
              {question.format === 'debug-rewrite'
                ? 'Rewrite the corrected JavaScript/JSON below.'
                : 'Write your JavaScript implementation below.'}
            </span>
          </div>
          <textarea
            disabled={revealed}
            rows={question.format === 'programming' ? 8 : 6}
            spellCheck={false}
            value={
              typeof value === 'string'
                ? value
                : question.format === 'programming'
                ? question.starterCode || ''
                : question.buggyCode || ''
            }
            onChange={e => onChange(e.target.value)}
            className="code-editor w-full p-4 rounded-xl bg-[#0b1120] text-slate-100 border border-slate-800 text-[13px] font-mono leading-relaxed focus:outline-none focus:ring-2 focus:ring-indigo-500/40 disabled:opacity-80"
          />
        </div>
      )}

      {/* ================= POST-SUBMISSION EXPLANATION & RUBRIC ================= */}
      {revealed && evalResult && (
        <div
          className={`rounded-2xl p-4 sm:p-5 border space-y-3 ${
            evalResult.isCorrect
              ? 'bg-emerald-50/70 dark:bg-emerald-950/25 border-emerald-300 dark:border-emerald-800'
              : evalResult.isPartial
              ? 'bg-amber-50/70 dark:bg-amber-950/25 border-amber-300 dark:border-amber-800'
              : 'bg-rose-50/70 dark:bg-rose-950/25 border-rose-300 dark:border-rose-800'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2 text-sm font-bold">
              {evalResult.isCorrect ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              ) : evalResult.isPartial ? (
                <AlertCircle className="w-4 h-4 text-amber-600 dark:text-amber-400" />
              ) : (
                <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400" />
              )}
              <span className="text-slate-900 dark:text-white">
                {evalResult.isCorrect
                  ? 'Correct!'
                  : evalResult.isPartial
                  ? 'Partially Correct'
                  : evalResult.isAnswered
                  ? 'Needs Review'
                  : 'Unanswered'}
              </span>
              {evalResult.feedbackNote && (
                <span className="text-xs font-normal text-slate-600 dark:text-slate-300">
                  · {evalResult.feedbackNote}
                </span>
              )}
            </div>
            <span className="text-xs font-bold tabular-nums text-slate-800 dark:text-slate-200">
              {evalResult.earned}/{evalResult.maxMarks} marks
            </span>
          </div>

          {(question.format === 'short-diff' ||
            question.format === 'debug-rewrite' ||
            question.format === 'programming') && (
            <div className="text-[11px] text-slate-600 dark:text-slate-400 italic">
              Note: Checked via keyword rubric only — compare your response against the model answer below for accurate self-assessment.
            </div>
          )}

          {/* Expected Output / Reference / Corrected Code */}
          {question.expectedOutput && (
            <div className="p-2.5 rounded-lg bg-[#0b1120] text-emerald-300 font-mono text-xs">
              Expected Answer: {question.expectedOutput}
            </div>
          )}
          {question.correctedCode && (
            <CodeBlock code={question.correctedCode} label="Corrected Code" />
          )}
          {question.referenceAnswer && (
            <div className="p-3 rounded-xl bg-white/85 dark:bg-[#0d1322] border border-slate-200/70 dark:border-slate-800 space-y-1">
              <div className="text-xs font-bold text-slate-900 dark:text-white">Reference Solution</div>
              {question.format === 'programming' ? (
                <CodeBlock code={question.referenceAnswer} label="JavaScript" />
              ) : (
                <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                  {question.referenceAnswer}
                </p>
              )}
            </div>
          )}

          {/* Correct Flow / Code Order */}
          {question.format === 'flow-diagram' && question.diagramSteps && (
            <div className="p-3 rounded-xl bg-white/85 dark:bg-[#0d1322] border border-slate-200/70 dark:border-slate-800 space-y-1.5">
              <div className="text-xs font-bold text-slate-900 dark:text-white">Correct Flow Explanation</div>
              <ol className="space-y-1 text-xs text-slate-700 dark:text-slate-300 list-decimal list-inside">
                {question.diagramSteps.map(s => (
                  <li key={s.label}>
                    <span className="font-semibold text-slate-900 dark:text-white">{s.label}:</span>{' '}
                    {s.detail}
                  </li>
                ))}
              </ol>
            </div>
          )}
          {question.format === 'arrange-code' && question.orderedLines && (
            <div className="p-3 rounded-xl bg-white/85 dark:bg-[#0d1322] border border-slate-200/70 dark:border-slate-800 space-y-1.5">
              <div className="text-xs font-bold text-slate-900 dark:text-white">Correct Execution Order</div>
              <ol className="space-y-1 font-mono text-xs text-emerald-700 dark:text-emerald-300 list-decimal list-inside">
                {question.orderedLines
                  .slice(0, question.requiredOrderCount ?? question.orderedLines.length)
                  .map(line => (
                    <li key={line}>{line}</li>
                  ))}
              </ol>
              {question.unusedLineNote && (
                <p className="text-[11px] text-slate-500 dark:text-slate-400 italic pt-1">
                  {question.unusedLineNote}
                </p>
              )}
            </div>
          )}

          {/* Step-by-step execution trace */}
          {question.stepByStep && question.stepByStep.length > 0 && (
            <div className="p-3 rounded-xl bg-white/85 dark:bg-[#0d1322] border border-slate-200/70 dark:border-slate-800 space-y-1">
              <div className="text-xs font-bold text-slate-900 dark:text-white">Step-by-Step Trace</div>
              <ol className="space-y-0.5 text-xs text-slate-700 dark:text-slate-300 list-decimal list-inside">
                {question.stepByStep.map(step => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </div>
          )}

          <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
            <span className="font-bold text-slate-900 dark:text-white">Explanation: </span>
            {question.explanation}
          </p>
          {question.whyWrong && (
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              <span className="font-semibold text-slate-800 dark:text-slate-200">Why distractors are wrong: </span>
              {question.whyWrong}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
