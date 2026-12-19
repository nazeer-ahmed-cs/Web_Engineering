import React, { useState } from 'react';
import { Eye, Lightbulb, ArrowLeft, ArrowRight, CheckCircle2, XCircle } from 'lucide-react';
import { outputChallenges } from '../data/outputChallenges';
import { CodeBlock } from './CodeBlock';

interface OutputPredictorViewProps {
  solvedIds: string[];
  onMarkSolved: (id: string) => void;
}

function normalize(str: string): string {
  return str.trim().replace(/\s+/g, ' ').toLowerCase();
}

export function OutputPredictorView({ solvedIds, onMarkSolved }: OutputPredictorViewProps) {
  const [index, setIndex] = useState(0);
  const [prediction, setPrediction] = useState('');
  const [revealed, setRevealed] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [checkedResult, setCheckedResult] = useState<'correct' | 'incorrect' | null>(null);

  const challenge = outputChallenges[index];
  const isSolved = solvedIds.includes(challenge.id);

  const checkPrediction = () => {
    const userNorm = normalize(prediction);
    const validSet = [
      normalize(challenge.expectedOutput),
      ...(challenge.acceptedAnswers || []).map(normalize)
    ];
    const match = userNorm.length > 0 && validSet.includes(userNorm);
    setCheckedResult(match ? 'correct' : 'incorrect');
    setRevealed(true);
    if (match) {
      onMarkSolved(challenge.id);
    }
  };

  const goTo = (nextIdx: number) => {
    setIndex(nextIdx);
    setPrediction('');
    setRevealed(false);
    setShowHint(false);
    setCheckedResult(null);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-view-enter">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
            Predict the Output
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Trace JavaScript execution mentally and enter the exact output before revealing the answer.
          </p>
        </div>
        <div className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 tabular-nums shrink-0">
          {solvedIds.length}/{outputChallenges.length} solved
        </div>
      </div>

      {/* Challenge Selector Dots */}
      <div className="flex flex-wrap gap-1.5">
        {outputChallenges.map((c, i) => {
          const solved = solvedIds.includes(c.id);
          const active = i === index;
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => goTo(i)}
              className={`w-8 h-8 rounded-lg text-xs font-semibold tabular-nums border transition-colors cursor-pointer ${
                active
                  ? 'bg-indigo-600 text-white border-indigo-600'
                  : solved
                  ? 'bg-emerald-50 dark:bg-emerald-950/35 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800'
                  : 'bg-white dark:bg-[#111827] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-indigo-400'
              }`}
            >
              {i + 1}
            </button>
          );
        })}
      </div>

      {/* Main Card */}
      <div className="rounded-2xl p-6 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
          <span>
            Challenge {index + 1} of {outputChallenges.length} · {challenge.topic} · {challenge.difficulty}
          </span>
          {isSolved && (
            <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-semibold">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Solved
            </span>
          )}
        </div>

        <CodeBlock code={challenge.code} label="What will this print?" />

        <div className="space-y-2">
          <label htmlFor="prediction-input" className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
            Your Prediction
          </label>
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              id="prediction-input"
              type="text"
              value={prediction}
              onChange={e => setPrediction(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && prediction.trim() && checkPrediction()}
              placeholder="Enter exact console output..."
              className="flex-1 px-4 py-2.5 rounded-lg bg-slate-50 dark:bg-[#0b1120] border border-slate-200 dark:border-slate-700 font-mono text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
            />
            <button
              type="button"
              onClick={checkPrediction}
              className="px-5 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold cursor-pointer whitespace-nowrap"
            >
              Check Prediction
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowHint(h => !h)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
            {showHint ? 'Hide Hint' : 'Show Hint'}
          </button>
          <button
            type="button"
            onClick={() => setRevealed(r => !r)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" />
            {revealed ? 'Hide Answer' : 'Reveal Answer'}
          </button>
        </div>

        {showHint && (
          <div className="p-3.5 rounded-xl bg-amber-50/80 dark:bg-amber-950/25 border border-amber-200 dark:border-amber-800/60 text-xs text-amber-900 dark:text-amber-200">
            <span className="font-semibold">Hint: </span>
            {challenge.hint}
          </div>
        )}

        {revealed && (
          <div
            className={`p-5 rounded-xl border space-y-2 ${
              checkedResult === 'correct'
                ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800'
                : checkedResult === 'incorrect'
                ? 'bg-rose-50 dark:bg-rose-950/30 border-rose-200 dark:border-rose-800'
                : 'bg-slate-50 dark:bg-[#0d1322] border-slate-200 dark:border-slate-800'
            }`}
          >
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
              {checkedResult === 'correct' && <CheckCircle2 className="w-4 h-4 text-emerald-500" />}
              {checkedResult === 'incorrect' && <XCircle className="w-4 h-4 text-rose-500" />}
              <span>
                {checkedResult === 'correct'
                  ? 'Exact Match!'
                  : checkedResult === 'incorrect'
                  ? 'Not quite — check the answer below:'
                  : 'Expected Output'}
              </span>
            </div>
            <pre className="p-3 rounded-lg bg-[#0b1120] text-emerald-300 font-mono text-sm">
              {challenge.expectedOutput}
            </pre>
            <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed pt-1">
              <span className="font-semibold">Explanation: </span>
              {challenge.explanation}
            </p>
          </div>
        )}

        <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <button
            type="button"
            disabled={index === 0}
            onClick={() => goTo(index - 1)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-200 disabled:opacity-40 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Previous
          </button>
          <button
            type="button"
            disabled={index === outputChallenges.length - 1}
            onClick={() => goTo(index + 1)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold disabled:opacity-40 cursor-pointer"
          >
            Next Question
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
