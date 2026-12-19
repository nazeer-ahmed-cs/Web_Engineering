import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  CheckCircle2,
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Clock,
  AlertTriangle,
  ExternalLink,
  Check,
  X,
  Play,
  Maximize2,
  Minimize2
} from 'lucide-react';
import { Topic, ViewMode } from '../types/course';
import { getAdjacentTopics, getModuleById } from '../data/modules';
import { getFlowDiagramForTopic } from '../data/flowDiagrams';
import { buildSandboxSrcDoc } from '../utils/sandboxRunner';
import { CodeBlock } from './CodeBlock';
import { FlowDiagramPlayer } from './FlowDiagramPlayer';

interface TopicViewProps {
  topic: Topic;
  isCompleted: boolean;
  onToggleCompleted: (topicId: string) => void;
  onNavigateTopic: (topicId: string) => void;
  onTryInPlayground: (code: string) => void;
  onNavigateView: (view: ViewMode) => void;
  onExploreDiagram?: (title: string) => void;
  onRecordQuestionOutcome?: (payload: {
    questionId: string;
    source: 'topic';
    moduleId: string;
    topicId: string;
    isCorrect: boolean;
  }) => void;
}

/* Reusable Expandable Learning Card */
function LearningCard({
  id,
  title,
  subtitle,
  isOpen,
  onToggle,
  children
}: {
  id: string;
  title: string;
  subtitle?: string;
  isOpen: boolean;
  onToggle: (id: string) => void;
  children: React.ReactNode;
}) {
  const prefersReduced = useReducedMotion();
  return (
    <section className="rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 overflow-hidden">
      <button
        type="button"
        onClick={() => onToggle(id)}
        aria-expanded={isOpen}
        className="w-full px-5 sm:px-6 py-4 flex items-center justify-between gap-4 text-left hover:bg-slate-50/70 dark:hover:bg-slate-800/35 transition-colors cursor-pointer"
      >
        <div className="min-w-0">
          <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">{title}</h2>
          {subtitle && (
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 truncate">{subtitle}</p>
          )}
        </div>
        {isOpen ? (
          <ChevronUp className="w-4.5 h-4.5 text-slate-400 shrink-0" />
        ) : (
          <ChevronDown className="w-4.5 h-4.5 text-slate-400 shrink-0" />
        )}
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0 }}
            transition={{ duration: 0.16 }}
            className="px-5 sm:px-6 pb-5 pt-2 border-t border-slate-100 dark:border-slate-800/80 space-y-4"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* Inline sandboxed quick runner inside every topic */
