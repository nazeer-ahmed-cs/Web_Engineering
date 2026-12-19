import React, { useState, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Play, Pause, ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';

interface ControlsProps {
  step: number;
  total: number;
  playing: boolean;
  speed: 0.5 | 1 | 2;
  onPlayToggle: () => void;
  onPrev: () => void;
  onNext: () => void;
  onReset: () => void;
  onSpeed: (s: 0.5 | 1 | 2) => void;
}

function PlaybackBar({
  step,
  total,
  playing,
  speed,
  onPlayToggle,
  onPrev,
  onNext,
  onReset,
  onSpeed
}: ControlsProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-200 dark:border-slate-800">
      <div className="flex flex-wrap items-center gap-1.5">
        <button
          type="button"
          onClick={onPlayToggle}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold cursor-pointer"
        >
          {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          {playing ? 'Pause' : step >= total - 1 ? 'Replay' : 'Play'}
        </button>
        <button
          type="button"
          disabled={step === 0}
          onClick={onPrev}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium disabled:opacity-40 cursor-pointer"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
          Prev
        </button>
        <button
          type="button"
          disabled={step >= total - 1}
          onClick={onNext}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium disabled:opacity-40 cursor-pointer"
        >
          Next
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Restart
        </button>
      </div>
      <div className="flex items-center gap-2 text-xs">
        <span className="text-slate-500 dark:text-slate-400 tabular-nums">
          Step {step + 1}/{total}
        </span>
        <div className="flex p-0.5 rounded-lg bg-slate-200/70 dark:bg-slate-800">
          {([0.5, 1, 2] as const).map(s => (
            <button
              key={s}
              type="button"
              onClick={() => onSpeed(s)}
              className={`px-2 py-0.5 text-[11px] font-semibold rounded tabular-nums cursor-pointer ${
                speed === s ? 'bg-white dark:bg-indigo-600 text-slate-900 dark:text-white' : 'text-slate-500'
              }`}
            >
              {s}x
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function useStepPlayer(total: number) {
  const prefersReduced = useReducedMotion();
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState<0.5 | 1 | 2>(1);

  useEffect(() => {
    if (!playing || prefersReduced) return;
    const id = window.setInterval(() => {
      setStep(p => {
        if (p >= total - 1) {
          setPlaying(false);
          return p;
        }
        return p + 1;
      });
    }, Math.round(1400 / speed));
    return () => window.clearInterval(id);
  }, [playing, speed, total, prefersReduced]);

  const props: ControlsProps = {
    step,
    total,
    playing,
    speed,
    onPlayToggle: () => {
      if (!playing && step >= total - 1) setStep(0);
      setPlaying(v => !v);
    },
    onPrev: () => { setPlaying(false); setStep(s => Math.max(0, s - 1)); },
    onNext: () => { setPlaying(false); setStep(s => Math.min(total - 1, s + 1)); },
    onReset: () => { setPlaying(false); setStep(0); },
    onSpeed: setSpeed
  };

  return { step, setStep, setPlaying, props, prefersReduced };
}

/* 1. DOM Transformation Animator */
export function DomTransformationAnimator() {
  const stages = [
    { label: 'Raw HTML parsed', note: 'Browser reads HTML markup bytes from the server.' },
    { label: 'DOM tree constructed', note: 'Tags turn into live JavaScript node objects: document → body → h1 & button.' },
    { label: 'Element selected', note: 'document.querySelector("#heading") locates and highlights the <h1> node.' },
    { label: 'Content & style mutated', note: 'h1.textContent = "DOM Updated!" and color changes immediately on screen.' }
  ];
  const { step, props, prefersReduced } = useStepPlayer(stages.length);

  return (
    <div className="rounded-2xl p-5 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 space-y-4">
      <div>
        <h3 className="text-base font-bold text-slate-900 dark:text-white">DOM Transformation Animator</h3>
        <p className="text-xs text-slate-500 dark:text-slate-400">Watch HTML become a live DOM tree, get selected by JS, and repaint.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-stretch">
        <div className={`p-3.5 rounded-xl font-mono text-xs bg-[#0b1120] text-slate-200 border ${step === 0 ? 'border-indigo-500 ring-2 ring-indigo-500/30' : 'border-slate-800'}`}>
          <div className="text-[11px] text-slate-400 mb-2">1. index.html</div>
          <div>&lt;body&gt;</div>
          <div className="pl-3">&lt;h1 id="heading"&gt;</div>
          <div className="pl-6 text-emerald-300">{step >= 3 ? 'DOM Updated!' : 'Hello CSC-352'}</div>
          <div className="pl-3">&lt;/h1&gt;</div>
          <div>&lt;/body&gt;</div>
        </div>
        <div className={`p-3.5 rounded-xl text-xs bg-slate-50 dark:bg-[#0d1322] border ${step === 1 || step === 2 ? 'border-sky-500 ring-2 ring-sky-500/30' : 'border-slate-200 dark:border-slate-800'} flex flex-col items-center justify-center gap-2`}>
          <div className="text-[11px] text-slate-500">2. Live DOM Tree</div>
          <div className="px-3 py-1 rounded bg-slate-200 dark:bg-slate-800 font-mono font-semibold">document</div>
          <div className="w-px h-3 bg-slate-400" />
          <div className="px-3 py-1 rounded bg-indigo-100 dark:bg-indigo-500/20 text-indigo-800 dark:text-indigo-200 font-mono">body</div>
          <div className="w-px h-3 bg-slate-400" />
          <motion.div
            animate={prefersReduced ? undefined : { scale: step === 2 ? 1.08 : 1 }}
            className={`px-3 py-1 rounded font-mono border ${step >= 2 ? 'bg-amber-100 dark:bg-amber-500/20 border-amber-500 text-amber-900 dark:text-amber-200 font-bold' : 'bg-white dark:bg-[#111827] border-slate-300 dark:border-slate-700'}`}
          >
            h1#heading
          </motion.div>
        </div>
        <div className={`p-3.5 rounded-xl border ${step === 3 ? 'border-emerald-500 ring-2 ring-emerald-500/30 bg-emerald-50/40 dark:bg-emerald-950/20' : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0d1322]'} flex flex-col justify-center items-center text-center gap-2`}>
          <div className="text-[11px] text-slate-500">3. Rendered Browser View</div>
          <div className={`text-lg font-bold transition-colors ${step >= 3 ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-800 dark:text-slate-200'}`}>
            {step >= 3 ? 'DOM Updated!' : 'Hello CSC-352'}
          </div>
          {step >= 2 && <code className="text-[11px] font-mono text-indigo-600 dark:text-indigo-400">querySelector(&quot;#heading&quot;)</code>}
        </div>
      </div>
      <p className="text-xs text-slate-700 dark:text-slate-300 font-medium">{stages[step].label}: <span className="font-normal text-slate-500 dark:text-slate-400">{stages[step].note}</span></p>
      <PlaybackBar {...props} />
    </div>
  );
}

/* 2. Event Propagation Simulator */
export function EventPropagationAnimator() {
  const path = [
    { zone: 'document', phase: 'Capturing ↓', note: 'Click enters at window / document moving downward.' },
    { zone: 'parent', phase: 'Capturing ↓', note: 'Passes through outer <div class="parent">.' },
    { zone: 'child', phase: 'Capturing ↓', note: 'Passes through <div class="child"> container.' },
    { zone: 'target', phase: 'Target Phase', note: 'Hits the clicked <button> (e.target).' },
    { zone: 'child', phase: 'Bubbling ↑', note: 'Bubbles back up to <div class="child">.' },
    { zone: 'parent', phase: 'Bubbling ↑', note: 'Bubbles back up to <div class="parent"> (where delegation listens!).' }
  ];
  const { step, props } = useStepPlayer(path.length);
  const current = path[step];

  const boxCls = (name: string) =>
    `p-3 rounded-xl border transition-all ${
      current.zone === name
        ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-500/20 ring-2 ring-indigo-500/40'
        : 'border-slate-300 dark:border-slate-700 bg-white/60 dark:bg-[#0d1322]'
    }`;

  return (
    <div className="rounded-2xl p-5 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-base font-bold text-slate-900 dark:text-white">Event Propagation Simulator</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">Capturing down → Target → Bubbling back up.</p>
        </div>
        <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">{current.phase}</span>
      </div>
      <div className={boxCls('document')}>
        <div className="text-[11px] font-mono text-slate-500 mb-2">document</div>
        <div className={boxCls('parent')}>
          <div className="text-[11px] font-mono text-slate-500 mb-2">div.parent</div>
          <div className={boxCls('child')}>
            <div className="text-[11px] font-mono text-slate-500 mb-2">div.child</div>
            <div className="flex justify-center">
              <div className={`px-4 py-2 rounded-lg text-xs font-bold font-mono border ${current.zone === 'target' ? 'bg-amber-500 text-slate-950 border-amber-400 scale-105' : 'bg-indigo-600 text-white border-indigo-500'}`}>
                &lt;button&gt; Target
              </div>
            </div>
          </div>
        </div>
      </div>
      <p className="text-xs text-slate-700 dark:text-slate-300">{current.note}</p>
      <PlaybackBar {...props} />
    </div>
  );
}

/* 3. JavaScript Loops Animator */
export function LoopIterationAnimator() {
  const [loopType, setLoopType] = useState<'for' | 'while' | 'do-while'>('for');
  const total = 5; // i = 0,1,2,3 then exit when i = 4
  const { step, setStep, setPlaying, props } = useStepPlayer(total);
  const iVal = step;
  const isRunning = step < 4;
  const outputs = Array.from({ length: Math.min(step + 1, 4) }, (_, idx) => `i = ${idx}`);

  return (
    <div className="rounded-2xl p-5 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-base font-bold text-slate-900 dark:text-white">Loop Iteration Animator</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">Watch the loop variable change until the condition turns false.</p>
        </div>
        <div className="flex p-1 rounded-lg bg-slate-100 dark:bg-slate-800">
          {(['for', 'while', 'do-while'] as const).map(t => (
            <button
              key={t}
              type="button"
              onClick={() => { setLoopType(t); setPlaying(false); setStep(0); }}
              className={`px-2.5 py-1 text-xs font-mono font-semibold rounded-md cursor-pointer ${
                loopType === t ? 'bg-white dark:bg-indigo-600 text-slate-900 dark:text-white' : 'text-slate-500'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center">
        <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#0d1322] border border-slate-200 dark:border-slate-800">
          <div className="text-[11px] text-slate-500">Current Variable</div>
          <div className="text-2xl font-bold font-mono text-indigo-600 dark:text-indigo-400 tabular-nums mt-1">
            i = {iVal}
          </div>
        </div>
        <div className={`p-4 rounded-xl border ${isRunning ? 'bg-emerald-50 dark:bg-emerald-950/25 border-emerald-400' : 'bg-rose-50 dark:bg-rose-950/25 border-rose-400'}`}>
          <div className="text-[11px] text-slate-600 dark:text-slate-300">Condition (i &lt; 4)</div>
          <div className={`text-lg font-bold font-mono mt-1 ${isRunning ? 'text-emerald-700 dark:text-emerald-300' : 'text-rose-700 dark:text-rose-300'}`}>
            {iVal} &lt; 4 → {isRunning ? 'true' : 'false (STOP)'}
          </div>
        </div>
        <div className="p-4 rounded-xl bg-[#0b1120] border border-slate-800 text-left font-mono text-xs text-emerald-300">
          <div className="text-slate-400 text-[10px] mb-1">Console Output</div>
          {outputs.map(o => <div key={o}>&gt; {o}</div>)}
          {!isRunning && <div className="text-amber-300 mt-1">Loop terminated.</div>}
        </div>
      </div>
      <div className="text-xs text-slate-500 dark:text-slate-400">
        {loopType === 'do-while'
          ? 'do-while always runs the body at least once before evaluating the condition.'
          : loopType === 'while'
          ? 'while checks the condition before each iteration; update i++ inside the body.'
          : 'for combines initialization, condition, and increment in one header.'}
      </div>
      <PlaybackBar {...props} />
    </div>
  );
}

/* 4. Array Methods Step Visualizer */
export function ArrayMethodsAnimator() {
  const input = [2, 5, 8, 11, 14];
  const [method, setMethod] = useState<'map' | 'filter' | 'reduce' | 'find'>('map');
  const { step, setStep, setPlaying, props } = useStepPlayer(input.length);

  const getCellOutput = (val: number, idx: number) => {
    if (idx > step) return '—';
    if (method === 'map') return String(val * 2);
    if (method === 'filter') return val >= 8 ? `keep ${val}` : 'drop';
    if (method === 'find') {
      const firstMatch = input.findIndex(x => x >= 8);
      if (idx > firstMatch) return 'skipped';
      return idx === firstMatch ? `FOUND ${val}` : 'false';
    }
    const acc = input.slice(0, idx + 1).reduce((a, b) => a + b, 0);
    return `sum=${acc}`;
  };

  return (
    <div className="rounded-2xl p-5 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-base font-bold text-slate-900 dark:text-white">Array Methods Step Visualizer</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">Watch each element transform one step at a time.</p>
        </div>
        <div className="flex p-1 rounded-lg bg-slate-100 dark:bg-slate-800">
          {(['map', 'filter', 'reduce', 'find'] as const).map(m => (
            <button
              key={m}
              type="button"
              onClick={() => { setMethod(m); setPlaying(false); setStep(0); }}
              className={`px-2.5 py-1 text-xs font-mono font-semibold rounded-md cursor-pointer ${
                method === m ? 'bg-white dark:bg-indigo-600 text-slate-900 dark:text-white' : 'text-slate-500'
              }`}
            >
              .{m}()
            </button>
          ))}
        </div>
      </div>

      <code className="block text-xs font-mono p-3 rounded-lg bg-[#0b1120] text-sky-300">
        {method === 'map' && 'nums.map(x => x * 2)'}
        {method === 'filter' && 'nums.filter(x => x >= 8)'}
        {method === 'reduce' && 'nums.reduce((acc, x) => acc + x, 0)'}
        {method === 'find' && 'nums.find(x => x >= 8)'}
      </code>

      <div className="grid grid-cols-5 gap-2">
        {input.map((val, idx) => (
          <div
            key={val}
            className={`p-3 rounded-xl border text-center transition-all ${
              idx === step
                ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-500/20 ring-2 ring-indigo-500/30'
                : idx < step
                ? 'border-emerald-400/70 bg-emerald-50/40 dark:bg-emerald-950/20'
                : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0d1322] opacity-70'
            }`}
          >
            <div className="text-[10px] text-slate-500 tabular-nums">[{idx}]</div>
            <div className="text-lg font-bold font-mono text-slate-900 dark:text-white tabular-nums">{val}</div>
            <div className="text-[11px] font-mono text-indigo-600 dark:text-indigo-300 mt-1 truncate">
              {getCellOutput(val, idx)}
            </div>
          </div>
        ))}
      </div>
      <PlaybackBar {...props} />
    </div>
  );
}

/* 5. Fetch API Animator */
export function FetchApiAnimator() {
  const steps = [
    { label: 'Browser sends fetch("/api/student")', out: 'Request queued over HTTPS · GET' },
    { label: 'Server receives & processes request', out: 'Queries database for student record...' },
    { label: 'HTTP Response returned', out: 'Status: 200 OK · res.ok === true' },
    { label: 'res.json() parses payload', out: '{ "name": "Hira", "course": "CSC-352" }' },
    { label: 'DOM renders data on page', out: 'Updated UI without reloading browser.' }
  ];
  const { step, props } = useStepPlayer(steps.length);

  return (
    <div className="rounded-2xl p-5 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 space-y-4">
      <div>
        <h3 className="text-base font-bold text-slate-900 dark:text-white">Fetch API Request Animator</h3>
        <p className="text-xs text-slate-500 dark:text-slate-400">Trace request → response → JSON parse → DOM render.</p>
      </div>
      <div className="grid grid-cols-5 gap-2">
        {['Send', 'Server', '200 OK', 'JSON', 'Render'].map((lbl, idx) => (
          <div
            key={lbl}
            className={`py-3 px-2 rounded-xl border text-center text-xs font-semibold transition-all ${
              idx === step
                ? 'bg-indigo-600 text-white border-indigo-600 scale-105'
                : idx < step
                ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-400 text-emerald-800 dark:text-emerald-300'
                : 'bg-slate-50 dark:bg-[#0d1322] border-slate-200 dark:border-slate-800 text-slate-500'
            }`}
          >
            {idx + 1}. {lbl}
          </div>
        ))}
      </div>
      <div className="p-3.5 rounded-xl bg-[#0b1120] font-mono text-xs space-y-1">
        <div className="text-sky-300">{steps[step].label}</div>
        <div className="text-emerald-300">&gt; {steps[step].out}</div>
      </div>
      <PlaybackBar {...props} />
    </div>
  );
}

/* 6. Promise State Machine Animator */
export function PromiseStateAnimator() {
  const [outcome, setOutcome] = useState<'fulfilled' | 'rejected'>('fulfilled');
  const states = [
    { name: 'Pending', note: 'Async operation running — neither .then() nor .catch() has fired yet.' },
    {
      name: outcome === 'fulfilled' ? 'Fulfilled' : 'Rejected',
      note:
        outcome === 'fulfilled'
          ? 'resolve("Data ready") called → enters .then(data)!'
          : 'reject(new Error("Offline")) called → jumps straight to .catch(err)!'
    },
    { name: 'Finally', note: '.finally() runs regardless of success or failure to clean up loading state.' }
  ];
  const { step, setStep, setPlaying, props } = useStepPlayer(states.length);

  return (
    <div className="rounded-2xl p-5 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-base font-bold text-slate-900 dark:text-white">Promise State Machine</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">Toggle resolve vs reject to inspect settlement.</p>
        </div>
        <div className="flex p-1 rounded-lg bg-slate-100 dark:bg-slate-800">
          {(['fulfilled', 'rejected'] as const).map(o => (
            <button
              key={o}
              type="button"
              onClick={() => { setOutcome(o); setPlaying(false); setStep(0); }}
              className={`px-2.5 py-1 text-xs font-semibold rounded-md capitalize cursor-pointer ${
                outcome === o ? 'bg-white dark:bg-indigo-600 text-slate-900 dark:text-white' : 'text-slate-500'
              }`}
            >
              {o === 'fulfilled' ? 'Resolve' : 'Reject'}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 text-center">
        {states.map((st, idx) => {
          const isCurrent = idx === step;
          const color =
            idx === 0
              ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/30 text-amber-800 dark:text-amber-300'
              : idx === 1
              ? outcome === 'fulfilled'
                ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-800 dark:text-emerald-300'
                : 'border-rose-500 bg-rose-50 dark:bg-rose-950/30 text-rose-800 dark:text-rose-300'
              : 'border-indigo-500 bg-indigo-50 dark:bg-indigo-950/30 text-indigo-800 dark:text-indigo-300';
          return (
            <div
              key={st.name}
              className={`p-4 rounded-xl border font-bold text-sm transition-all ${
                isCurrent ? color + ' ring-2 ring-indigo-500/30' : 'border-slate-200 dark:border-slate-800 text-slate-400'
              }`}
            >
              {idx + 1}. {st.name}
            </div>
          );
        })}
      </div>
      <p className="text-xs text-slate-700 dark:text-slate-300">{states[step].note}</p>
      <PlaybackBar {...props} />
    </div>
  );
}
