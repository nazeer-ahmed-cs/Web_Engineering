import React, { useState, useEffect } from 'react';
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
  X
} from 'lucide-react';
import { Topic, ViewMode } from '../types/course';
import { getAdjacentTopics, getModuleById } from '../data/modules';
import { CodeBlock } from './CodeBlock';

interface TopicViewProps {
  topic: Topic;
  isCompleted: boolean;
  onToggleCompleted: (topicId: string) => void;
  onNavigateTopic: (topicId: string) => void;
  onTryInPlayground: (code: string) => void;
  onNavigateView: (view: ViewMode) => void;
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
                method === m
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      {/* Visual SVG Flow */}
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
        <div className={`p-4 rounded-xl border ${phase === 2 ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-500/15' : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827]'}`}>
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
        <button
          type="button"
          onClick={handleParse}
          className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer"
        >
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
          result.ok
            ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300'
            : 'bg-rose-50 dark:bg-rose-950/30 border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-300'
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
        <button type="button" onClick={() => simulate('ok')} className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer">
          Simulate 200 OK
        </button>
        <button type="button" onClick={() => simulate('http-error')} className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-amber-600 hover:bg-amber-700 text-white cursor-pointer">
          Simulate 404 (res.ok = false)
        </button>
        <button type="button" onClick={() => simulate('network-error')} className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-rose-600 hover:bg-rose-700 text-white cursor-pointer">
          Simulate Network Error
        </button>
      </div>
      <pre className="text-xs font-mono p-3.5 rounded-lg bg-[#0b1120] text-slate-100 border border-slate-800 whitespace-pre-wrap">
        {status === 'loading' ? 'Loading...' : log}
      </pre>
    </div>
  );
}