function InlineDemoRunner({ starterCode }: { starterCode: string }) {
  const [code, setCode] = useState(starterCode);
  const [logs, setLogs] = useState<{ type: string; text: string }[]>([]);
  const [srcDoc, setSrcDoc] = useState('');
  const [runKey, setRunKey] = useState(0);
  const runIdRef = useRef('');

  useEffect(() => {
    setCode(starterCode);
    setLogs([]);
    setSrcDoc('');
  }, [starterCode]);

  useEffect(() => {
    const handler = (e: MessageEvent) => {
      const d = e.data;
      if (!d || d.source !== 'csc352-sandbox' || d.runId !== runIdRef.current) return;
      if (d.type === 'log' || d.type === 'warn' || d.type === 'error') {
        setLogs(prev => [...prev, { type: d.type, text: d.text || '' }]);
      }
    };
    window.addEventListener('message', handler);
    return () => window.removeEventListener('message', handler);
  }, []);

  const run = () => {
    const id = `topic-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`;
    runIdRef.current = id;
    setLogs([]);
    setSrcDoc(buildSandboxSrcDoc(code, id));
    setRunKey(k => k + 1);
  };

  return (
    <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-[#0b1120]">
      <div className="px-4 py-2.5 bg-[#0f172a] border-b border-slate-800 flex items-center justify-between gap-2">
        <span className="text-xs text-slate-300 font-medium">Interactive Sandboxed Code Demo</span>
        <button
          type="button"
          onClick={run}
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold cursor-pointer"
        >
          <Play className="w-3 h-3" />
          Run Snippet
        </button>
      </div>
      <textarea
        value={code}
        onChange={e => setCode(e.target.value)}
        spellCheck={false}
        rows={6}
        aria-label="Topic interactive demo editor"
        className="w-full code-editor p-3.5 bg-[#0b1120] text-slate-100 text-xs leading-relaxed focus:outline-none thin-scroll"
      />
      <div className="px-3.5 py-2.5 bg-[#070b14] border-t border-slate-800 font-mono text-xs space-y-1 min-h-[44px]">
        {logs.length === 0 ? (
          <span className="text-slate-500">Click &ldquo;Run Snippet&rdquo; to see live sandboxed console output.</span>
        ) : (
          logs.map((l, i) => (
            <div key={i} className={l.type === 'error' ? 'text-rose-300' : l.type === 'warn' ? 'text-amber-300' : 'text-emerald-300'}>
              {l.type === 'error' ? '[ERROR] ' : '> '}{l.text}
            </div>
          ))
        )}
      </div>
      {srcDoc && (
        <iframe key={runKey} title="Topic code demo sandbox" sandbox="allow-scripts" srcDoc={srcDoc} className="hidden" />
      )}
    </div>
  );
}

/* Inline interactive Request/Response Cycle Diagram for Module 5 */
function RequestResponseWidget() {
  const [method, setMethod] = useState<'GET' | 'POST' | 'PATCH' | 'DELETE'>('GET');
  const [phase, setPhase] = useState<number>(0);

  const scenarios = {
    GET: { path: '/api/students/102', status: '200 OK', body: '{ "id": 102, "name": "Hira", "gpa": 3.8 }' },
    POST: { path: '/api/students', status: '201 Created', body: '{ "id": 103, "name": "Bilal", "created": true }' },
    PATCH: { path: '/api/students/102', status: '200 OK', body: '{ "id": 102, "gpa": 3.9 }' },
    DELETE: { path: '/api/students/102', status: '204 No Content', body: '(empty response body)' }
  };

  const current = scenarios[method];

  return (
    <div className="rounded-xl p-5 bg-slate-50 dark:bg-[#0d1322] border border-slate-200 dark:border-slate-800 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h4 className="text-sm font-bold text-slate-900 dark:text-white">Interactive HTTP Request / Response Cycle</h4>
          <p className="text-xs text-slate-500 dark:text-slate-400">Pick an HTTP verb and step through the round-trip.</p>
        </div>
        <div className="flex items-center gap-1 p-1 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-lg">
          {(['GET', 'POST', 'PATCH', 'DELETE'] as const).map(m => (
            <button
              key={m}
              type="button"
              onClick={() => { setMethod(m); setPhase(0); }}
              className={`px-2.5 py-1 text-xs font-semibold rounded-md cursor-pointer ${
                method === m ? 'bg-indigo-600 text-white' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-center text-center">
        <div className={`p-4 rounded-xl border ${phase === 0 ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-500/15' : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827]'}`}>
          <div className="text-xs text-slate-500 dark:text-slate-400">Client</div>
          <div className="text-sm font-bold text-slate-900 dark:text-white mt-0.5">Browser</div>
          <div className="text-[11px] font-mono text-indigo-600 dark:text-indigo-400 mt-1">{method} {current.path}</div>
        </div>
        <div className={`p-4 rounded-xl border ${phase === 1 ? 'border-violet-500 bg-violet-50 dark:bg-violet-500/15' : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827]'}`}>
          <div className="text-xs text-slate-500 dark:text-slate-400">Backend</div>
          <div className="text-sm font-bold text-slate-900 dark:text-white mt-0.5">REST Server</div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">Validates &amp; queries DB</div>
        </div>
        <div className={`p-4 rounded-xl border ${phase === 2 ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/30' : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827]'}`}>
          <div className="text-xs text-slate-500 dark:text-slate-400">HTTP Response</div>
          <div className="text-sm font-bold text-emerald-700 dark:text-emerald-400 mt-0.5 tabular-nums">{current.status}</div>
          <div className="text-[11px] font-mono text-slate-600 dark:text-slate-300 mt-1 truncate">{current.body}</div>
        </div>
      </div>

      <div className="flex items-center justify-between pt-1">
        <span className="text-xs text-slate-600 dark:text-slate-300">
          {phase === 0 && 'Step 1: Browser builds headers and sends HTTP request over HTTPS.'}
          {phase === 1 && 'Step 2: Server routes URL, processes payload, and prepares JSON.'}
          {phase === 2 && `Step 3: Browser receives ${current.status} and updates the DOM.`}
        </span>
        <button
          type="button"
          onClick={() => setPhase(p => (p + 1) % 3)}
          className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer shrink-0"
        >
          Next Step
        </button>
      </div>
    </div>
  );
}

/* Inline interactive JSON tester for Module 5 */
function JsonTesterWidget() {
  const [input, setInput] = useState('{\n  "course": "CSC-352",\n  "credits": 3,\n  "topics": ["JS", "DOM", "ES6"]\n}');
  const [result, setResult] = useState<{ ok: boolean; text: string } | null>(null);

  const handleParse = () => {
    try {
      const obj = JSON.parse(input);
      setResult({ ok: true, text: `Valid JSON! Keys: ${Object.keys(obj).join(', ')}\nCompact stringified:\n${JSON.stringify(obj)}` });
    } catch (err) {
      setResult({ ok: false, text: err instanceof Error ? err.message : 'Invalid JSON' });
    }
  };

  return (
    <div className="rounded-xl p-5 bg-slate-50 dark:bg-[#0d1322] border border-slate-200 dark:border-slate-800 space-y-3">
      <div className="flex items-center justify-between gap-3">
        <h4 className="text-sm font-bold text-slate-900 dark:text-white">Live JSON Validator &amp; Tester</h4>
        <button type="button" onClick={handleParse} className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer">
          Test JSON.parse()
        </button>
      </div>
      <textarea
        value={input}
        onChange={e => setInput(e.target.value)}
        rows={5}
        className="w-full code-editor text-xs p-3 rounded-lg bg-[#0b1120] text-slate-100 border border-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
      />
      {result && (
        <pre className={`text-xs p-3 rounded-lg font-mono whitespace-pre-wrap border ${
          result.ok ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300' : 'bg-rose-50 dark:bg-rose-950/30 border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-300'
        }`}>
          {result.text}
        </pre>
      )}
    </div>
  );
}

/* Inline Fetch Promise simulator for Module 5 */
function FetchDemoWidget() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'ok' | 'http-error' | 'network-error'>('idle');
  const [log, setLog] = useState('Choose a scenario to simulate fetch() + Promise resolution.');

  const simulate = (mode: 'ok' | 'http-error' | 'network-error') => {
    setStatus('loading');
    setLog('Promise state: Pending...');
    setTimeout(() => {
      if (mode === 'ok') {
        setStatus('ok');
        setLog('Response: 200 OK (res.ok === true)\nParsed JSON: { "course": "CSC-352", "modules": 6, "ready": true }');
      } else if (mode === 'http-error') {
        setStatus('http-error');
        setLog('Promise RESOLVED with 404 Not Found (res.ok === false)!\nBecause fetch() does not reject on 404, our manual `if (!res.ok) throw` caught it.');
      } else {
        setStatus('network-error');
        setLog('Promise REJECTED -> jumped straight to .catch(err)!\nTypeError: Failed to fetch (offline / CORS error).');
      }
    }, 350);
  };

  return (
    <div className="rounded-xl p-5 bg-slate-50 dark:bg-[#0d1322] border border-slate-200 dark:border-slate-800 space-y-3">
      <h4 className="text-sm font-bold text-slate-900 dark:text-white">Interactive Fetch Promise Simulator</h4>
      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={() => simulate('ok')} className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer">Simulate 200 OK</button>
        <button type="button" onClick={() => simulate('http-error')} className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-amber-600 hover:bg-amber-700 text-white cursor-pointer">Simulate 404 (res.ok = false)</button>
        <button type="button" onClick={() => simulate('network-error')} className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-rose-600 hover:bg-rose-700 text-white cursor-pointer">Simulate Network Error</button>
      </div>
      <pre className="text-xs font-mono p-3.5 rounded-lg bg-[#0b1120] text-slate-100 border border-slate-800 whitespace-pre-wrap">
        {status === 'loading' ? 'Loading...' : log}
      </pre>
    </div>
  );
}

const ALL_SECTION_IDS = [
  'overview',
  'explanation',
  'diagram',
  'definitions',
  'code',
  'demo',
  'mistakes',
  'exam',
  'quiz',
  'task'
];

export function TopicView({
  topic,
  isCompleted,
  onToggleCompleted,
  onNavigateTopic,
  onTryInPlayground,
  onNavigateView,
  onExploreDiagram,
  onRecordQuestionOutcome
}: TopicViewProps) {
  const mod = getModuleById(topic.moduleId);
  const { prev, next } = getAdjacentTopics(topic.id);
  const matchedDiagram = getFlowDiagramForTopic(topic);

  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    overview: true,
    explanation: true,
    diagram: true,
    definitions: false,
    code: true,
    demo: true,
    mistakes: false,
    exam: false,
    quiz: true,
    task: false
  });
  const [openExamIdx, setOpenExamIdx] = useState<number | null>(0);
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});

  useEffect(() => {
    setOpenExamIdx(0);
    setQuizAnswers({});
  }, [topic.id]);

  const toggleSection = (id: string) => {
    setOpenSections(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const setAllSections = (open: boolean) => {
    const nextState: Record<string, boolean> = {};
    ALL_SECTION_IDS.forEach(k => (nextState[k] = open));
    setOpenSections(nextState);
  };

  return (
    <article className="max-w-4xl mx-auto space-y-5 animate-view-enter">
      {/* Header */}
      <header className="space-y-4 pb-5 border-b border-slate-200 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span>Module {mod?.number}: {mod?.title}</span>
            <span aria-hidden="true">·</span>
            <span>Topic {topic.order}</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {topic.estimatedMinutes} min
            </span>
            {isCompleted && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-emerald-600 dark:text-emerald-400 font-semibold inline-flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Completed (+50 XP)
                </span>
              </>
            )}
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setAllSections(true)}
              className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              <Maximize2 className="w-3 h-3" />
              Expand All
            </button>
            <button
              type="button"
              onClick={() => setAllSections(false)}
              className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              <Minimize2 className="w-3 h-3" />
              Collapse All
            </button>
          </div>
        </div>

        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
          {topic.title}
        </h1>
        <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          {topic.summary}
        </p>

        <div className="flex flex-wrap gap-2">
          {topic.interactiveWidget === 'dom-link' && (
            <button
              type="button"
              onClick={() => onNavigateView('dom-playground')}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-lg bg-indigo-50 text-indigo-700 hover:bg-indigo-100 dark:bg-indigo-500/15 dark:text-indigo-300 cursor-pointer"
            >
              Open Interactive DOM Playground
              <ExternalLink className="w-3.5 h-3.5" />
            </button>
          )}
          {topic.interactiveWidget === 'events-link' && (
            <button
              type="button"
              onClick={() => onNavigateView('events-lab')}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-lg bg-indigo-50 text-indigo-700 hover:bg-indigo-100 dark:bg-indigo-500/15 dark:text-indigo-300 cursor-pointer"
            >
              Open Interactive Events Lab
              <ExternalLink className="w-3.5 h-3.5" />
            </button>
          )}
          <button
            type="button"
            onClick={() => onNavigateView('visual-labs')}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            Open Full Visual Flow Labs
            <ExternalLink className="w-3.5 h-3.5" />
          </button>
        </div>
      </header>

      {/* 1. Concept Overview & Learning Objectives */}
      <LearningCard id="overview" title="1. Concept Overview & Learning Objectives" subtitle="What you will master in this lesson" isOpen={openSections.overview} onToggle={toggleSection}>
        <ul className="space-y-2">
          {topic.objectives.map((obj, idx) => (
            <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300">
              <CheckCircle2 className="w-4 h-4 text-indigo-600 dark:text-indigo-400 mt-0.5 shrink-0" />
              <span>{obj}</span>
            </li>
          ))}
        </ul>
      </LearningCard>

      {/* 2. Simple Explanation & Real-World Analogy */}
      <LearningCard id="explanation" title="2. Simple Explanation & Real-World Analogy" subtitle="Beginner-friendly breakdown" isOpen={openSections.explanation} onToggle={toggleSection}>
        <div className="text-[15px] text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line">
          {topic.explanation}
        </div>
        {topic.analogy && (
          <div className="rounded-xl p-4 bg-indigo-50/70 dark:bg-indigo-500/10 border border-indigo-200/80 dark:border-indigo-500/25 text-sm text-indigo-950 dark:text-indigo-100 leading-relaxed">
            <span className="font-semibold">Simple Analogy: </span>
            {topic.analogy}
          </div>
        )}
        <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#0d1322] border border-slate-200/80 dark:border-slate-800 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          <span className="font-semibold text-slate-900 dark:text-white">Real-World Use Case: </span>
          {topic.realWorldExample}
        </div>
      </LearningCard>

      {/* 3. Animated Flow Diagram */}
      <LearningCard id="diagram" title="3. Animated Interactive Flow Diagram" subtitle={matchedDiagram.title} isOpen={openSections.diagram} onToggle={toggleSection}>
        <FlowDiagramPlayer diagram={matchedDiagram} compact onExplore={onExploreDiagram} />
      </LearningCard>

      {/* 4. Important Definitions & Syntax */}
      <LearningCard id="definitions" title="4. Key Definitions & Syntax" subtitle={`${topic.definitions.length} core terms`} isOpen={openSections.definitions} onToggle={toggleSection}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {topic.definitions.map((def, idx) => (
            <div key={idx} className="rounded-xl p-4 bg-slate-50 dark:bg-[#0d1322] border border-slate-200 dark:border-slate-800">
              <div className="text-sm font-semibold text-indigo-700 dark:text-indigo-300">{def.term}</div>
              <p className="text-sm text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">{def.definition}</p>
            </div>
          ))}
        </div>
        <CodeBlock code={topic.syntax} label="Syntax Pattern" language="js" />
      </LearningCard>

      {/* 5. Code Examples & Step-by-Step Explanation */}
      <LearningCard id="code" title="5. Code Examples & Step-by-Step Walkthrough" subtitle="Annotated example with expected output" isOpen={openSections.code} onToggle={toggleSection}>
        {topic.comparison && (
          <div className="space-y-3 pb-4 border-b border-slate-100 dark:border-slate-800">
            <div className="text-sm font-bold text-slate-900 dark:text-white">Traditional JS vs ES6 Comparison</div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <CodeBlock code={topic.comparison.traditionalCode} label={topic.comparison.traditionalLabel} />
              <CodeBlock code={topic.comparison.modernCode} label={topic.comparison.modernLabel} />
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              <strong className="text-slate-900 dark:text-white">Key Takeaway: </strong>
              {topic.comparison.takeaway}
            </p>
          </div>
        )}

        <CodeBlock code={topic.codeExample} label="Practical Example" onTryInPlayground={onTryInPlayground} />

        <ol className="space-y-2.5">
          {topic.codeExplanation.map((step, idx) => (
            <li key={idx} className="flex items-start gap-3 text-sm text-slate-700 dark:text-slate-300">
              <span className="w-6 h-6 rounded-md bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-semibold flex items-center justify-center shrink-0 tabular-nums">
                {idx + 1}
              </span>
              <span className="pt-0.5 leading-relaxed">{step}</span>
            </li>
          ))}
        </ol>

        <div>
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5">Expected Output</div>
          <pre className="rounded-xl p-4 bg-[#0b1120] border border-slate-800 text-emerald-300 font-mono text-[13px] overflow-x-auto leading-relaxed whitespace-pre-wrap">
            {topic.expectedOutput}
          </pre>
        </div>

        {topic.arrayMethodDetail && (
          <div className="rounded-xl p-5 bg-slate-50 dark:bg-[#0d1322] border border-slate-200 dark:border-slate-800 space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Array Method Deep Dive</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
              <div>
                <div className="text-xs font-semibold text-slate-500 mb-1">Input Array</div>
                <code className="block p-3 rounded-lg bg-white dark:bg-[#0b1120] border border-slate-200 dark:border-slate-800 font-mono text-xs">{topic.arrayMethodDetail.inputArray}</code>
              </div>
              <div>
                <div className="text-xs font-semibold text-slate-500 mb-1">Resulting Output</div>
                <code className="block p-3 rounded-lg bg-emerald-50 dark:bg-emerald-950/30 text-emerald-800 dark:text-emerald-300 font-mono text-xs">{topic.arrayMethodDetail.output}</code>
              </div>
            </div>
            <ul className="space-y-1.5">
              {topic.arrayMethodDetail.stepByStep.map((s, i) => (
                <li key={i} className="font-mono text-xs p-2 rounded-md bg-white dark:bg-[#111827] border border-slate-200/70 dark:border-slate-800">{s}</li>
              ))}
            </ul>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 border-t border-slate-200/70 dark:border-slate-800 text-xs">
              <div><div className="font-semibold text-slate-900 dark:text-white mb-1">When to Use</div><p className="text-slate-600 dark:text-slate-300">{topic.arrayMethodDetail.whenToUse}</p></div>
              <div><div className="font-semibold text-slate-900 dark:text-white mb-1">Common Mistake</div><p className="text-slate-600 dark:text-slate-300">{topic.arrayMethodDetail.commonMistake}</p></div>
              <div><div className="font-semibold text-slate-900 dark:text-white mb-1">Comparison</div><p className="text-slate-600 dark:text-slate-300">{topic.arrayMethodDetail.comparison}</p></div>
            </div>
          </div>
        )}
      </LearningCard>

      {/* 6. Interactive Code Demonstration */}
      <LearningCard id="demo" title="6. Interactive Code Demonstration" subtitle="Edit and execute safely in the sandbox" isOpen={openSections.demo} onToggle={toggleSection}>
        {topic.interactiveWidget === 'request-response' && <RequestResponseWidget />}
        {topic.interactiveWidget === 'json-tester' && <JsonTesterWidget />}
        {topic.interactiveWidget === 'fetch-demo' && <FetchDemoWidget />}
        <InlineDemoRunner starterCode={topic.codeExample} />
      </LearningCard>

      {/* 7. Common Mistakes */}
      <LearningCard id="mistakes" title="7. Common Mistakes to Avoid" subtitle={`${topic.commonMistakes.length} exam traps`} isOpen={openSections.mistakes} onToggle={toggleSection}>
        <div className="rounded-xl p-4 bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800/60 space-y-2">
          {topic.commonMistakes.map((mistake, idx) => (
            <div key={idx} className="flex items-start gap-2.5 text-sm text-amber-950/90 dark:text-amber-100/90 leading-relaxed">
              <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
              <span>{mistake}</span>
            </div>
          ))}
        </div>
      </LearningCard>

      {/* 8. Important Exam Points & Quick Revision */}
      <LearningCard id="exam" title="8. Important Exam Points & Quick Revision" subtitle="High-yield CSC-352 notes & Q&A" isOpen={openSections.exam} onToggle={toggleSection}>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {topic.quickRevision.map((point, idx) => (
            <li key={idx} className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300 p-3 rounded-lg bg-slate-50 dark:bg-[#0d1322]">
              <Check className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
              <span>{point}</span>
            </li>
          ))}
        </ul>

        <div className="space-y-2 pt-2">
          {topic.examQuestions.map((eq, idx) => {
            const isOpen = openExamIdx === idx;
            return (
              <div key={idx} className="rounded-xl bg-slate-50 dark:bg-[#0d1322] border border-slate-200 dark:border-slate-800 overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenExamIdx(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between gap-4 px-4 py-3 text-left text-sm font-semibold text-slate-900 dark:text-white cursor-pointer"
                >
                  <span>{eq.question}</span>
                  {isOpen ? <ChevronUp className="w-4 h-4 text-slate-400 shrink-0" /> : <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />}
                </button>
                {isOpen && (
                  <div className="px-4 pb-3.5 pt-1 text-sm text-slate-700 dark:text-slate-300 border-t border-slate-200/70 dark:border-slate-800/80">
                    {eq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </LearningCard>

      {/* 9. Topic MCQs */}
      <LearningCard id="quiz" title="9. Topic Practice MCQs" subtitle={`${topic.practiceQuiz.length} quick checks`} isOpen={openSections.quiz} onToggle={toggleSection}>
        <div className="space-y-4">
          {topic.practiceQuiz.map((q, qIdx) => {
            const chosen = quizAnswers[qIdx];
            const answered = chosen !== undefined;
            const isCorrect = chosen === q.correctIndex;
            return (
              <div key={qIdx} className="rounded-xl p-4 bg-slate-50 dark:bg-[#0d1322] border border-slate-200 dark:border-slate-800 space-y-3">
                <div className="text-sm font-semibold text-slate-900 dark:text-white">Q{qIdx + 1}. {q.question}</div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {q.options.map((opt, optIdx) => {
                    let cls = 'bg-white dark:bg-[#111827] border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-indigo-400';
                    if (answered) {
                      if (optIdx === q.correctIndex) cls = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-800 dark:text-emerald-300 font-medium';
                      else if (optIdx === chosen) cls = 'border-rose-500 bg-rose-50 dark:bg-rose-950/30 text-rose-800 dark:text-rose-300';
                    }
                    return (
                      <button
                        key={optIdx}
                        type="button"
                        disabled={answered}
                        onClick={() => {
                          setQuizAnswers(prev => ({ ...prev, [qIdx]: optIdx }));
                          onRecordQuestionOutcome?.({
                            questionId: `${topic.id}-mcq-${qIdx}`,
                            source: 'topic',
                            moduleId: topic.moduleId,
                            topicId: topic.id,
                            isCorrect: optIdx === q.correctIndex
                          });
                        }}
                        className={`flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-lg border text-left text-sm transition-colors cursor-pointer disabled:cursor-default ${cls}`}
                      >
                        <span>{opt}</span>
                        {answered && optIdx === q.correctIndex && <Check className="w-4 h-4 shrink-0" />}
                        {answered && optIdx === chosen && optIdx !== q.correctIndex && <X className="w-4 h-4 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
                {answered && (
                  <p className={`text-xs leading-relaxed p-3 rounded-lg ${
                    isCorrect ? 'bg-emerald-50 dark:bg-emerald-950/25 text-emerald-800 dark:text-emerald-300' : 'bg-rose-50 dark:bg-rose-950/25 text-rose-800 dark:text-rose-300'
                  }`}>
                    <span className="font-semibold">{isCorrect ? 'Correct! (+8 XP) ' : 'Not quite. '}</span>
                    {q.explanation}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </LearningCard>

      {/* 10. Practice Task */}
      <LearningCard id="task" title="10. Hands-On Practice Task" subtitle="Apply what you learned in the full playground" isOpen={openSections.task} onToggle={toggleSection}>
        <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          Open the example below in the full <strong>HTML / CSS / JS Playground</strong>, modify at least two values or add an extra console log checking an edge case, then predict the output before clicking Run.
        </p>
        <button
          type="button"
          onClick={() => onTryInPlayground(topic.codeExample)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold cursor-pointer"
        >
          <Play className="w-3.5 h-3.5" />
          Open Practice Task in Playground
        </button>
      </LearningCard>

      {/* 11. Bottom Navigation & Mark Completed */}
      <footer className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <button
          type="button"
          disabled={!prev}
          onClick={() => prev && onNavigateTopic(prev.id)}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Previous Topic
        </button>

        <button
          type="button"
          onClick={() => onToggleCompleted(topic.id)}
          className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
            isCompleted ? 'bg-emerald-600 hover:bg-emerald-700 text-white' : 'bg-indigo-600 hover:bg-indigo-700 text-white'
          }`}
        >
          <CheckCircle2 className="w-4 h-4" />
          {isCompleted ? 'Completed' : 'Mark as Completed (+50 XP)'}
        </button>

        <button
          type="button"
          disabled={!next}
          onClick={() => next && onNavigateTopic(next.id)}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
        >
          Next Topic
          <ArrowRight className="w-4 h-4" />
        </button>
      </footer>
    </article>
  );
}
