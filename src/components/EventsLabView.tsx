import React, { useState } from 'react';
import { Trash2, Plus } from 'lucide-react';

export function EventsLabView() {
  const [log, setLog] = useState<string[]>([]);
  const [clickCount, setClickCount] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [lastKey, setLastKey] = useState<{ key: string; code: string } | null>(null);
  const [formInput, setFormInput] = useState('');
  const [stopProp, setStopProp] = useState(false);
  const [useCapture, setUseCapture] = useState(false);
  const [delegatedItems, setDelegatedItems] = useState(['Button Alpha', 'Button Beta', 'Button Gamma']);

  const pushLog = (msg: string) => {
    setLog(prev => [`${new Date().toLocaleTimeString([], { hour12: false })} · ${msg}`, ...prev].slice(0, 14));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const val = formInput.trim() || '(empty)';
    pushLog(`Form submit intercepted with preventDefault() -> "${val}" (no reload)`);
    setFormInput('');
  };

  const handleDelegatedClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    const btn = target.closest('button[data-item-name]') as HTMLButtonElement | null;
    if (!btn) return;
    pushLog(`Event Delegation handled "${btn.dataset.itemName}" via single parent listener`);
  };

  return (
    <div className="space-y-6 animate-view-enter">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
            Interactive Events Lab
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Experiment live with clicks, mouse tracking, keyboard events, form submit, bubbling, capturing, stopPropagation(), and event delegation.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setLog([])}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer self-start"
        >
          <Trash2 className="w-3.5 h-3.5" />
          Clear Log
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* 1. Button Clicks */}
          <div className="rounded-xl p-5 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 space-y-3">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">Button Click Events</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">Try single click vs double click.</p>
            <button
              type="button"
              onClick={() => {
                setClickCount(c => c + 1);
                pushLog(`click event fired (count: ${clickCount + 1})`);
              }}
              onDoubleClick={() => pushLog('dblclick event fired')}
              className="w-full py-2.5 px-4 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold cursor-pointer tabular-nums"
            >
              Click or Double-Click ({clickCount})
            </button>
          </div>

          {/* 2. Mouse Events */}
          <div
            onMouseEnter={() => pushLog('mouseenter fired on zone')}
            onMouseLeave={() => pushLog('mouseleave fired on zone')}
            onMouseMove={e => {
              const rect = e.currentTarget.getBoundingClientRect();
              setMousePos({
                x: Math.round(e.clientX - rect.left),
                y: Math.round(e.clientY - rect.top)
              });
            }}
            className="rounded-xl p-5 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 flex flex-col justify-between gap-3 select-none"
          >
            <div>
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">Mouse Tracking Zone</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">Move cursor inside this card.</p>
            </div>
            <div className="p-3 rounded-lg bg-slate-100 dark:bg-[#0b1120] font-mono text-xs text-indigo-600 dark:text-indigo-300 tabular-nums">
              clientX offset: {mousePos.x}px · offsetY: {mousePos.y}px
            </div>
          </div>

          {/* 3. Keyboard Events */}
          <div className="rounded-xl p-5 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 space-y-3">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">Keyboard Events (keydown)</h2>
            <input
              type="text"
              placeholder="Click here and press any key..."
              onKeyDown={e => {
                setLastKey({ key: e.key, code: e.code });
                pushLog(`keydown -> key="${e.key}" code="${e.code}"`);
              }}
              className="w-full px-3 py-2 text-xs rounded-lg bg-slate-50 dark:bg-[#0b1120] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
            />
            <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
              {lastKey ? `Last: key="${lastKey.key}" · code="${lastKey.code}"` : 'Waiting for keypress...'}
            </div>
          </div>

          {/* 4. Form Submission & preventDefault */}
          <div className="rounded-xl p-5 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 space-y-3">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">Form Submit + preventDefault()</h2>
            <form onSubmit={handleFormSubmit} className="space-y-2">
              <input
                type="text"
                value={formInput}
                onChange={e => setFormInput(e.target.value)}
                placeholder="Type message and press Enter..."
                className="w-full px-3 py-2 text-xs rounded-lg bg-slate-50 dark:bg-[#0b1120] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
              />
              <button
                type="submit"
                className="w-full py-2 text-xs font-semibold rounded-lg bg-violet-600 hover:bg-violet-700 text-white cursor-pointer"
              >
                Submit Without Reload
              </button>
            </form>
          </div>

          {/* 5. Bubbling, Capturing & stopPropagation */}
          <div className="md:col-span-2 rounded-xl p-5 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                Bubbling vs Capturing &amp; stopPropagation()
              </h2>
              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600 dark:text-slate-300">
                <label className="inline-flex items-center gap-1.5 cursor-pointer">
                  <input type="checkbox" checked={stopProp} onChange={e => setStopProp(e.target.checked)} />
                  Call stopPropagation()
                </label>
                <label className="inline-flex items-center gap-1.5 cursor-pointer">
                  <input type="checkbox" checked={useCapture} onChange={e => setUseCapture(e.target.checked)} />
                  Capture phase
                </label>
              </div>
            </div>

            <div
              onClickCapture={() => { if (useCapture) pushLog('1. OUTER DIV (capture phase ↓)'); }}
              onClick={() => { if (!useCapture) pushLog('2. OUTER DIV (bubble phase ↑)'); }}
              className="p-5 rounded-xl bg-slate-100 dark:bg-[#0d1322] border border-slate-300 dark:border-slate-700 cursor-pointer"
            >
              <div className="text-xs text-slate-500 dark:text-slate-400 mb-3">Outer Parent &lt;div&gt;</div>
              <button
                type="button"
                onClick={e => {
                  if (stopProp) {
                    e.stopPropagation();
                    pushLog('INNER BUTTON clicked — stopPropagation() halted bubbling!');
                  } else {
                    pushLog('INNER BUTTON (target phase)');
                  }
                }}
                className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold cursor-pointer"
              >
                Click Inner Button
              </button>
            </div>
          </div>

          {/* 6. Event Delegation */}
          <div className="md:col-span-2 rounded-xl p-5 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h2 className="text-sm font-bold text-slate-900 dark:text-white">Event Delegation</h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  One single click listener on the container handles all existing and newly added buttons.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setDelegatedItems(prev => [...prev, `Dynamic #${prev.length + 1}`])}
                className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer shrink-0"
              >
                <Plus className="w-3.5 h-3.5" />
                Add Button
              </button>
            </div>

            <div
              onClick={handleDelegatedClick}
              className="flex flex-wrap gap-2 p-4 rounded-lg bg-slate-50 dark:bg-[#0d1322] border border-slate-200 dark:border-slate-800"
            >
              {delegatedItems.map(item => (
                <button
                  key={item}
                  type="button"
                  data-item-name={item}
                  className="px-3 py-1.5 text-xs font-medium rounded-lg bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-indigo-400 cursor-pointer"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Live Event Log */}
        <div className="lg:col-span-5 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-[#0b1120] flex flex-col max-h-[640px]">
          <div className="px-4 py-3 bg-[#0f172a] border-b border-slate-800 flex items-center justify-between text-xs text-slate-400">
            <span>Live Event Stream</span>
            <span className="tabular-nums">{log.length} events</span>
          </div>
          <div className="flex-1 overflow-y-auto thin-scroll p-4 font-mono text-xs space-y-2">
            {log.length === 0 ? (
              <div className="text-slate-500">Interact with any control on the left to observe browser events firing in real time.</div>
            ) : (
              log.map((line, i) => (
                <div key={i} className="px-3 py-2 rounded-lg bg-slate-900/90 border border-slate-800 text-sky-300 leading-relaxed">
                  {line}
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
