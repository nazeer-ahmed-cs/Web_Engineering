import React, { useState } from 'react';
import { RotateCcw, Plus, Trash2 } from 'lucide-react';
import { CodeBlock } from './CodeBlock';

interface DemoItem {
  id: number;
  text: string;
  highlighted: boolean;
}

const DEFAULT_ITEMS: DemoItem[] = [
  { id: 1, text: 'JavaScript Fundamentals', highlighted: false },
  { id: 2, text: 'DOM Selection & Traversal', highlighted: false },
  { id: 3, text: 'Events & Propagation', highlighted: false }
];

export function DomPlaygroundView() {
  const [headingText, setHeadingText] = useState('CSC-352 Sample Page');
  const [headingColor, setHeadingColor] = useState('#e2e8f0');
  const [cardBg, setCardBg] = useState('#111827');
  const [linkUrl, setLinkUrl] = useState('https://developer.mozilla.org');
  const [linkLabel, setLinkLabel] = useState('MDN Web Docs');
  const [newItemText, setNewItemText] = useState('ES6 Destructuring');
  const [items, setItems] = useState<DemoItem[]>(DEFAULT_ITEMS);
  const [selectedSelector, setSelectedSelector] = useState<string>('');
  const [lastCode, setLastCode] = useState<string>(
    `// Interact with any control on the right to see the exact DOM code executed.`
  );
  const [history, setHistory] = useState<string[]>([]);

  const recordCode = (snippet: string) => {
    setLastCode(snippet);
    setHistory(prev => [snippet, ...prev].slice(0, 6));
  };

  const handleChangeText = () => {
    const next = headingText === 'CSC-352 Sample Page' ? 'DOM Updated Live!' : 'CSC-352 Sample Page';
    setHeadingText(next);
    recordCode(`const heading = document.querySelector("#demo-title");\nheading.textContent = "${next}";`);
  };

  const handleTextColor = (color: string, label: string) => {
    setHeadingColor(color);
    recordCode(`const heading = document.getElementById("demo-title");\nheading.style.color = "${color}"; // ${label}`);
  };

  const handleBackground = (color: string, label: string) => {
    setCardBg(color);
    recordCode(`const box = document.querySelector(".demo-stage");\nbox.style.backgroundColor = "${color}"; // ${label}`);
  };

  const handleToggleAttr = () => {
    const isAlt = linkUrl.includes('javascript.info');
    const url = isAlt ? 'https://developer.mozilla.org' : 'https://javascript.info';
    const label = isAlt ? 'MDN Web Docs' : 'JavaScript.info';
    setLinkUrl(url);
    setLinkLabel(label);
    recordCode(`const link = document.querySelector("#demo-link");\nlink.setAttribute("href", "${url}");\nlink.textContent = "${label}";`);
  };

  const handleAddElement = () => {
    const text = newItemText.trim() || `New Topic ${items.length + 1}`;
    const id = Date.now();
    setItems(prev => [...prev, { id, text, highlighted: false }]);
    setNewItemText('');
    recordCode(`const ul = document.querySelector("#topic-list");\nconst li = document.createElement("li");\nli.className = "topic-item";\nli.textContent = "${text}";\nul.append(li);`);
  };

  const handleRemoveLast = () => {
    if (items.length === 0) return;
    setItems(prev => prev.slice(0, -1));
    recordCode(`const list = document.querySelector("#topic-list");\nlist.lastElementChild?.remove();`);
  };

  const handleSelect = (selector: string) => {
    setSelectedSelector(selector);
    if (selector === '#demo-title') {
      recordCode(`const el = document.querySelector("#demo-title");\n// Matched 1 element`);
    } else if (selector === '.topic-item') {
      recordCode(`const els = document.querySelectorAll(".topic-item");\n// Matched ${items.length} elements (static NodeList)`);
    } else if (selector === '#demo-link') {
      recordCode(`const link = document.querySelector("#demo-link");\n// href="${linkUrl}"`);
    }
  };

  const handleUpdateMultiple = () => {
    setItems(prev => prev.map(item => ({ ...item, highlighted: !item.highlighted })));
    recordCode(`document.querySelectorAll(".topic-item").forEach((el) => {\n  el.classList.toggle("highlighted");\n});`);
  };

  const handleReset = () => {
    setHeadingText('CSC-352 Sample Page');
    setHeadingColor('#e2e8f0');
    setCardBg('#111827');
    setLinkUrl('https://developer.mozilla.org');
    setLinkLabel('MDN Web Docs');
    setItems(DEFAULT_ITEMS);
    setSelectedSelector('');
    setLastCode('// Stage reset to initial HTML structure.');
    setHistory([]);
  };

  return (
    <div className="space-y-6 animate-view-enter">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
            Interactive DOM Playground
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Manipulate the live sample HTML page and inspect the exact JavaScript code behind every DOM operation.
          </p>
        </div>
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer self-start"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset Stage
        </button>
      </div>

      {/* Two-zone layout: Sample HTML Stage + Control Deck */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Left Zone: Live Sample HTML Page */}
        <div className="xl:col-span-7 space-y-4">
          <div
            className="demo-stage rounded-2xl p-6 sm:p-8 border border-slate-700 transition-colors duration-200 space-y-5"
            style={{ backgroundColor: cardBg }}
          >
            <div className="flex items-center justify-between text-xs text-slate-400 pb-3 border-b border-white/10">
              <span>Sample HTML Preview</span>
              <span>#demo-stage</span>
            </div>

            <div className="space-y-2">
              <h2
                id="demo-title"
                className={`text-2xl font-bold transition-all rounded-lg ${
                  selectedSelector === '#demo-title' ? 'ring-2 ring-indigo-400 ring-offset-2 ring-offset-slate-900 px-2 py-1' : ''
                }`}
                style={{ color: headingColor }}
              >
                {headingText}
              </h2>
              <p className="text-sm text-slate-300">
                Reference link:{' '}
                <span
                  id="demo-link"
                  className={`underline text-indigo-300 font-medium ${
                    selectedSelector === '#demo-link' ? 'ring-2 ring-indigo-400 rounded px-1' : ''
                  }`}
                >
                  {linkLabel}
                </span>{' '}
                <span className="text-xs text-slate-400 font-mono">({linkUrl})</span>
              </p>
            </div>

            <ul id="topic-list" className="space-y-2">
              {items.length === 0 ? (
                <li className="text-xs text-slate-400 italic py-4 text-center border border-dashed border-slate-700 rounded-lg">
                  List is empty — add a new element using the controls.
                </li>
              ) : (
                items.map((item, idx) => (
                  <li
                    key={item.id}
                    className={`topic-item flex items-center justify-between px-4 py-2.5 rounded-lg text-sm border transition-all ${
                      item.highlighted
                        ? 'bg-violet-600/30 border-violet-400 text-white font-semibold'
                        : 'bg-slate-950/40 border-slate-700/80 text-slate-200'
                    } ${
                      selectedSelector === '.topic-item' ? 'ring-2 ring-sky-400' : ''
                    }`}
                  >
                    <span>
                      {idx + 1}. {item.text}
                    </span>
                    <span className="text-[11px] font-mono text-slate-400">&lt;li.topic-item&gt;</span>
                  </li>
                ))
              )}
            </ul>
          </div>

          <CodeBlock code={lastCode} label="Generated JavaScript DOM Code" />
        </div>

        {/* Right Zone: Control Deck */}
        <div className="xl:col-span-5 rounded-2xl p-5 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 space-y-5">
          <div>
            <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
              1. Text &amp; Attributes
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={handleChangeText}
                className="px-3 py-2 text-xs font-semibold rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer"
              >
                Toggle Heading Text
              </button>
              <button
                type="button"
                onClick={handleToggleAttr}
                className="px-3 py-2 text-xs font-semibold rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                Change href Attribute
              </button>
            </div>
          </div>

          <div>
            <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
              2. Text Color
            </div>
            <div className="flex flex-wrap gap-2">
              {[
                { label: 'Slate', color: '#e2e8f0' },
                { label: 'Sky', color: '#38bdf8' },
                { label: 'Violet', color: '#c084fc' },
                { label: 'Emerald', color: '#34d399' }
              ].map(c => (
                <button
                  key={c.label}
                  type="button"
                  onClick={() => handleTextColor(c.color, c.label)}
                  className="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
              3. Stage Background
            </div>
            <div className="flex flex-wrap gap-2">
              {[
                { label: 'Deep Navy', color: '#111827' },
                { label: 'Midnight Indigo', color: '#1e1b4b' },
                { label: 'Royal Slate', color: '#172554' },
                { label: 'Plum Night', color: '#2e1065' }
              ].map(b => (
                <button
                  key={b.label}
                  type="button"
                  onClick={() => handleBackground(b.color, b.label)}
                  className="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  {b.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
              4. Add &amp; Remove Elements
            </div>
            <div className="flex gap-2 mb-2">
              <input
                type="text"
                value={newItemText}
                onChange={e => setNewItemText(e.target.value)}
                placeholder="New topic text..."
                className="flex-1 min-w-0 px-3 py-2 text-xs rounded-lg bg-slate-50 dark:bg-[#0b1120] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
              />
              <button
                type="button"
                onClick={handleAddElement}
                className="inline-flex items-center gap-1 px-3 py-2 text-xs font-semibold rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer shrink-0"
              >
                <Plus className="w-3.5 h-3.5" />
                Add
              </button>
            </div>
            <button
              type="button"
              onClick={handleRemoveLast}
              disabled={items.length === 0}
              className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-rose-200 dark:border-rose-800/70 text-rose-700 dark:text-rose-300 hover:bg-rose-50 dark:hover:bg-rose-950/30 disabled:opacity-40 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Remove Last Element
            </button>
          </div>

          <div>
            <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
              5. Select &amp; Batch Update
            </div>
            <div className="flex flex-wrap gap-2 mb-2">
              {[
                { label: 'Select #demo-title', sel: '#demo-title' },
                { label: 'Select .topic-item', sel: '.topic-item' },
                { label: 'Select #demo-link', sel: '#demo-link' }
              ].map(s => (
                <button
                  key={s.sel}
                  type="button"
                  onClick={() => handleSelect(s.sel)}
                  className="px-2.5 py-1.5 text-xs font-mono rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  {s.label}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={handleUpdateMultiple}
              className="w-full px-3 py-2 text-xs font-semibold rounded-lg bg-violet-600 hover:bg-violet-700 text-white cursor-pointer"
            >
              Highlight Multiple Elements (forEach)
            </button>
          </div>

          {history.length > 0 && (
            <div className="pt-3 border-t border-slate-100 dark:border-slate-800">
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5">
                Operation Log ({history.length})
              </div>
              <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 space-y-1 max-h-28 overflow-y-auto thin-scroll">
                {history.map((h, i) => (
                  <div key={i} className="truncate">
                    {i + 1}. {h.split('\n')[0]}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
