import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Play, RotateCcw, Trash2, Copy, Check, Eye, Code2 } from 'lucide-react';
import { playgroundExamples } from '../data/playgroundExamples';
import { buildSandboxSrcDoc, buildWebSandboxSrcDoc } from '../utils/sandboxRunner';
import { CodeBlock } from './CodeBlock';

interface ConsoleEntry {
  id: number;
  type: 'log' | 'warn' | 'error';
  text: string;
}

interface WebExercise {
  id: string;
  title: string;
  prompt: string;
  html: string;
  css: string;
  js: string;
}

const WEB_EXERCISES: WebExercise[] = [
  {
    id: 'ex-dom-counter',
    title: 'Interactive DOM Counter',
    prompt: 'Try changing the button step from +1 to +5, or add a Reset button.',
    html: `<div class="card">
  <h2>Live Counter</h2>
  <p id="count">0</p>
  <button id="inc">Increment (+1)</button>
</div>`,
    css: `.card {
  max-width: 300px;
  padding: 20px;
  border-radius: 14px;
  background: #f1f5f9;
  font-family: system-ui, sans-serif;
  text-align: center;
}
#count {
  font-size: 40px;
  font-weight: 800;
  color: #4f46e5;
  margin: 12px 0;
}
button {
  padding: 10px 18px;
  border: 0;
  border-radius: 8px;
  background: #4f46e5;
  color: white;
  font-weight: 600;
  cursor: pointer;
}`,
    js: `let count = 0;
const display = document.querySelector("#count");
const btn = document.querySelector("#inc");

btn.addEventListener("click", () => {
  count++;
  display.textContent = count;
  console.log("Counter updated:", count);
});`
  },
  {
    id: 'ex-todo-list',
    title: 'Dynamic Task List',
    prompt: 'Edit the code to also allow removing tasks or highlighting completed ones.',
    html: `<h3>CSC-352 Study Tasks</h3>
<form id="form">
  <input id="taskInput" placeholder="Add a topic..." />
  <button type="submit">Add</button>
</form>
<ul id="list"></ul>`,
    css: `form { display: flex; gap: 8px; margin-bottom: 12px; }
input {
  flex: 1; padding: 8px 10px;
  border: 1px solid #cbd5e1; border-radius: 8px;
}
button {
  padding: 8px 14px; border: 0; border-radius: 8px;
  background: #0f172a; color: white; cursor: pointer;
}
ul { padding-left: 18px; line-height: 1.9; }`,
    js: `const form = document.querySelector("#form");
const input = document.querySelector("#taskInput");
const list = document.querySelector("#list");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const value = input.value.trim();
  if (!value) return;
  const li = document.createElement("li");
  li.textContent = value;
  list.append(li);
  console.log("Added task:", value);
  input.value = "";
});`
  },
  {
    id: 'ex-array-render',
    title: 'Array .filter() & .map() UI',
    prompt: 'Change the passing threshold from 60 to 80 and re-run to update the list.',
    html: `<h3>Passed Students</h3>
<div id="output"></div>`,
    css: `.row {
  padding: 8px 12px; margin-bottom: 6px;
  border-radius: 8px; background: #ecfdf5;
  color: #065f46; font-weight: 600;
}`,
    js: `const students = [
  { name: "Hira", score: 88 },
  { name: "Bilal", score: 54 },
  { name: "Sana", score: 91 },
  { name: "Usman", score: 72 }
];

const passed = students.filter(s => s.score >= 60);
const out = document.querySelector("#output");
passed.forEach(s => {
  const div = document.createElement("div");
  div.className = "row";
  div.textContent = s.name + " — " + s.score + "%";
  out.append(div);
});
console.log("Passed count:", passed.length);`
  }
];

interface JsPlaygroundViewProps {
  initialCode?: string | null;
  onClearInitialCode?: () => void;
}

