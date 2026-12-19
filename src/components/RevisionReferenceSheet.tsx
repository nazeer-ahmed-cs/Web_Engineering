import React, { useState } from 'react';
import { BookOpen, ArrowLeftRight, Code2, AlertTriangle } from 'lucide-react';
import { CodeBlock } from './CodeBlock';

const KEY_DEFINITIONS = [
  { term: 'Scope', def: 'The region of code where a variable is accessible (global, function, or block scope).' },
  { term: 'Closure', def: 'A function that retains access to variables from its outer lexical scope even after the outer function returns.' },
  { term: 'Higher-Order Function', def: 'A function that takes another function as an argument, returns a function, or both.' },
  { term: 'DOM', def: 'The in-memory tree of nodes the browser builds from HTML so JavaScript can read and modify the page.' },
  { term: 'Event Delegation', def: 'Attaching one listener to a parent element and checking e.target.closest() to handle dynamic child events via bubbling.' },
  { term: 'REST', def: 'An architectural style for stateless HTTP APIs using resource nouns in URLs and standard verbs (GET, POST, PUT, PATCH, DELETE).' },
  { term: 'JSON', def: 'A lightweight, strict text format for exchanging structured data using double-quoted keys and strings.' },
  { term: 'Promise', def: 'An object representing the eventual completion (fulfilled) or failure (rejected) of an asynchronous operation.' },
  { term: 'Iterator', def: 'An object with a next() method returning { value, done } that powers for...of loops and spread syntax.' },
  { term: 'Temporal Dead Zone (TDZ)', def: 'The period between entering a block and executing a let/const declaration where accessing it throws a ReferenceError.' }
];

const ONE_SENTENCE_DIFFS = [
  { pair: 'var vs let / const', diff: 'var is function-scoped and hoisted as undefined, whereas let and const are block-scoped and remain in the TDZ until declared.' },
  { pair: '== vs ===', diff: '== converts operands to the same type before comparing, while === checks both value and data type strictly with no coercion.' },
  { pair: 'map() vs forEach()', diff: 'map() returns a new transformed array of the same length, whereas forEach() only executes side effects and always returns undefined.' },
  { pair: 'slice() vs splice()', diff: 'slice() returns a shallow copy without changing the original array, while splice() mutates the original array by adding or removing items.' },
  { pair: 'NodeList vs HTMLCollection', diff: 'querySelectorAll() returns a static NodeList supporting forEach(), whereas getElementsByClassName/TagName return a live HTMLCollection that updates with DOM mutations.' },
  { pair: 'firstChild vs firstElementChild', diff: 'firstChild returns the first child node (including text or comments), while firstElementChild skips non-elements and returns the first HTML element.' },
  { pair: 'textContent vs innerHTML', diff: 'textContent inserts raw plain text safely without parsing HTML, whereas innerHTML parses HTML markup (which risks XSS with untrusted input).' },
  { pair: 'preventDefault() vs stopPropagation()', diff: 'preventDefault() cancels the browser’s default action (like form submit), while stopPropagation() stops the event from bubbling or capturing to other listeners.' },
  { pair: 'localStorage vs Cookies', diff: 'localStorage stores ~5 MB client-side with no auto-expiry, whereas Cookies store ~4 KB and are automatically sent with every matching HTTP request.' },
  { pair: 'PUT vs PATCH', diff: 'PUT replaces an entire resource with the new payload, while PATCH applies a partial update to only the provided fields.' },
  { pair: 'XHR vs Fetch API', diff: 'XHR relies on event callbacks with built-in upload progress events, whereas Fetch uses cleaner Promises and async/await (requiring manual response.ok checks).' },
  { pair: 'Spread vs Rest (...)', diff: 'Spread expands an iterable/object into individual values, while Rest gathers remaining arguments/properties into an array or object.' },
  { pair: 'Promise.all() vs Promise.race()', diff: 'Promise.all() waits for every promise to fulfill (rejecting on the first error), whereas Promise.race() settles as soon as the very first promise settles.' }
];