export function TopicView({
  topic,
  isCompleted,
  onToggleCompleted,
  onNavigateTopic,
  onTryInPlayground,
  onNavigateView
}: TopicViewProps) {
  const mod = getModuleById(topic.moduleId);
  const { prev, next } = getAdjacentTopics(topic.id);

  const [openExamIdx, setOpenExamIdx] = useState<number | null>(0);
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});

  useEffect(() => {
    setOpenExamIdx(0);
    setQuizAnswers({});
  }, [topic.id]);

  return (
    <article className="max-w-4xl mx-auto space-y-8 animate-view-enter">
      {/* Header */}
      <header className="space-y-4 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
          <span>Module {mod?.number}: {mod?.title}</span>
          <span aria-hidden="true">·</span>
          <span>Topic {topic.order}</span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            {topic.estimatedMinutes} min read
          </span>
          {isCompleted && (
            <>
              <span aria-hidden="true">·</span>
              <span className="text-emerald-600 dark:text-emerald-400 font-medium inline-flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Completed
              </span>
            </>
          )}
        </div>

        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
          {topic.title}
        </h1>
        <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          {topic.summary}
        </p>

        {/* Interactive Lab Shortcut */}
        {topic.interactiveWidget === 'dom-link' && (
          <button
            type="button"
            onClick={() => onNavigateView('dom-playground')}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-lg bg-indigo-50 text-indigo-700 hover:bg-indigo-100 dark:bg-indigo-500/15 dark:text-indigo-300 dark:hover:bg-indigo-500/25 cursor-pointer"
          >
            Open Interactive DOM Playground
            <ExternalLink className="w-3.5 h-3.5" />
          </button>
        )}
        {topic.interactiveWidget === 'events-link' && (
          <button
            type="button"
            onClick={() => onNavigateView('events-lab')}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-lg bg-indigo-50 text-indigo-700 hover:bg-indigo-100 dark:bg-indigo-500/15 dark:text-indigo-300 dark:hover:bg-indigo-500/25 cursor-pointer"
          >
            Open Interactive Events Lab
            <ExternalLink className="w-3.5 h-3.5" />
          </button>
        )}
      </header>

      {/* 1. Learning Objectives */}
      <section className="rounded-xl p-6 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 space-y-3">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">1. Learning Objectives</h2>
        <ul className="space-y-2">
          {topic.objectives.map((obj, idx) => (
            <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300">
              <CheckCircle2 className="w-4 h-4 text-indigo-600 dark:text-indigo-400 mt-0.5 shrink-0" />
              <span>{obj}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* 2. Simple Explanation */}
      <section className="space-y-3">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">2. Simple Explanation</h2>
        <div className="text-[15px] text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line">
          {topic.explanation}
        </div>
        {topic.analogy && (
          <div className="rounded-xl p-4 bg-indigo-50/70 dark:bg-indigo-500/10 border border-indigo-200/80 dark:border-indigo-500/25 text-sm text-indigo-950 dark:text-indigo-100 leading-relaxed">
            <span className="font-semibold">Simple Analogy: </span>
            {topic.analogy}
          </div>
        )}
      </section>

      {/* Optional Embedded Module 5 Interactive Widgets */}
      {topic.interactiveWidget === 'request-response' && <RequestResponseWidget />}
      {topic.interactiveWidget === 'json-tester' && <JsonTesterWidget />}
      {topic.interactiveWidget === 'fetch-demo' && <FetchDemoWidget />}

      {/* 3. Important Definitions */}
      <section className="space-y-3">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">3. Important Definitions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {topic.definitions.map((def, idx) => (
            <div
              key={idx}
              className="rounded-xl p-4 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800"
            >
              <div className="text-sm font-semibold text-indigo-700 dark:text-indigo-300">{def.term}</div>
              <p className="text-sm text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                {def.definition}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Syntax */}
      <section className="space-y-3">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">4. Syntax</h2>
        <CodeBlock code={topic.syntax} label="Syntax Pattern" language="js" />
      </section>

      {/* Optional Traditional JS vs ES6 Comparison */}
      {topic.comparison && (
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">Traditional JS vs ES6 Comparison</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <CodeBlock code={topic.comparison.traditionalCode} label={topic.comparison.traditionalLabel} />
            <CodeBlock code={topic.comparison.modernCode} label={topic.comparison.modernLabel} />
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            <span className="font-semibold text-slate-900 dark:text-white">Key Takeaway: </span>
            {topic.comparison.takeaway}
          </p>
        </section>
      )}

      {/* 5. Code Examples */}
      <section className="space-y-3">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">5. Code Example</h2>
        <CodeBlock
          code={topic.codeExample}
          label="Practical Example"
          onTryInPlayground={onTryInPlayground}
        />
      </section>

      {/* 6. Step-by-Step Code Explanation */}
      <section className="space-y-3">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">6. Step-by-Step Code Explanation</h2>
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
      </section>

      {/* 7. Expected Output */}
      <section className="space-y-3">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">7. Expected Output</h2>
        <pre className="rounded-xl p-4 bg-[#0b1120] border border-slate-800 text-emerald-300 font-mono text-[13px] overflow-x-auto leading-relaxed whitespace-pre-wrap">
          {topic.expectedOutput}
        </pre>
      </section>

      {/* Full 10-Point Array Method Breakdown (Module 2) */}
      {topic.arrayMethodDetail && (
        <section className="rounded-xl p-6 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 space-y-5">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Array Method Deep Dive
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">Input Array</div>
              <code className="block p-3 rounded-lg bg-slate-100 dark:bg-[#0b1120] text-slate-900 dark:text-slate-100 font-mono text-xs">
                {topic.arrayMethodDetail.inputArray}
              </code>
            </div>
            <div>
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">Resulting Output</div>
              <code className="block p-3 rounded-lg bg-emerald-50 dark:bg-emerald-950/30 text-emerald-800 dark:text-emerald-300 font-mono text-xs">
                {topic.arrayMethodDetail.output}
              </code>
            </div>
          </div>

          <div>
            <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">Step-by-Step Execution Trace</div>
            <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
              {topic.arrayMethodDetail.stepByStep.map((s, i) => (
                <li key={i} className="font-mono text-xs p-2 rounded-md bg-slate-50 dark:bg-[#0d1322] border border-slate-200/70 dark:border-slate-800">
                  {s}
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 border-t border-slate-100 dark:border-slate-800 text-sm">
            <div>
              <div className="font-semibold text-slate-900 dark:text-white mb-1">When to Use</div>
              <p className="text-slate-600 dark:text-slate-300 text-xs leading-relaxed">{topic.arrayMethodDetail.whenToUse}</p>
            </div>
            <div>
              <div className="font-semibold text-slate-900 dark:text-white mb-1">Common Mistake</div>
              <p className="text-slate-600 dark:text-slate-300 text-xs leading-relaxed">{topic.arrayMethodDetail.commonMistake}</p>
            </div>
            <div>
              <div className="font-semibold text-slate-900 dark:text-white mb-1">Comparison with Similar Methods</div>
              <p className="text-slate-600 dark:text-slate-300 text-xs leading-relaxed">{topic.arrayMethodDetail.comparison}</p>
            </div>
          </div>
        </section>
      )}

      {/* 8. Real-World Example */}
      <section className="rounded-xl p-5 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 space-y-2">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">8. Real-World Example</h2>
        <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          {topic.realWorldExample}
        </p>
      </section>

      {/* 9. Common Mistakes */}
      <section className="rounded-xl p-5 bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800/60 space-y-3">
        <h2 className="text-lg font-bold text-amber-950 dark:text-amber-200 flex items-center gap-2">
          <AlertTriangle className="w-4.5 h-4.5 text-amber-600 dark:text-amber-400" />
          9. Common Mistakes
        </h2>
        <ul className="space-y-2">
          {topic.commonMistakes.map((mistake, idx) => (
            <li key={idx} className="text-sm text-amber-950/90 dark:text-amber-100/90 leading-relaxed">
              • {mistake}
            </li>
          ))}
        </ul>
      </section>

      {/* 10. Important Exam Questions */}
      <section className="space-y-3">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">10. Important Exam Questions</h2>
        <div className="space-y-2">
          {topic.examQuestions.map((eq, idx) => {
            const isOpen = openExamIdx === idx;
            return (
              <div
                key={idx}
                className="rounded-xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenExamIdx(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-slate-900 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800/40 cursor-pointer"
                >
                  <span>{eq.question}</span>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-slate-400 shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                  )}
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 pt-1 text-sm text-slate-700 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-slate-800/80">
                    {eq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 11. Quick Revision */}
      <section className="rounded-xl p-6 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 space-y-3">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">11. Quick Revision</h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {topic.quickRevision.map((point, idx) => (
            <li
              key={idx}
              className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300 p-3 rounded-lg bg-slate-50 dark:bg-[#0d1322]"
            >
              <Check className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* 12. Practice Quiz */}
      <section className="space-y-4">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">12. Topic Practice Quiz</h2>
        <div className="space-y-4">
          {topic.practiceQuiz.map((q, qIdx) => {
            const chosen = quizAnswers[qIdx];
            const answered = chosen !== undefined;
            const isCorrect = chosen === q.correctIndex;
            return (
              <div
                key={qIdx}
                className="rounded-xl p-5 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 space-y-3"
              >
                <div className="text-sm font-semibold text-slate-900 dark:text-white">
                  Q{qIdx + 1}. {q.question}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {q.options.map((opt, optIdx) => {
                    let cls =
                      'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/70';
                    if (answered) {
                      if (optIdx === q.correctIndex) {
                        cls = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-800 dark:text-emerald-300 font-medium';
                      } else if (optIdx === chosen) {
                        cls = 'border-rose-500 bg-rose-50 dark:bg-rose-950/30 text-rose-800 dark:text-rose-300';
                      }
                    }
                    return (
                      <button
                        key={optIdx}
                        type="button"
                        disabled={answered}
                        onClick={() => setQuizAnswers(prev => ({ ...prev, [qIdx]: optIdx }))}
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
                    isCorrect
                      ? 'bg-emerald-50 dark:bg-emerald-950/25 text-emerald-800 dark:text-emerald-300'
                      : 'bg-rose-50 dark:bg-rose-950/25 text-rose-800 dark:text-rose-300'
                  }`}>
                    <span className="font-semibold">{isCorrect ? 'Correct! ' : 'Not quite. '}</span>
                    {q.explanation}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom Navigation: Prev / Mark Completed / Next */}
      <footer className="pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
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
            isCompleted
              ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
              : 'bg-indigo-600 hover:bg-indigo-700 text-white'
          }`}
        >
          <CheckCircle2 className="w-4 h-4" />
          {isCompleted ? 'Completed' : 'Mark as Completed'}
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