export function JsPlaygroundView({ initialCode, onClearInitialCode }: JsPlaygroundViewProps) {
  const [mode, setMode] = useState<'js' | 'web'>('web');
  const [activeExampleId, setActiveExampleId] = useState<string>(playgroundExamples[0].id);
  const [activeExerciseId, setActiveExerciseId] = useState<string>(WEB_EXERCISES[0].id);
  const [activeTab, setActiveTab] = useState<'html' | 'css' | 'js'>('js');
  const [highlightView, setHighlightView] = useState(false);

  const [html, setHtml] = useState<string>(WEB_EXERCISES[0].html);
  const [css, setCss] = useState<string>(WEB_EXERCISES[0].css);
  const [code, setCode] = useState<string>(initialCode || WEB_EXERCISES[0].js);

  const [entries, setEntries] = useState<ConsoleEntry[]>([]);
  const [copied, setCopied] = useState(false);
  const [running, setRunning] = useState(false);
  const [iframeSrcDoc, setIframeSrcDoc] = useState<string>('');
  const [iframeKey, setIframeKey] = useState(0);
  const runIdRef = useRef<string>('');
  const entryCounter = useRef(0);

  useEffect(() => {
    if (initialCode) {
      setMode('js');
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
    setIframeSrcDoc(
      mode === 'web' ? buildWebSandboxSrcDoc(html, css, code, runId) : buildSandboxSrcDoc(code, runId)
    );
    setIframeKey(k => k + 1);
  }, [mode, html, css, code]);

  // Auto-run initial web example once on mount
  useEffect(() => {
    const runId = `init-${Date.now()}`;
    runIdRef.current = runId;
    setIframeSrcDoc(buildWebSandboxSrcDoc(WEB_EXERCISES[0].html, WEB_EXERCISES[0].css, WEB_EXERCISES[0].js, runId));
  }, []);

  const handleLoadJsExample = (id: string) => {
    const ex = playgroundExamples.find(e => e.id === id);
    if (!ex) return;
    setMode('js');
    setActiveExampleId(id);
    setCode(ex.code);
    setEntries([]);
  };

  const handleLoadExercise = (id: string) => {
    const ex = WEB_EXERCISES.find(e => e.id === id);
    if (!ex) return;
    setMode('web');
    setActiveExerciseId(id);
    setHtml(ex.html);
    setCss(ex.css);
    setCode(ex.js);
    setEntries([]);
    const runId = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    runIdRef.current = runId;
    setIframeSrcDoc(buildWebSandboxSrcDoc(ex.html, ex.css, ex.js, runId));
    setIframeKey(k => k + 1);
  };

  const handleReset = () => {
    if (mode === 'web') {
      handleLoadExercise(activeExerciseId);
    } else {
      const ex = playgroundExamples.find(e => e.id === activeExampleId) || playgroundExamples[0];
      setCode(ex.code);
      setEntries([]);
    }
  };

  const handleCopy = async () => {
    const textToCopy =
      mode === 'web'
        ? activeTab === 'html'
          ? html
          : activeTab === 'css'
          ? css
          : code
        : code;
    try {
      await navigator.clipboard.writeText(textToCopy);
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

  const activeExercise = WEB_EXERCISES.find(e => e.id === activeExerciseId) || WEB_EXERCISES[0];

  return (
    <div className="space-y-5 animate-view-enter">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
            Interactive Code Playground
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Experiment with HTML, CSS, and JavaScript safely inside an isolated browser sandbox. Press Ctrl/Cmd + Enter to run.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <div className="flex p-1 rounded-xl bg-slate-200/70 dark:bg-[#111827] border border-slate-200 dark:border-slate-800">
            <button
              type="button"
              onClick={() => { setMode('web'); setEntries([]); }}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg cursor-pointer whitespace-nowrap ${
                mode === 'web' ? 'bg-white dark:bg-indigo-600 text-slate-900 dark:text-white shadow-xs' : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              HTML / CSS / JS
            </button>
            <button
              type="button"
              onClick={() => { setMode('js'); setEntries([]); }}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg cursor-pointer whitespace-nowrap ${
                mode === 'js' ? 'bg-white dark:bg-indigo-600 text-slate-900 dark:text-white shadow-xs' : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              <Code2 className="w-3.5 h-3.5" />
              JS Console Only
            </button>
          </div>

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

      {/* Examples Selector */}
      {mode === 'web' ? (
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {WEB_EXERCISES.map(ex => (
              <button
                key={ex.id}
                type="button"
                onClick={() => handleLoadExercise(ex.id)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg border cursor-pointer whitespace-nowrap ${
                  activeExerciseId === ex.id
                    ? 'bg-indigo-600 text-white border-indigo-600'
                    : 'bg-white dark:bg-[#111827] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-indigo-400'
                }`}
              >
                {ex.title}
              </button>
            ))}
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Exercise challenge: {activeExercise.prompt}
          </p>
        </div>
      ) : (
        <div className="flex flex-wrap items-center gap-1.5">
          {playgroundExamples.map(ex => (
            <button
              key={ex.id}
              type="button"
              onClick={() => handleLoadJsExample(ex.id)}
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
      )}

      {/* Main Editor & Output Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Left: Code Editors */}
        <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-[#0b1120] flex flex-col">
          <div className="px-3 py-2 bg-[#0f172a] border-b border-slate-800 flex items-center justify-between gap-2">
            {mode === 'web' ? (
              <div className="flex items-center gap-1">
                {(['html', 'css', 'js'] as const).map(t => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setActiveTab(t)}
                    className={`px-3 py-1 text-xs font-semibold rounded-md uppercase cursor-pointer ${
                      activeTab === t ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {t === 'js' ? 'JS' : t.toUpperCase()}
                  </button>
                ))}
              </div>
            ) : (
              <span className="text-xs text-slate-400 px-1">Editor · script.js</span>
            )}
            <button
              type="button"
              onClick={() => setHighlightView(v => !v)}
              className="text-[11px] font-medium text-indigo-300 hover:text-white px-2 py-1 rounded hover:bg-slate-800 cursor-pointer whitespace-nowrap"
            >
              {highlightView ? 'Edit Code' : 'Syntax View'}
            </button>
          </div>

          {highlightView ? (
            <div className="min-h-[360px] max-h-[500px] overflow-auto thin-scroll p-2">
              <CodeBlock
                code={mode === 'web' ? (activeTab === 'html' ? html : activeTab === 'css' ? css : code) : code}
                language={mode === 'web' && activeTab === 'html' ? 'html' : 'js'}
                label={mode === 'web' ? activeTab.toUpperCase() : 'JavaScript'}
                className="border-0"
              />
            </div>
          ) : (
            <textarea
              value={mode === 'web' ? (activeTab === 'html' ? html : activeTab === 'css' ? css : code) : code}
              onChange={e => {
                if (mode === 'web') {
                  if (activeTab === 'html') setHtml(e.target.value);
                  else if (activeTab === 'css') setCss(e.target.value);
                  else setCode(e.target.value);
                } else {
                  setCode(e.target.value);
                }
              }}
              onKeyDown={handleKeyDown}
              spellCheck={false}
              aria-label="Code editor"
              className="code-editor flex-1 min-h-[360px] p-4 bg-[#0b1120] text-slate-100 text-[13px] leading-relaxed resize-y focus:outline-none thin-scroll"
            />
          )}
        </div>

        {/* Right: Live Preview (in Web mode) + Console Output */}
        <div className="flex flex-col gap-4">
          {mode === 'web' && (
            <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white flex flex-col">
              <div className="px-4 py-2 bg-slate-100 dark:bg-[#0f172a] border-b border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span>Live Output Preview</span>
                <span>Isolated sandbox iframe</span>
              </div>
              <iframe
                key={iframeKey}
                title="Live HTML CSS JS preview sandbox"
                sandbox="allow-scripts"
                srcDoc={iframeSrcDoc}
                className="w-full min-h-[220px] bg-white border-0"
              />
            </div>
          )}

          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-[#0b1120] flex flex-col flex-1">
            <div className="px-4 py-2.5 bg-[#0f172a] border-b border-slate-800 flex items-center justify-between">
              <span className="text-xs text-slate-400">Console Output &amp; Errors</span>
              <button
                type="button"
                onClick={() => setEntries([])}
                className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-white cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Clear
              </button>
            </div>
            <div className={`flex-1 ${mode === 'web' ? 'min-h-[140px] max-h-[220px]' : 'min-h-[360px] max-h-[500px]'} overflow-y-auto thin-scroll p-4 font-mono text-[13px] space-y-2`}>
              {entries.length === 0 ? (
                <div className="text-slate-500 text-xs">
                  Console logs, warnings, and errors will appear here when your code runs.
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
      </div>

      {/* Hidden iframe strictly when in JS-only console mode */}
      {mode === 'js' && iframeSrcDoc && (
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
