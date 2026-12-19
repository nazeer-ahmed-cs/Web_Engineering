import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Play, RotateCcw, Trash2, Copy, Check } from 'lucide-react';
import { playgroundExamples } from '../data/playgroundExamples';
import { buildSandboxSrcDoc } from '../utils/sandboxRunner';

interface ConsoleEntry {
  id: number;
  type: 'log' | 'warn' | 'error';
  text: string;
}

interface JsPlaygroundViewProps {
  initialCode?: string | null;
  onClearInitialCode?: () => void;
}

export function JsPlaygroundView({ initialCode, onClearInitialCode }: JsPlaygroundViewProps) {
  const [activeExampleId, setActiveExampleId] = useState<string>(playgroundExamples[0].id);
  const [code, setCode] = useState<string>(initialCode || playgroundExamples[0].code);
  const [entries, setEntries] = useState<ConsoleEntry[]>([]);
  const [copied, setCopied] = useState(false);
  const [running, setRunning] = useState(false);
  const [iframeSrcDoc, setIframeSrcDoc] = useState<string>('');
  const [iframeKey, setIframeKey] = useState(0);
  const runIdRef = useRef<string>('');
  const entryCounter = useRef(0);

  useEffect(() => {
    if (initialCode) {
      setCode(initialCode);
      setActiveExampleId('custom');
      onClearInitialCode?.();
    }
  }, [initialCode, onClearInitialCode]);

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      const data = event.data;
      if (!data || data.source !== 'csc352-sandbox' || data.runId !== runIdRef.current) {
        return;
      }
      if (data.type === 'clear') {
        setEntries([]);
      } else if (data.type === 'done') {
        setRunning(false);
      } else {
        setEntries(prev => [
          ...prev,
          { id: ++entryCounter.current, type: data.type, text: data.text ?? '' }
        ]);
      }
    };
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  const runCode = useCallback(() => {
    const runId = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    runIdRef.current = runId;
    setEntries([]);
    setRunning(true);
    setIframeSrcDoc(buildSandboxSrcDoc(code, runId));
    setIframeKey(k => k + 1);
  }, [code]);

  const handleLoadExample = (id: string) => {
    const ex = playgroundExamples.find(e => e.id === id);
    if (!ex) return;
    setActiveExampleId(id);
    setCode(ex.code);
    setEntries([]);
  };

  const handleReset = () => {
    const ex = playgroundExamples.find(e => e.id === activeExampleId) || playgroundExamples[0];
    setCode(ex.code);
    setEntries([]);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // ignore
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
      e.preventDefault();
      runCode();
    }
  };

  return (
    <div className="space-y-5 animate-view-enter">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
            JavaScript Code Playground
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Write and execute JavaScript safely inside an isolated browser sandbox. Press Ctrl/Cmd + Enter to run.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={runCode}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
          >
            <Play className="w-4 h-4" />
            {running ? 'Running...' : 'Run Code'}
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer whitespace-nowrap"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? 'Copied' : 'Copy Code'}
          </button>
        </div>
      </div>

      {/* Preloaded example selector */}
      <div className="flex flex-wrap items-center gap-1.5">
        {playgroundExamples.map(ex => (
          <button
            key={ex.id}
            type="button"
            onClick={() => handleLoadExample(ex.id)}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
              activeExampleId === ex.id
                ? 'bg-indigo-600 text-white border-indigo-600'
                : 'bg-white dark:bg-[#111827] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-indigo-400'
            }`}
          >
            {ex.category}
          </button>
        ))}
      </div>

      {/* Editor + Console split */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-[#0b1120] flex flex-col">
          <div className="px-4 py-2.5 bg-[#0f172a] border-b border-slate-800 flex items-center justify-between text-xs text-slate-400">
            <span>Editor · script.js</span>
            <span>
              {activeExampleId === 'custom'
                ? 'Custom snippet'
                : playgroundExamples.find(e => e.id === activeExampleId)?.title}
            </span>
          </div>
          <textarea
            value={code}
            onChange={e => setCode(e.target.value)}
            onKeyDown={handleKeyDown}
            spellCheck={false}
            aria-label="JavaScript code editor"
            className="code-editor flex-1 min-h-[380px] p-4 bg-[#0b1120] text-slate-100 text-[13px] leading-relaxed resize-y focus:outline-none thin-scroll"
          />
        </div>

        <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-[#0b1120] flex flex-col">
          <div className="px-4 py-2.5 bg-[#0f172a] border-b border-slate-800 flex items-center justify-between">
            <span className="text-xs text-slate-400">Output Console</span>
            <button
              type="button"
              onClick={() => setEntries([])}
              className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-white cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Clear Output
            </button>
          </div>
          <div className="flex-1 min-h-[380px] max-h-[540px] overflow-y-auto thin-scroll p-4 font-mono text-[13px] space-y-2">
            {entries.length === 0 ? (
              <div className="text-slate-500 text-xs">
                Click &ldquo;Run Code&rdquo; to execute your JavaScript inside the isolated sandbox iframe.
              </div>
            ) : (
              entries.map(entry => (
                <pre
                  key={entry.id}
                  className={`whitespace-pre-wrap break-words px-3 py-2 rounded-lg border ${
                    entry.type === 'error'
                      ? 'bg-rose-950/40 border-rose-800/60 text-rose-300'
                      : entry.type === 'warn'
                      ? 'bg-amber-950/40 border-amber-800/60 text-amber-300'
                      : 'bg-slate-900/80 border-slate-800 text-emerald-300'
                  }`}
                >
                  {entry.type === 'error' ? '[ERROR] ' : entry.type === 'warn' ? '[WARN] ' : '> '}
                  {entry.text}
                </pre>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Hidden isolated execution iframe (strictly allow-scripts only, no allow-same-origin) */}
      {iframeSrcDoc && (
        <iframe
          key={iframeKey}
          title="JavaScript execution sandbox"
          sandbox="allow-scripts"
          srcDoc={iframeSrcDoc}
          className="hidden"
        />
      )}
    </div>
  );
}
