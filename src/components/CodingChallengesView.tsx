import React, { useState, useEffect, useRef } from 'react';
import { Play, CheckCircle2, Lightbulb, Eye, RotateCcw } from 'lucide-react';
import { codingChallenges } from '../data/codingChallenges';
import { Difficulty } from '../types/course';
import { buildSandboxSrcDoc } from '../utils/sandboxRunner';
import { CodeBlock } from './CodeBlock';

interface CodingChallengesViewProps {
  initialChallengeId?: string | null;
  completedIds: string[];
  onToggleCompleted: (id: string, forceComplete?: boolean) => void;
}

export function CodingChallengesView({
  initialChallengeId,
  completedIds,
  onToggleCompleted
}: CodingChallengesViewProps) {
  const [diffFilter, setDiffFilter] = useState<'all' | Difficulty>('all');
  const [selectedId, setSelectedId] = useState<string>(initialChallengeId || codingChallenges[0].id);
  const [code, setCode] = useState<string>(() => {
    const ch = codingChallenges.find(c => c.id === (initialChallengeId || codingChallenges[0].id)) || codingChallenges[0];
    return ch.starterCode;
  });
  const [outputLines, setOutputLines] = useState<{ type: 'log' | 'warn' | 'error'; text: string }[]>([]);
  const [hintsShown, setHintsShown] = useState(0);
  const [showSolution, setShowSolution] = useState(false);
  const [iframeSrcDoc, setIframeSrcDoc] = useState('');
  const [iframeKey, setIframeKey] = useState(0);
  const runIdRef = useRef('');

  const filtered = codingChallenges.filter(c => diffFilter === 'all' || c.difficulty === diffFilter);
  const active = codingChallenges.find(c => c.id === selectedId) || codingChallenges[0];
  const isCompleted = completedIds.includes(active.id);

  useEffect(() => {
    if (initialChallengeId) {
      const target = codingChallenges.find(c => c.id === initialChallengeId);
      if (target) {
        setSelectedId(target.id);
        setCode(target.starterCode);
        setOutputLines([]);
        setHintsShown(0);
        setShowSolution(false);
      }
    }
  }, [initialChallengeId]);

  useEffect(() => {
    const onMsg = (event: MessageEvent) => {
      const d = event.data;
      if (!d || d.source !== 'csc352-sandbox' || d.runId !== runIdRef.current) return;
      if (d.type === 'clear') {
        setOutputLines([]);
      } else if (d.type === 'done') {
        return;
      } else {
        setOutputLines(prev => [...prev, { type: d.type, text: d.text ?? '' }]);
        if (typeof d.text === 'string' && d.text.startsWith('PASS:')) {
          onToggleCompleted(active.id, true);
        }
      }
    };
    window.addEventListener('message', onMsg);
    return () => window.removeEventListener('message', onMsg);
  }, [active.id, onToggleCompleted]);

  const handleSelectChallenge = (id: string) => {
    const ch = codingChallenges.find(c => c.id === id);
    if (!ch) return;
    setSelectedId(ch.id);
    setCode(ch.starterCode);
    setOutputLines([]);
    setHintsShown(0);
    setShowSolution(false);
  };

  const runWithTests = (includeTests: boolean) => {
    const runId = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    runIdRef.current = runId;
    setOutputLines([]);
    setIframeSrcDoc(buildSandboxSrcDoc(code, runId, includeTests ? active.testScript : undefined));
    setIframeKey(k => k + 1);
  };

  return (
    <div className="space-y-6 animate-view-enter">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
            Coding Challenges
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Solve 15 exam-ready programming exercises across Easy, Medium, and Hard difficulty tiers.
          </p>
        </div>
        <div className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 tabular-nums shrink-0">
          {completedIds.length}/{codingChallenges.length} completed
        </div>
      </div>

      {/* Difficulty filter */}
      <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-200/70 dark:bg-[#111827] border border-slate-200 dark:border-slate-800 w-fit">
        {(['all', 'Easy', 'Medium', 'Hard'] as const).map(d => (
          <button
            key={d}
            type="button"
            onClick={() => setDiffFilter(d)}
            className={`px-3.5 py-1.5 text-xs font-medium rounded-lg capitalize cursor-pointer ${
              diffFilter === d
                ? 'bg-white dark:bg-indigo-600 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            {d === 'all' ? 'All (15)' : d}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Challenge List */}
        <div className="lg:col-span-4 space-y-2">
          {filtered.map(ch => {
            const done = completedIds.includes(ch.id);
            const selected = ch.id === active.id;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => handleSelectChallenge(ch.id)}
                className={`w-full text-left p-3.5 rounded-xl border transition-colors cursor-pointer ${
                  selected
                    ? 'bg-indigo-50 border-indigo-400 dark:bg-indigo-500/15 dark:border-indigo-500'
                    : 'bg-white dark:bg-[#111827] border-slate-200 dark:border-slate-800 hover:border-indigo-300'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                  <span className={
                    ch.difficulty === 'Easy'
                      ? 'text-emerald-600 dark:text-emerald-400 font-semibold'
                      : ch.difficulty === 'Medium'
                      ? 'text-amber-600 dark:text-amber-400 font-semibold'
                      : 'text-rose-600 dark:text-rose-400 font-semibold'
                  }>
                    {ch.difficulty}
                  </span>
                  {done && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />}
                </div>
                <div className="text-sm font-semibold text-slate-900 dark:text-white mt-0.5">
                  {ch.title}
                </div>
              </button>
            );
          })}
        </div>

        {/* Right: Problem Statement + Editor + Runner */}
        <div className="lg:col-span-8 space-y-4">
          <div className="rounded-2xl p-6 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  {active.difficulty} Challenge
                </div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white mt-0.5">
                  {active.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onToggleCompleted(active.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold cursor-pointer ${
                  isCompleted
                    ? 'bg-emerald-600 text-white'
                    : 'border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                {isCompleted ? 'Completed' : 'Mark Completed'}
              </button>
            </div>

            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {active.problemStatement}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-lg bg-slate-50 dark:bg-[#0d1322] border border-slate-200/70 dark:border-slate-800">
                <div className="font-semibold text-slate-700 dark:text-slate-300 mb-1">Example Input</div>
                <code className="font-mono text-indigo-600 dark:text-indigo-300">{active.exampleInput}</code>
              </div>
              <div className="p-3 rounded-lg bg-slate-50 dark:bg-[#0d1322] border border-slate-200/70 dark:border-slate-800">
                <div className="font-semibold text-slate-700 dark:text-slate-300 mb-1">Expected Output</div>
                <pre className="font-mono text-emerald-600 dark:text-emerald-300 whitespace-pre-wrap">{active.expectedOutput}</pre>
              </div>
            </div>

            <div>
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5">Requirements</div>
              <ul className="space-y-1 text-xs text-slate-600 dark:text-slate-300">
                {active.requirements.map((req, i) => (
                  <li key={i}>• {req}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Code Editor */}
          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-[#0b1120]">
            <div className="px-4 py-2.5 bg-[#0f172a] border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs text-slate-400">Solution Editor</span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => runWithTests(false)}
                  className="px-3 py-1.5 text-xs font-medium rounded-md text-slate-200 hover:bg-slate-800 cursor-pointer"
                >
                  Run Only
                </button>
                <button
                  type="button"
                  onClick={() => runWithTests(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5" />
                  Run &amp; Check Tests
                </button>
                <button
                  type="button"
                  onClick={() => { setCode(active.starterCode); setOutputLines([]); }}
                  className="p-1.5 text-slate-400 hover:text-white cursor-pointer"
                  aria-label="Reset starter code"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
            <textarea
              value={code}
              onChange={e => setCode(e.target.value)}
              spellCheck={false}
              className="code-editor w-full min-h-[220px] p-4 bg-[#0b1120] text-slate-100 text-[13px] leading-relaxed focus:outline-none thin-scroll"
            />
            <div className="border-t border-slate-800 p-4 font-mono text-xs space-y-1.5 min-h-[84px]">
              <div className="text-slate-500 mb-1">Console Output</div>
              {outputLines.length === 0 ? (
                <div className="text-slate-500">Click &ldquo;Run &amp; Check Tests&rdquo; to verify your solution.</div>
              ) : (
                outputLines.map((line, i) => (
                  <pre
                    key={i}
                    className={`whitespace-pre-wrap ${
                      line.type === 'error'
                        ? 'text-rose-400'
                        : line.text.startsWith('PASS:')
                        ? 'text-emerald-400 font-semibold'
                        : 'text-slate-200'
                    }`}
                  >
                    {line.type === 'error' ? '[ERROR] ' : '> '}
                    {line.text}
                  </pre>
                ))
              )}
            </div>
          </div>

          {/* Hints & Solution */}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              disabled={hintsShown >= active.hints.length}
              onClick={() => setHintsShown(h => h + 1)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40 cursor-pointer"
            >
              <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
              {hintsShown < active.hints.length ? `Show Hint (${hintsShown}/${active.hints.length})` : 'All Hints Shown'}
            </button>
            <button
              type="button"
              onClick={() => setShowSolution(s => !s)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5" />
              {showSolution ? 'Hide Solution' : 'Reveal Solution'}
            </button>
          </div>

          {hintsShown > 0 && (
            <div className="p-4 rounded-xl bg-amber-50/70 dark:bg-amber-950/25 border border-amber-200 dark:border-amber-800/60 space-y-1.5 text-xs text-amber-900 dark:text-amber-200">
              {active.hints.slice(0, hintsShown).map((hint, i) => (
                <div key={i}>
                  <span className="font-semibold">Hint {i + 1}: </span>
                  {hint}
                </div>
              ))}
            </div>
          )}

          {showSolution && (
            <div className="space-y-3">
              <CodeBlock code={active.solution} label="Reference Solution" />
              <p className="text-xs text-slate-600 dark:text-slate-300 p-3.5 rounded-lg bg-slate-50 dark:bg-[#111827] border border-slate-200 dark:border-slate-800">
                <span className="font-semibold text-slate-900 dark:text-white">Explanation: </span>
                {active.explanation}
              </p>
            </div>
          )}
        </div>
      </div>

      {iframeSrcDoc && (
        <iframe
          key={iframeKey}
          title="Challenge test sandbox"
          sandbox="allow-scripts"
          srcDoc={iframeSrcDoc}
          className="hidden"
        />
      )}
    </div>
  );
}
