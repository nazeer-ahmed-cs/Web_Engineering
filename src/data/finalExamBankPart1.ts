import { FinalExamQuestion } from '../types/course';

/**
 * Final Exam Preparation Bank — Part 1
 * Covers Categories 1–6:
 *  - js-fundamentals
 *  - vars-types-ops-loops
 *  - functions-closures-hof
 *  - array-methods
 *  - dom-manipulation
 *  - events-propagation
 *
 * Original final-syllabus questions modeled on the teacher's exam style
 * (all 14 formats, Easy / Medium / Hard, no copied mid-exam items).
 */
export const finalExamBankPart1: FinalExamQuestion[] = [
  // ===================== 1. JS FUNDAMENTALS =====================
  {
    id: 'fx-jsf-1',
    format: 'mcq',
    category: 'js-fundamentals',
    moduleId: 'mod-1',
    difficulty: 'Easy',
    marks: 2,
    title: 'Script Loading Strategy',
    prompt:
      'A web page loads an external JavaScript file inside <head>. Which attribute ensures the script downloads in parallel with HTML parsing and executes only AFTER the entire DOM is parsed, preserving script order?',
    options: ['async', 'defer', 'module-sync', 'preload'],
    correctIndex: 1,
    explanation:
      'defer downloads the script in parallel and waits until HTML parsing finishes before executing scripts in document order.',
    whyWrong:
      'async executes immediately when downloaded (breaking order and possibly running before DOM is ready); module-sync is invalid; preload only hints resource fetching.'
  },
  {
    id: 'fx-jsf-2',
    format: 'true-false',
    category: 'js-fundamentals',
    moduleId: 'mod-1',
    difficulty: 'Easy',
    marks: 1,
    title: 'Strict Mode Undeclared Variables',
    prompt:
      'With "use strict" enabled at the top of a script, assigning a value to an undeclared variable silently creates a global property on window.',
    options: ['True', 'False'],
    correctIndex: 1,
    explanation:
      'False. In strict mode, assigning to an undeclared identifier throws a ReferenceError instead of creating an accidental global variable.'
  },
  {
    id: 'fx-jsf-3',
    format: 'short-diff',
    category: 'js-fundamentals',
    moduleId: 'mod-1',
    difficulty: 'Easy',
    marks: 2,
    title: 'defer vs async Scripts',
    prompt:
      'In ONE concise sentence, state the key execution difference between <script defer> and <script async>.',
    rubricKeywords: ['order', 'html', 'dom', 'download', 'parallel', 'wait'],
    referenceAnswer:
      'Both download in parallel with HTML parsing, but async executes immediately upon download without preserving order while defer waits until HTML parsing completes and executes scripts in order.',
    explanation:
      'A strong one-sentence answer mentions both timing relative to HTML parsing and execution order.'
  },
  {
    id: 'fx-jsf-4',
    format: 'calculation',
    category: 'js-fundamentals',
    moduleId: 'mod-1',
    difficulty: 'Medium',
    marks: 3,
    title: 'CSS Box Model Total Width',
    prompt:
      'A card uses default content-box sizing: width: 240px; padding: 16px 20px; border: 3px solid #333; margin: 12px. Calculate the total horizontal space (in px) occupied by the element including margin.',
    code: `.card {\n  box-sizing: content-box;\n  width: 240px;\n  padding: 16px 20px;\n  border: 3px solid #333;\n  margin: 12px;\n}`,
    expectedOutput: '310',
    acceptedAnswers: ['310', '310px', '310 px'],
    stepByStep: [
      'Content width = 240px',
      'Horizontal padding (left + right) = 20 + 20 = 40px',
      'Horizontal border (left + right) = 3 + 3 = 6px',
      'Rendered border-box width = 240 + 40 + 6 = 286px',
      'Horizontal margin (left + right) = 12 + 12 = 24px',
      'Total space including margin = 286 + 24 = 310px'
    ],
    explanation:
      'With content-box, padding, border, and margin are all added outside the declared width on both left and right sides.'
  },
  {
    id: 'fx-jsf-5',
    format: 'calculation',
    category: 'js-fundamentals',
    moduleId: 'mod-1',
    difficulty: 'Hard',
    marks: 3,
    title: 'CSS Specificity Tuple Calculation',
    prompt:
      'Compute the CSS specificity value (as a 3-digit tuple a,b,c with no spaces like 123) for the selector below:',
    code: `main#app .card[data-active="true"]:hover > p::first-line`,
    expectedOutput: '133',
    acceptedAnswers: ['133', '1,3,3', '(1,3,3)', '0,1,3,3', '1-3-3'],
    stepByStep: [
      'IDs (a): #app -> 1',
      'Classes, attribute selectors, pseudo-classes (b): .card, [data-active="true"], :hover -> 3',
      'Elements & pseudo-elements (c): main, p, ::first-line -> 3',
      'Combined specificity tuple: (1, 3, 3) -> 133'
    ],
    explanation:
      'Specificity counts (IDs, classes/attributes/pseudo-classes, elements/pseudo-elements). Here: #app (1), .card + [data-active="true"] + :hover (3), and main + p + ::first-line (3), giving 133.'
  },
  {
    id: 'fx-jsf-6',
    format: 'fill-blank',
    category: 'js-fundamentals',
    moduleId: 'mod-1',
    difficulty: 'Easy',
    marks: 2,
    title: 'Console Output Levels',
    prompt:
      'Fill in the two console method names: use console.____() to display tabular data cleanly, and console.____() to measure elapsed time paired with console.timeEnd().',
    blankLabels: ['First blank (tabular data)', 'Second blank (start timer)'],
    acceptedBlanks: [['table'], ['time']],
    explanation:
      'console.table() formats arrays/objects as interactive tables, and console.time("label") starts a timer stopped by console.timeEnd("label").'
  },

  // ===================== 2. VARS, TYPES, OPS, LOOPS =====================
  {
    id: 'fx-var-1',
    format: 'output',
    category: 'vars-types-ops-loops',
    moduleId: 'mod-1',
    difficulty: 'Medium',
    marks: 3,
    title: 'Coercion & Short-Circuit Output',
    prompt: 'Predict the exact console output (space-separated on one line).',
    code: `console.log("5" + 2 - 1, Boolean("0"), null ?? "fallback");`,
    expectedOutput: '51 true fallback',
    acceptedAnswers: ['51 true fallback'],
    stepByStep: [
      '"5" + 2 evaluates left-to-right to string "52".',
      '"52" - 1 coerces "52" to number 52, giving 51.',
      'Boolean("0") is true because any non-empty string is truthy.',
      'null ?? "fallback" returns "fallback" because ?? only triggers on null or undefined.'
    ],
    explanation:
      'The + operator concatenates when either operand is a string; - coerces to numbers; non-empty strings are truthy; nullish coalescing (??) checks only null/undefined.'
  },
  {
    id: 'fx-var-2',
    format: 'output',
    category: 'vars-types-ops-loops',
    moduleId: 'mod-1',
    difficulty: 'Hard',
    marks: 3,
    title: 'Temporal Dead Zone & Hoisting',
    prompt: 'What happens when this code runs?',
    code: `console.log(a);\nconsole.log(b);\nvar a = 10;\nlet b = 20;`,
    options: [
      'Prints 10 then 20',
      'Prints undefined then undefined',
      'Prints undefined then throws ReferenceError',
      'Throws SyntaxError before running'
    ],
    correctIndex: 2,
    explanation:
      'var declarations are hoisted and initialized to undefined, whereas let declarations stay in the Temporal Dead Zone (TDZ) until their line executes, throwing a ReferenceError.',
    whyWrong:
      'Values are never hoisted (so not 10/20); let does not default to undefined before declaration; there is no duplicate syntax error.'
  },
  {
    id: 'fx-var-3',
    format: 'debug-rewrite',
    category: 'vars-types-ops-loops',
    moduleId: 'mod-1',
    difficulty: 'Medium',
    marks: 4,
    title: 'Debug Equality & Loop Boundary',
    prompt:
      'The loop below is supposed to sum only numeric scores strictly greater than 0 and skip the string "0". Identify the bug and rewrite the corrected condition.',
    buggyCode: `const scores = [10, "0", 20, "", false, 30];\nlet total = 0;\nfor (let i = 0; i <= scores.length; i++) {\n  if (scores[i] != 0) total += scores[i];\n}`,
    correctedCode: `const scores = [10, "0", 20, "", false, 30];\nlet total = 0;\nfor (let i = 0; i < scores.length; i++) {\n  if (typeof scores[i] === "number" && scores[i] > 0) {\n    total += scores[i];\n  }\n}`,
    rubricKeywords: ['< scores.length', 'typeof', 'number', '> 0'],
    stepByStep: [
      'Bug 1: i <= scores.length reads undefined on the last iteration, turning total into NaN.',
      'Bug 2: != 0 uses loose coercion, so "" and false equal 0 while undefined != 0 is true.',
      'Fix: use i < scores.length and guard with typeof scores[i] === "number" && scores[i] > 0.'
    ],
    explanation:
      'Off-by-one loop bounds yield undefined, and loose equality triggers surprising coercions when mixing numbers, strings, and booleans.'
  },
  {
    id: 'fx-var-4',
    format: 'compare',
    category: 'vars-types-ops-loops',
    moduleId: 'mod-1',
    difficulty: 'Easy',
    marks: 4,
    title: 'Compare == vs === and ?? vs ||',
    prompt: 'Fill in the missing comparison cells using the word bank.',
    compareHeaders: ['Behavior', '== (Loose)', '=== (Strict)'],
    compareRows: [
      { criterion: 'Performs type coercion', colA: 'Yes', colB: 'No', blankCol: 'B' },
      { criterion: '5 vs "5" result', colA: 'true', colB: 'false', blankCol: 'A' },
      { criterion: 'Recommended for safe checks', colA: 'Rarely', colB: 'Always', blankCol: 'B' }
    ],
    compareWordBank: ['No', 'true', 'Always', 'Yes', 'false'],
    explanation:
      '=== compares both value and data type without implicit coercion, preventing subtle bugs like "" == 0 evaluating to true.'
  },
  {
    id: 'fx-var-5',
    format: 'calculation',
    category: 'vars-types-ops-loops',
    moduleId: 'mod-1',
    difficulty: 'Medium',
    marks: 3,
    title: 'Loop Trace & Iteration Math',
    prompt: 'Calculate the exact final value of sum printed by the snippet below.',
    code: `let sum = 0;\nfor (let i = 1; i <= 10; i += 2) {\n  if (i === 5) continue;\n  sum += i;\n}\nconsole.log(sum);`,
    expectedOutput: '20',
    acceptedAnswers: ['20'],
    stepByStep: [
      'Loop values of i: 1, 3, 5, 7, 9.',
      'i = 5 is skipped by continue.',
      'Remaining sum: 1 + 3 + 7 + 9 = 20.'
    ],
    explanation: 'continue skips only the current iteration (i === 5), leaving 1 + 3 + 7 + 9 = 20.'
  },
  {
    id: 'fx-var-6',
    format: 'multi-select',
    category: 'vars-types-ops-loops',
    moduleId: 'mod-1',
    difficulty: 'Medium',
    marks: 2,
    title: 'Falsy Values in JavaScript',
    prompt: 'Select ALL THREE values that are falsy in JavaScript.',
    options: ['"0"', '"" (empty string)', 'NaN', '[] (empty array)', '0', '{} (empty object)'],
    correctIndices: [1, 2, 4],
    explanation:
      'The falsy values in JS are false, 0, -0, 0n, "", null, undefined, and NaN. Non-empty strings ("0") and all objects/arrays ([], {}) are truthy.',
    whyWrong: '"0", [], and {} are always truthy even though they look empty or zero-like.'
  },

  // ===================== 3. FUNCTIONS, SCOPE, CLOSURES, HOF =====================
  {
    id: 'fx-fn-1',
    format: 'output',
    category: 'functions-closures-hof',
    moduleId: 'mod-2',
    difficulty: 'Hard',
    marks: 4,
    title: 'Closure Counter Independence',
    prompt: 'Predict the exact console output (space-separated).',
    code: `function makeCounter(start) {\n  let count = start;\n  return () => ++count;\n}\nconst a = makeCounter(10);\nconst b = makeCounter(2);\nconsole.log(a(), a(), b());`,
    expectedOutput: '11 12 3',
    acceptedAnswers: ['11 12 3'],
    stepByStep: [
      'a closes over its own lexical environment with count = 10.',
      'b closes over a separate lexical environment with count = 2.',
      'a() increments to 11; second a() increments to 12; b() increments to 3.'
    ],
    explanation:
      'Each invocation of makeCounter creates a fresh closure with private, independent state.'
  },
  {
    id: 'fx-fn-2',
    format: 'output',
    category: 'functions-closures-hof',
    moduleId: 'mod-2',
    difficulty: 'Hard',
    marks: 3,
    title: 'Classic var vs let in setTimeout Loop',
    prompt: 'What does this loop print after ~10ms?',
    code: `for (var i = 0; i < 3; i++) {\n  setTimeout(() => console.log(i), 10);\n}`,
    options: ['0 1 2', '3 3 3', '0 0 0', 'ReferenceError'],
    correctIndex: 1,
    explanation:
      'var is function-scoped, so all three callbacks share the same i binding. When the timers run after the loop ends, i is already 3.',
    whyWrong:
      '0 1 2 would only happen if you replaced var with block-scoped let (or wrapped each iteration in a closure).'
  },
  {
    id: 'fx-fn-3',
    format: 'complete-code',
    category: 'functions-closures-hof',
    moduleId: 'mod-2',
    difficulty: 'Medium',
    marks: 3,
    title: 'Complete a Higher-Order Multiplier',
    prompt:
      'Fill in the two blanks so multiplyBy(3)(5) returns 15 using a closure.',
    code: `function multiplyBy(factor) {\n  ___ (num) {\n    ___ num * factor;\n  };\n}`,
    blankLabels: ['Blank 1 (return function keyword)', 'Blank 2 (inner return)'],
    acceptedBlanks: [
      ['return function', 'return'],
      ['return']
    ],
    explanation:
      'A higher-order function returns another function that closes over factor and returns num * factor.'
  },
  {
    id: 'fx-fn-4',
    format: 'short-diff',
    category: 'functions-closures-hof',
    moduleId: 'mod-2',
    difficulty: 'Easy',
    marks: 2,
    title: 'Lexical Scope vs Closure',
    prompt:
      'State in one sentence the difference between a function declaration and a function expression regarding hoisting.',
    rubricKeywords: ['hoist', 'declaration', 'expression', 'before', 'body'],
    referenceAnswer:
      'A function declaration is hoisted completely (allowing calls before its definition), whereas a function expression is not initialized before its assignment executes.',
    explanation:
      'Declarations bind both name and function body during creation phase; expressions follow the hoisting rules of their variable keyword (var/let/const).'
  },
  {
    id: 'fx-fn-5',
    format: 'arrange-code',
    category: 'functions-closures-hof',
    moduleId: 'mod-2',
    difficulty: 'Medium',
    marks: 3,
    title: 'Arrange Curried Logger Closure',
    prompt: 'Arrange these 4 statements so the error logger closure runs cleanly.',
    orderedLines: [
      'const createLogger = (prefix) => (msg) => `[${prefix}] ${msg}`;',
      'const errorLog = createLogger("ERR");',
      'const output = errorLog("Timeout");',
      'console.log(output);'
    ],
    explanation:
      'First define the curried factory, then specialize it with "ERR", call it with the message, and finally log the result.'
  },
  {
    id: 'fx-fn-6',
    format: 'scenario',
    category: 'functions-closures-hof',
    moduleId: 'mod-2',
    difficulty: 'Medium',
    marks: 3,
    title: 'Debounce / Once Utility Scenario',
    prompt:
      'A payment button must call chargeCard() only on the very first click and ignore accidental double-clicks. Which pattern best solves this without polluting global scope?',
    options: [
      'A global flag reset by setInterval',
      'A higher-order once(fn) wrapper storing a private called boolean in a closure',
      'Re-declaring chargeCard inside a loop',
      'Using eval() to delete the function'
    ],
    correctIndex: 1,
    explanation:
      'Wrapping chargeCard in a closure-based once(fn) keeps the called state private and guarantees single execution.',
    whyWrong:
      'Global flags leak state and can be overwritten; loops or eval() are unsafe and brittle.'
  },

  // ===================== 4. ARRAY METHODS & OUTPUT =====================
  {
    id: 'fx-arr-1',
    format: 'output',
    category: 'array-methods',
    moduleId: 'mod-2',
    difficulty: 'Medium',
    marks: 3,
    title: 'Chained filter → map → reduce Output',
    prompt: 'Predict the exact number printed to the console.',
    code: `const nums = [1, 2, 3, 4, 5, 6];\nconst result = nums\n  .filter(n => n % 2 === 0)\n  .map(n => n * 10)\n  .reduce((acc, n) => acc + n, 5);\nconsole.log(result);`,
    expectedOutput: '125',
    acceptedAnswers: ['125'],
    stepByStep: [
      'filter keeps evens: [2, 4, 6]',
      'map multiplies each by 10: [20, 40, 60]',
      'reduce sums starting from 5: 5 + 20 + 40 + 60 = 125'
    ],
    explanation:
      'The initial accumulator value (5) is included in the sum, yielding 125.'
  },
  {
    id: 'fx-arr-2',
    format: 'matching',
    category: 'array-methods',
    moduleId: 'mod-2',
    difficulty: 'Easy',
    marks: 4,
    title: 'Match Array Methods to Return Values',
    prompt: 'Match each JavaScript array method with what it returns.',
    pairs: [
      { prompt: 'map()', match: 'New array of transformed items (same length)' },
      { prompt: 'filter()', match: 'New array of items passing predicate' },
      { prompt: 'find()', match: 'First matching element or undefined' },
      { prompt: 'some()', match: 'Boolean true if at least one item matches' },
      { prompt: 'forEach()', match: 'Always returns undefined' }
    ],
    unusedDistractor: 'Mutates array and returns new length',
    explanation:
      'map/filter return new arrays, find returns the first match, some returns a boolean, and forEach only runs side effects returning undefined.'
  },
  {
    id: 'fx-arr-3',
    format: 'debug-rewrite',
    category: 'array-methods',
    moduleId: 'mod-2',
    difficulty: 'Medium',
    marks: 3,
    title: 'Fix Default Lexicographic sort()',
    prompt:
      'This code sorts scores as [100, 2, 25, 9] instead of ascending numeric order. Rewrite the sort call to fix it.',
    buggyCode: `const scores = [100, 2, 25, 9];\nscores.sort();`,
    correctedCode: `const scores = [100, 2, 25, 9];\nscores.sort((a, b) => a - b);`,
    rubricKeywords: ['sort', 'a - b', '=>'],
    stepByStep: [
      'Default sort() converts numbers to strings and sorts by UTF-16 code units ("100" < "2").',
      'Passing comparator (a, b) => a - b sorts numerically in ascending order: [2, 9, 25, 100].'
    ],
    explanation:
      'Always provide a numeric comparator (a, b) => a - b when sorting numbers in JavaScript.'
  },
  {
    id: 'fx-arr-4',
    format: 'programming',
    category: 'array-methods',
    moduleId: 'mod-2',
    difficulty: 'Hard',
    marks: 5,
    title: 'Compute Passing Student Averages',
    prompt:
      'Write a function topStudentNames(students) that returns an array of uppercase names of students whose average score is >= 70.',
    starterCode: `function topStudentNames(students) {\n  // Each item: { name: "Ali", scores: [80, 75, 90] }\n  \n}`,
    referenceAnswer: `function topStudentNames(students) {\n  return students\n    .filter(s => {\n      const avg = s.scores.reduce((a, b) => a + b, 0) / s.scores.length;\n      return avg >= 70;\n    })\n    .map(s => s.name.toUpperCase());\n}`,
    rubricKeywords: ['filter', 'reduce', 'map', 'toUpperCase', '70', 'return'],
    stepByStep: [
      'Use filter() to retain only students whose average score >= 70.',
      'Inside filter, compute the average using reduce((a, b) => a + b, 0) / s.scores.length.',
      'Chain map(s => s.name.toUpperCase()) to return the formatted names.'
    ],
    explanation:
      'Chaining filter, reduce, and map produces a clean, immutable transformation pipeline.'
  },
  {
    id: 'fx-arr-5',
    format: 'fill-blank',
    category: 'array-methods',
    moduleId: 'mod-2',
    difficulty: 'Easy',
    marks: 2,
    title: 'Non-Mutating vs Mutating Slice',
    prompt:
      'Complete the sentence: Array.prototype.____() returns a shallow copy without modifying the original array, whereas Array.prototype.____() mutates the array in place.',
    blankLabels: ['Non-mutating method', 'Mutating method'],
    acceptedBlanks: [['slice'], ['splice']],
    explanation:
      'slice(start, end) copies a subarray non-destructively; splice(start, deleteCount, ...items) adds/removes elements in place.'
  },
  {
    id: 'fx-arr-6',
    format: 'calculation',
    category: 'array-methods',
    moduleId: 'mod-2',
    difficulty: 'Medium',
    marks: 3,
    title: 'Flexbox Remaining Space Calculation',
    prompt:
      'A flex container is 600px wide with 3 items: Item A (width: 120px, flex-grow: 1), Item B (width: 180px, flex-grow: 2), Item C (width: 100px, flex-grow: 0). No gap/padding. What is Item B’s final computed width in px?',
    code: `.container { display: flex; width: 600px; }\n.a { width: 120px; flex-grow: 1; }\n.b { width: 180px; flex-grow: 2; }\n.c { width: 100px; flex-grow: 0; }`,
    expectedOutput: '313.33',
    acceptedAnswers: ['313.33', '313.3', '313.33px', '313', '940/3'],
    stepByStep: [
      'Sum of base widths: 120 + 180 + 100 = 400px',
      'Free space left: 600 - 400 = 200px',
      'Total flex-grow factor: 1 + 2 + 0 = 3',
      'Item B share: (2 / 3) * 200 = 133.33px',
      'Final width of B: 180 + 133.33 = 313.33px'
    ],
    explanation:
      'flex-grow distributes only the remaining free space proportionally to each item’s grow factor.'
  },

  // ===================== 5. DOM MANIPULATION =====================
  {
    id: 'fx-dom-1',
    format: 'arrange-code',
    category: 'dom-manipulation',
    moduleId: 'mod-3',
    difficulty: 'Easy',
    marks: 3,
    title: 'Safely Build and Insert a Badge',
    prompt:
      'Arrange the 4 required statements to create a badge element completely before inserting it into #header. One statement is an unused distractor.',
    orderedLines: [
      'const badge = document.createElement("span");',
      'badge.classList.add("pill");',
      'badge.textContent = "New";',
      'document.querySelector("#header").appendChild(badge);',
      'badge.remove();'
    ],
    requiredOrderCount: 4,
    unusedLineNote: 'badge.remove(); is unused because inserting and then immediately removing hides the element.',
    explanation:
      'Create the detached node, configure its classes and textContent off-DOM (minimizing reflows), then append it once.'
  },
  {
    id: 'fx-dom-2',
    format: 'output',
    category: 'dom-manipulation',
    moduleId: 'mod-3',
    difficulty: 'Hard',
    marks: 3,
    title: 'Live HTMLCollection vs Static NodeList',
    prompt: 'Predict the exact console output (space-separated).',
    htmlCode: `<ul id="tasks"><li>Read</li><li>Code</li></ul>`,
    code: `const staticList = document.querySelectorAll("#tasks li");\nconst liveList = document.getElementById("tasks").getElementsByTagName("li");\ndocument.getElementById("tasks").appendChild(document.createElement("li"));\nconsole.log(staticList.length, liveList.length);`,
    expectedOutput: '2 3',
    acceptedAnswers: ['2 3'],
    stepByStep: [
      'querySelectorAll returns a static NodeList snapshot (length stays 2).',
      'getElementsByTagName returns a live HTMLCollection (updates automatically to 3).'
    ],
    explanation:
      'Static NodeLists do not track later DOM insertions; live HTMLCollections reflect DOM mutations immediately.'
  },
  {
    id: 'fx-dom-3',
    format: 'short-diff',
    category: 'dom-manipulation',
    moduleId: 'mod-3',
    difficulty: 'Easy',
    marks: 2,
    title: 'textContent vs innerHTML',
    prompt: 'In one sentence, explain why textContent is safer than innerHTML when displaying user input.',
    rubricKeywords: ['html', 'xss', 'script', 'plain text', 'parse', 'escape'],
    referenceAnswer:
      'textContent inserts the value as plain text without parsing HTML tags, preventing Cross-Site Scripting (XSS) attacks that innerHTML can introduce.',
    explanation:
      'Never pass untrusted user input into innerHTML because the browser will parse embedded HTML and executable script tags.'
  },
  {
    id: 'fx-dom-4',
    format: 'matching',
    category: 'dom-manipulation',
    moduleId: 'mod-3',
    difficulty: 'Medium',
    marks: 4,
    title: 'Match DOM Traversal Properties',
    prompt: 'Match each traversal property with the exact node/element it returns.',
    pairs: [
      { prompt: 'el.parentElement', match: 'Nearest ancestor element (or null)' },
      { prompt: 'el.children', match: 'Live HTMLCollection of child elements only' },
      { prompt: 'el.childNodes', match: 'NodeList including text & comment nodes' },
      { prompt: 'el.firstElementChild', match: 'First child that is an HTML element' }
    ],
    unusedDistractor: 'Direct text value of input fields',
    explanation:
      'Element-based traversal skips whitespace text and comment nodes, whereas Node-based traversal (childNodes/firstChild) includes them.'
  },
  {
    id: 'fx-dom-5',
    format: 'flow-diagram',
    category: 'dom-manipulation',
    moduleId: 'mod-3',
    difficulty: 'Medium',
    marks: 5,
    title: 'Flow Diagram: DOM Manipulation Workflow',
    prompt:
      'Arrange the 5 stages of the browser DOM manipulation workflow in exact order (or switch to Sketch Pad to draw your own annotated diagram).',
    diagramSteps: [
      { label: 'Parse HTML', detail: 'Browser parses HTML bytes into a tree of Nodes' },
      { label: 'Build DOM Tree', detail: 'In-memory document hierarchy ready for scripting' },
      { label: 'Select Target', detail: 'JS calls querySelector / getElementById' },
      { label: 'Mutate Node', detail: 'Update textContent, classList, attributes, or children' },
      { label: 'Reflow & Repaint', detail: 'Browser recalculates layout and paints updated pixels' }
    ],
    diagramHint: 'Think: how does static HTML become updated pixels on screen after JS runs?',
    explanation:
      'JavaScript never modifies the original HTML file on disk; it mutates the in-memory DOM tree, triggering layout/reflow and repaint.'
  },
  {
    id: 'fx-dom-6',
    format: 'debug-rewrite',
    category: 'dom-manipulation',
    moduleId: 'mod-3',
    difficulty: 'Medium',
    marks: 3,
    title: 'Fix Mutating Live Collection Loop',
    prompt:
      'Removing class "alert" in a forward for-loop skips elements because getElementsByClassName returns a live collection. Rewrite the loop so ALL alerts are cleared reliably.',
    buggyCode: `const alerts = document.getElementsByClassName("alert");\nfor (let i = 0; i < alerts.length; i++) {\n  alerts[i].classList.remove("alert");\n}`,
    correctedCode: `const alerts = document.getElementsByClassName("alert");\nwhile (alerts.length > 0) {\n  alerts[0].classList.remove("alert");\n}`,
    rubricKeywords: ['while', 'length > 0', 'alerts[0]', 'classList.remove'],
    explanation:
      'A while (alerts.length > 0) loop always removes index 0 (or iterate backward / convert to Array.from) so no element is skipped as the live list shrinks.'
  },

  // ===================== 6. EVENTS & PROPAGATION =====================
  {
    id: 'fx-evt-1',
    format: 'flow-diagram',
    category: 'events-propagation',
    moduleId: 'mod-4',
    difficulty: 'Medium',
    marks: 5,
    title: 'Flow Diagram: DOM Event Propagation',
    prompt:
      'Arrange the complete 5-step event propagation lifecycle when a user clicks a nested <button> inside <div> inside <body>.',
    diagramSteps: [
      { label: 'User Clicks Button', detail: 'Browser dispatches click Event starting at window' },
      { label: 'Capturing Phase', detail: 'Event travels down: window → document → body → div' },
      { label: 'Target Phase', detail: 'Event reaches the actual clicked <button> (event.target)' },
      { label: 'Bubbling Phase', detail: 'Event bubbles up: div → body → document → window' },
      { label: 'Delegated Handler', detail: 'Parent listener checks event.target.closest() to act' }
    ],
    diagramHint: 'Remember: Capture down, hit Target, Bubble up!',
    explanation:
      'Standard DOM events flow in three phases: Capturing (top-down), Target, and Bubbling (bottom-up). Listeners fire during bubbling by default unless { capture: true } is passed.'
  },
  {
    id: 'fx-evt-2',
    format: 'output',
    category: 'events-propagation',
    moduleId: 'mod-4',
    difficulty: 'Hard',
    marks: 3,
    title: 'Capturing + Bubbling Order Output',
    prompt: 'When the inner button is clicked, what order of labels is logged (space-separated)?',
    code: `outer.addEventListener("click", () => console.log("O-cap"), true);\nouter.addEventListener("click", () => console.log("O-bub"));\ninner.addEventListener("click", () => console.log("I-tgt"));`,
    expectedOutput: 'O-cap I-tgt O-bub',
    acceptedAnswers: ['O-cap I-tgt O-bub'],
    stepByStep: [
      'Capturing phase runs first from outer to inner -> logs "O-cap".',
      'Target phase runs on inner -> logs "I-tgt".',
      'Bubbling phase returns from inner to outer -> logs "O-bub".'
    ],
    explanation:
      'Passing true as the third argument registers a capturing-phase listener, which executes before target and bubbling listeners.'
  },
  {
    id: 'fx-evt-3',
    format: 'short-diff',
    category: 'events-propagation',
    moduleId: 'mod-4',
    difficulty: 'Easy',
    marks: 2,
    title: 'preventDefault() vs stopPropagation()',
    prompt:
      'In one sentence, distinguish event.preventDefault() from event.stopPropagation().',
    rubricKeywords: ['default', 'browser', 'bubble', 'parent', 'propagation'],
    referenceAnswer:
      'preventDefault() cancels the browser’s built-in action (like form submission or link navigation), whereas stopPropagation() stops the event from continuing through capturing or bubbling to other ancestor/descendant listeners.',
    explanation:
      'Notice that preventDefault() does NOT stop bubbling, and stopPropagation() does NOT cancel default browser behavior.'
  },
  {
    id: 'fx-evt-4',
    format: 'scenario',
    category: 'events-propagation',
    moduleId: 'mod-4',
    difficulty: 'Medium',
    marks: 3,
    title: 'Event Delegation for Dynamic Lists',
    prompt:
      'A todo app dynamically appends hundreds of <li> items each containing a <button class="delete">. Why should you attach ONE click listener to the parent <ul> instead of each button?',
    options: [
      'Buttons cannot have click listeners attached via JavaScript',
      'Event delegation uses lower memory and automatically handles future dynamically added buttons',
      '<ul> automatically deletes clicked children without code',
      'Browsers block more than 20 listeners per page'
    ],
    correctIndex: 1,
    explanation:
      'Because click events bubble to <ul>, checking e.target.closest(".delete") handles all existing and future buttons with a single listener.',
    whyWrong:
      'Buttons support listeners and browsers allow many listeners, but per-button attachment wastes memory and misses newly created nodes.'
  },
  {
    id: 'fx-evt-5',
    format: 'complete-code',
    category: 'events-propagation',
    moduleId: 'mod-4',
    difficulty: 'Medium',
    marks: 3,
    title: 'Complete Delegated Delete Handler',
    prompt: 'Fill in the two blanks so clicking a .del button inside #list removes its enclosing <li>.',
    code: `document.getElementById("list").addEventListener("click", (e) => {\n  const btn = e.target.___(".del");\n  if (!btn) return;\n  btn.___("li").remove();\n});`,
    blankLabels: ['Blank 1 (match button)', 'Blank 2 (find enclosing li)'],
    acceptedBlanks: [['closest'], ['closest']],
    explanation:
      'e.target.closest(".del") works even if the user clicks an icon nested inside the button, and btn.closest("li").remove() deletes the enclosing item.'
  },
  {
    id: 'fx-evt-6',
    format: 'compare',
    category: 'events-propagation',
    moduleId: 'mod-4',
    difficulty: 'Easy',
    marks: 3,
    title: 'Compare event.target vs event.currentTarget',
    prompt: 'Complete the comparison table for event.target vs event.currentTarget.',
    compareHeaders: ['Property', 'event.target', 'event.currentTarget'],
    compareRows: [
      { criterion: 'Points to', colA: 'Originating element clicked', colB: 'Element owning listener', blankCol: 'B' },
      { criterion: 'Changes during bubbling?', colA: 'No', colB: 'Yes', blankCol: 'A' },
      { criterion: 'Best for delegation check', colA: 'e.target.closest()', colB: 'Parent container ref', blankCol: 'A' }
    ],
    compareWordBank: ['Element owning listener', 'No', 'e.target.closest()', 'Yes', 'Originating element clicked'],
    explanation:
      'target stays locked to the exact clicked element; currentTarget changes to whichever element the currently executing listener is attached to.'
  }
];