const SYNTAX_SNIPPETS = [
  {
    title: 'Array Methods Pipeline',
    code: `const passed = scores.filter(s => s >= 50);\nconst doubled = nums.map(n => n * 2);\nconst total = prices.reduce((acc, p) => acc + p, 0);\nconst first = users.find(u => u.id === 5);\nconst asc = nums.slice().sort((a, b) => a - b);`
  },
  {
    title: 'DOM Selection & Safe Creation',
    code: `const el = document.querySelector("#settings .btn");\nconst cards = document.querySelectorAll(".card");\nconst li = document.createElement("li");\nli.textContent = "Saved";\nlist.appendChild(li); // or list.prepend(li);`
  },
  {
    title: 'Event Delegation & LocalStorage',
    code: `list.addEventListener("click", (e) => {\n  const btn = e.target.closest(".del");\n  if (btn) btn.closest("li").remove();\n});\nlocalStorage.setItem("prefs", JSON.stringify({ dark: true }));\nconst prefs = JSON.parse(localStorage.getItem("prefs")) || {};`
  },
  {
    title: 'Safe Fetch API + Async/Await',
    code: `async function loadUsers() {\n  try {\n    const res = await fetch("/api/users");\n    if (!res.ok) throw new Error(\`HTTP \${res.status}\`);\n    return await res.json();\n  } catch (err) {\n    console.error("Request failed:", err.message);\n  }\n}`
  }
];

const COMMON_MISTAKES = [
  { title: 'Assuming fetch() rejects on 404/500', fix: 'fetch() only rejects on network failures. Always check if (!res.ok) throw new Error(...).' },
  { title: 'Forgetting await before res.json()', fix: 'res.json() returns a second Promise — omitting await yields Promise { <pending> }.' },
  { title: 'Storing objects directly in localStorage', fix: 'Without JSON.stringify(), objects become "[object Object]". Always stringify on save and parse on read.' },
  { title: 'Removing items from a live HTMLCollection in a for-loop', fix: 'As elements leave the collection, indices shift and items get skipped. Use while (items.length > 0) items[0]...' },
  { title: 'Using scores.sort() for numbers', fix: 'Default sort() compares UTF-16 strings ("100" < "2"). Always pass (a, b) => a - b.' },
  { title: 'Single quotes or trailing commas in JSON', fix: 'Strict JSON demands double-quoted keys and strings with no trailing commas or comments.' },
  { title: 'Using var inside a setTimeout loop', fix: 'All callbacks share one var binding. Use block-scoped let so each iteration gets its own value.' },
  { title: 'Thinking spread {...obj} performs a deep copy', fix: 'Spread copies only top-level properties; nested objects stay shared references.' }
];

export function RevisionReferenceSheet() {
  const [tab, setTab] = useState<'diffs' | 'defs' | 'syntax' | 'mistakes'>('diffs');

  return (
    <section className="rounded-2xl p-6 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Quick Exam Reference &amp; Cheat Sheet
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Fast revision for definitions, one-sentence exam differences, syntax patterns, and classic mistakes.
          </p>
        </div>

        <div className="flex flex-wrap gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          {[
            { id: 'diffs' as const, label: 'Differences', icon: ArrowLeftRight },
            { id: 'defs' as const, label: 'Definitions', icon: BookOpen },
            { id: 'syntax' as const, label: 'Syntax', icon: Code2 },
            { id: 'mistakes' as const, label: 'Mistakes', icon: AlertTriangle }
          ].map(item => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                  tab === item.id
                    ? 'bg-white dark:bg-[#111827] text-indigo-600 dark:text-indigo-400 shadow-xs'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {tab === 'diffs' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {ONE_SENTENCE_DIFFS.map(d => (
            <div key={d.pair} className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#0d1322] border border-slate-200/80 dark:border-slate-800 space-y-1">
              <div className="text-xs font-bold text-indigo-600 dark:text-indigo-400">{d.pair}</div>
              <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">{d.diff}</p>
            </div>
          ))}
        </div>
      )}

      {tab === 'defs' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {KEY_DEFINITIONS.map(item => (
            <div key={item.term} className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#0d1322] border border-slate-200/80 dark:border-slate-800 space-y-1">
              <div className="text-xs font-bold text-slate-900 dark:text-white">{item.term}</div>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{item.def}</p>
            </div>
          ))}
        </div>
      )}

      {tab === 'syntax' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
          {SYNTAX_SNIPPETS.map(s => (
            <div key={s.title} className="space-y-1.5">
              <div className="text-xs font-bold text-slate-800 dark:text-slate-200">{s.title}</div>
              <CodeBlock code={s.code} label="ES6+" />
            </div>
          ))}
        </div>
      )}

      {tab === 'mistakes' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {COMMON_MISTAKES.map(m => (
            <div key={m.title} className="p-3.5 rounded-xl bg-rose-50/50 dark:bg-rose-950/20 border border-rose-200/70 dark:border-rose-900/50 space-y-1">
              <div className="text-xs font-bold text-rose-700 dark:text-rose-300">{m.title}</div>
              <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">{m.fix}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
