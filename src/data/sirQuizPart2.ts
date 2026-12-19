import { SirQuestion } from '../types/course';

export const sirQuizPart2: SirQuestion[] = [
  // MODULE 4: JAVASCRIPT EVENTS & STORAGE (9 questions)
  {
    id: 'sq-28', moduleId: 'mod-4', topicId: 'm4-remove-event-listener', type: 'debug', difficulty: 'Medium', marks: 3,
    concept: 'Removing event listeners by reference',
    prompt: 'Why does click logging KEEP firing even after removeEventListener is called?',
    code: 'btn.addEventListener("click", () => console.log("Hi"));\nbtn.removeEventListener("click", () => console.log("Hi"));',
    options: ['removeEventListener is deprecated', 'Two separate arrow function references do not match', 'Must use "onclick"', 'Arrow functions cannot be clicked'],
    correctIndex: 1,
    correctAnswerLabel: 'Two separate arrow function references do not match',
    whyCorrect: 'Each inline arrow literal creates a distinct function object in memory, so removeEventListener cannot find the original.',
    whyOthersWrong: 'removeEventListener is standard, event names omit "on", and arrow functions work fine for listening.',
    detailedExplanation: 'Always store the listener in a named function or variable: const handler = () => ...; then add and remove handler.',
    similarQuestion: { prompt: 'Which option auto-removes a listener after 1 execution?', answer: '{ once: true }' }
  },
  {
    id: 'sq-29', moduleId: 'mod-4', topicId: 'm4-stop-propagation', type: 'output', difficulty: 'Hard', marks: 4,
    concept: 'Capture, target, bubble & stopPropagation()',
    prompt: 'Predict the exact two lines logged (separated by a single space):',
    code: 'outer.addEventListener("click", () => console.log("OUT-B"));\nouter.addEventListener("click", () => console.log("OUT-C"), { capture: true });\ninner.addEventListener("click", (e) => {\n  console.log("IN");\n  e.stopPropagation();\n});\ninner.click();',
    expectedOutput: 'OUT-C IN',
    correctAnswerLabel: 'OUT-C IN',
    whyCorrect: 'Capture runs downward first (OUT-C), then target runs (IN) and calls stopPropagation(), preventing bubbling (OUT-B).',
    whyOthersWrong: 'Bubbling listeners only run if propagation is not stopped earlier in capture or target phase.',
    detailedExplanation: 'Remember the 3-phase flow: Capture ↓ -> Target -> Bubble ↑.',
    similarQuestion: { prompt: 'What if stopPropagation() were called inside the capture listener?', answer: 'Only OUT-C would log; IN and OUT-B would not run.' }
  },
  {
    id: 'sq-30', moduleId: 'mod-4', topicId: 'm4-prevent-default', type: 'true-false', difficulty: 'Easy', marks: 1,
    concept: 'preventDefault() vs stopPropagation()',
    prompt: 'True or False: Calling e.preventDefault() inside a button click handler stops the click event from bubbling up to parent elements.',
    options: ['True', 'False'],
    correctIndex: 1,
    correctAnswerLabel: 'False',
    whyCorrect: 'preventDefault() cancels only the browser’s native action (like form reload or link navigation), NOT propagation.',
    whyOthersWrong: 'Only stopPropagation() stops event bubbling or capturing.',
    detailedExplanation: 'Use preventDefault() for forms/links; use stopPropagation() when nested click areas conflict.',
    similarQuestion: { prompt: 'How do you stop both default behavior AND bubbling?', answer: 'Call both e.preventDefault() and e.stopPropagation().' }
  },
  {
    id: 'sq-31', moduleId: 'mod-4', topicId: 'm4-event-target', type: 'scenario', difficulty: 'Medium', marks: 3,
    concept: 'Event delegation for dynamic lists',
    prompt: 'A todo list lets users add hundreds of new <li> items with Delete buttons after page load. What is the cleanest, lowest-memory way to handle Delete clicks?',
    options: ['Add a new click listener inside a loop every time an item is added', 'Attach one click listener on the parent <ul> and check e.target.closest(".delete-btn")', 'Use inline onclick attributes', 'Listen on setInterval'],
    correctIndex: 1,
    correctAnswerLabel: 'Attach one click listener on the parent <ul> and check e.target.closest(".delete-btn")',
    whyCorrect: 'Event delegation uses bubbling so a single ancestor listener handles both existing and future child buttons automatically.',
    whyOthersWrong: 'Re-binding listeners wastes memory and risks duplicates; inline onclick mixes HTML and JS; polling is wrong.',
    detailedExplanation: 'Event delegation also avoids subtle bugs when clicking icons nested inside a button.',
    similarQuestion: { prompt: 'Inside that parent listener, what is e.currentTarget?', answer: 'The <ul> element holding the listener.' }
  },
  {
    id: 'sq-32', moduleId: 'mod-4', topicId: 'm4-localstorage', type: 'multi-select', difficulty: 'Medium', marks: 3,
    concept: 'localStorage vs cookies properties',
    prompt: 'Select ALL true statements about browser localStorage:',
    options: ['Stores values as strings only', 'Automatically sent with every HTTP request', 'Persists across browser restarts', 'Has roughly 5 MB capacity per origin', 'Supports HttpOnly security flag'],
    correctIndices: [0, 2, 3],
    correctAnswerLabel: 'Strings only, persists across restarts, and ~5 MB per origin',
    whyCorrect: 'localStorage stays client-side, stores string key-value pairs (~5 MB), and persists until cleared.',
    whyOthersWrong: 'Sending on HTTP requests and HttpOnly are features of Cookies, not localStorage.',
    detailedExplanation: 'Always wrap objects with JSON.stringify() when saving and JSON.parse() inside try...catch when loading.',
    similarQuestion: { prompt: 'What gets saved if you run localStorage.setItem("u", { name: "Ali" })?', answer: 'The literal string "[object Object]".' }
  },
  {
    id: 'sq-33', moduleId: 'mod-4', topicId: 'm4-event-properties', type: 'matching', difficulty: 'Medium', marks: 4,
    concept: 'Event object properties & methods',
    prompt: 'Match each Event property or method with its purpose:',
    pairs: [
      { expression: 'event.target', description: 'Deepest element where the event originally fired' },
      { expression: 'event.currentTarget', description: 'Element whose event listener is currently running' },
      { expression: 'event.key', description: 'Logical character value pressed (e.g., "Enter", "a")' },
      { expression: 'event.preventDefault()', description: 'Cancels built-in browser behavior such as reload' }
    ],
    correctAnswerLabel: 'target -> origin; currentTarget -> owner; key -> character; preventDefault -> cancel native action',
    whyCorrect: 'These four members power almost every real-world DOM interaction.',
    whyOthersWrong: 'Using target when you mean currentTarget causes unexpected child-element bugs.',
    detailedExplanation: 'Use e.code when you care about the physical keyboard position (e.g., WASD games).',
    similarQuestion: { prompt: 'Which event fires on every keystroke inside an <input>?', answer: 'input' }
  },
  {
    id: 'sq-34', moduleId: 'mod-4', topicId: 'm4-dom-content-loaded', type: 'mcq', difficulty: 'Easy', marks: 2,
    concept: 'DOMContentLoaded vs window load',
    prompt: 'A page contains several 4 MB hero images. Which event fires FIRST so your menu JS can initialize quickly?',
    options: ['window load', 'document DOMContentLoaded', 'window resize', 'document beforeunload'],
    correctIndex: 1,
    correctAnswerLabel: 'document DOMContentLoaded',
    whyCorrect: 'DOMContentLoaded triggers right after HTML parsing builds the DOM tree, without waiting for images.',
    whyOthersWrong: 'window load waits for every image and stylesheet to finish downloading.',
    detailedExplanation: 'Scripts loaded with <script src="app.js" defer> also run once HTML parsing completes.',
    similarQuestion: { prompt: 'On which object should DOMContentLoaded be attached?', answer: 'document' }
  },
  {
    id: 'sq-35', moduleId: 'mod-4', topicId: 'm4-cookies', type: 'scenario', difficulty: 'Hard', marks: 3,
    concept: 'Cookie security attributes',
    prompt: 'A backend sets a login session cookie that should NEVER be readable by client-side JavaScript via document.cookie. Which flag must be enabled?',
    options: ['Path=/', 'HttpOnly', 'Max-Age=3600', 'Domain=example.com'],
    correctIndex: 1,
    correctAnswerLabel: 'HttpOnly',
    whyCorrect: 'HttpOnly hides the cookie from JavaScript APIs while still allowing the browser to attach it to HTTP requests.',
    whyOthersWrong: 'Path, Max-Age, and Domain control scope/lifetime, not JavaScript visibility.',
    detailedExplanation: 'Combine HttpOnly with Secure (HTTPS-only) and SameSite=Lax/Strict for strong session protection.',
    similarQuestion: { prompt: 'How do you delete a cookie immediately from JS?', answer: 'Overwrite it with max-age=0 and the matching path.' }
  },
  {
    id: 'sq-36', moduleId: 'mod-4', topicId: 'm4-localstorage', type: 'drag-order', difficulty: 'Medium', marks: 3,
    concept: 'Safe localStorage JSON read/write',
    prompt: 'Arrange the steps to save an object into localStorage and read a property back safely:',
    orderedLines: [
      'const prefs = { theme: "dark" };',
      'localStorage.setItem("prefs", JSON.stringify(prefs));',
      'const raw = localStorage.getItem("prefs");',
      'const loaded = raw ? JSON.parse(raw) : {};',
      'console.log(loaded.theme);'
    ],
    correctAnswerLabel: 'define object -> stringify & setItem -> getItem -> conditional JSON.parse -> read property',
    whyCorrect: 'Objects must be serialized before saving and checked for null before parsing.',
    whyOthersWrong: 'Skipping JSON.stringify writes "[object Object]", which later crashes JSON.parse().',
    detailedExplanation: 'Wrap JSON.parse in try...catch in production code to handle corrupted entries.',
    similarQuestion: { prompt: 'What does localStorage.getItem("missingKey") return?', answer: 'null' }
  },

  // MODULE 5: WEB WORKING (9 questions)
  {
    id: 'sq-37', moduleId: 'mod-5', topicId: 'm5-req-res-cycle', type: 'matching', difficulty: 'Easy', marks: 4,
    concept: 'HTTP status code meanings',
    prompt: 'Match each HTTP status code with its exact meaning:',
    pairs: [
      { expression: '201 Created', description: 'New resource successfully created on the server' },
      { expression: '401 Unauthorized', description: 'Client must authenticate before accessing' },
      { expression: '403 Forbidden', description: 'Authenticated, but lacks permission' },
      { expression: '500 Internal Server Error', description: 'Unexpected crash or failure on the server' }
    ],
    correctAnswerLabel: '201 -> created; 401 -> unauthenticated; 403 -> no permission; 500 -> server failure',
    whyCorrect: '2xx = success, 4xx = client issue, 5xx = server issue.',
    whyOthersWrong: 'Confusing 401 and 403 is a classic Web Engineering exam question.',
    detailedExplanation: 'Use status codes accurately so clients can redirect to login (401) vs show access denied (403).',
    similarQuestion: { prompt: 'What status code indicates an endpoint does not exist?', answer: '404 Not Found' }
  },
  {
    id: 'sq-38', moduleId: 'mod-5', topicId: 'm5-fetch', type: 'debug', difficulty: 'Hard', marks: 4,
    concept: 'fetch() does not reject on HTTP 404/500',
    prompt: 'When the server replies 404 Not Found, why does the catch block NEVER execute here?',
    code: 'fetch("/api/missing")\n  .then(res => res.json())\n  .then(data => console.log(data))\n  .catch(err => console.error("Failed:", err));',
    options: ['fetch cannot catch errors', 'fetch only rejects on network failures — must check res.ok', 'catch must come before then', '404 is treated as 200'],
    correctIndex: 1,
    correctAnswerLabel: 'fetch only rejects on network failures — must check res.ok',
    whyCorrect: 'HTTP 404/500 responses still resolve the fetch() Promise with res.ok === false.',
    whyOthersWrong: 'fetch handles errors in .catch() once thrown, and .catch() belongs at the end of the chain.',
    detailedExplanation: 'Always check: if (!res.ok) throw new Error(`HTTP ${res.status}`); before calling res.json().',
    similarQuestion: { prompt: 'Which range of status codes makes res.ok true?', answer: '200 through 299' }
  },
  {
    id: 'sq-39', moduleId: 'mod-5', topicId: 'm5-json', type: 'multi-select', difficulty: 'Medium', marks: 3,
    concept: 'Strict JSON syntax rules',
    prompt: 'Select ALL strings that are INVALID JSON and will cause JSON.parse() to throw a SyntaxError:',
    options: ["{ 'id': 1 }", '{ "id": 1, }', '{ "id": 1, "name": "Hira" }', '{ id: 1 }', '[1, 2, 3]'],
    correctIndices: [0, 1, 3],
    correctAnswerLabel: "Single quotes, trailing comma, and unquoted key",
    whyCorrect: 'JSON forbids single quotes, trailing commas, and unquoted object keys.',
    whyOthersWrong: '{ "id": 1, "name": "Hira" } and [1, 2, 3] are both completely valid JSON.',
    detailedExplanation: 'JSON also forbids comments, functions, and undefined values.',
    similarQuestion: { prompt: 'What happens to a property with value undefined in JSON.stringify()?', answer: 'It is silently omitted from the JSON string.' }
  },
  {
    id: 'sq-40', moduleId: 'mod-5', topicId: 'm5-json', type: 'output', difficulty: 'Medium', marks: 3,
    concept: 'JSON.stringify omitting undefined & functions',
    prompt: 'What exact JSON string does this log?',
    code: 'const obj = { a: 1, b: undefined, c: () => 2 };\nconsole.log(JSON.stringify(obj));',
    expectedOutput: '{"a":1}',
    correctAnswerLabel: '{"a":1}',
    whyCorrect: 'JSON.stringify strips object properties whose values are undefined or functions.',
    whyOthersWrong: 'Inside arrays, undefined becomes null — inside objects, the key is dropped entirely.',
    detailedExplanation: 'Remember that JSON is a pure data exchange format, not executable JS code.',
    similarQuestion: { prompt: 'What does JSON.stringify([1, undefined, 3]) return?', answer: '[1,null,3]' }
  },
  {
    id: 'sq-41', moduleId: 'mod-5', topicId: 'm5-rest', type: 'mcq', difficulty: 'Easy', marks: 2,
    concept: 'RESTful endpoint design',
    prompt: 'Which REST request properly updates ONLY a student’s email address for student ID 15?',
    options: ['GET /updateEmail/15', 'PATCH /api/students/15', 'POST /api/students/15/delete', 'DELETE /api/students/15'],
    correctIndex: 1,
    correctAnswerLabel: 'PATCH /api/students/15',
    whyCorrect: 'REST uses plural resource nouns (/students/15) and PATCH for partial updates.',
    whyOthersWrong: 'GET should never mutate data, verbs do not belong in REST paths, and DELETE removes resources.',
    detailedExplanation: 'PUT replaces an entire resource, whereas PATCH updates only supplied fields.',
    similarQuestion: { prompt: 'Which HTTP method replaces an entire resource?', answer: 'PUT' }
  },
  {
    id: 'sq-42', moduleId: 'mod-5', topicId: 'm5-xhr', type: 'true-false', difficulty: 'Medium', marks: 1,
    concept: 'XMLHttpRequest readyState lifecycle',
    prompt: 'True or False: In XMLHttpRequest, readyState === 4 guarantees that the HTTP response status is 200 OK.',
    options: ['True', 'False'],
    correctIndex: 1,
    correctAnswerLabel: 'False',
    whyCorrect: 'readyState === 4 means the request finished downloading — it could still be a 404 or 500 error!',
    whyOthersWrong: 'You must check both xhr.readyState === 4 AND xhr.status >= 200 && xhr.status < 300.',
    detailedExplanation: 'readyState tracks transfer lifecycle (0 UNSENT -> 4 DONE); status tracks the server’s HTTP outcome.',
    similarQuestion: { prompt: 'What is XHR readyState right after new XMLHttpRequest()?', answer: '0 (UNSENT)' }
  },
  {
    id: 'sq-43', moduleId: 'mod-5', topicId: 'm5-fetch', type: 'drag-order', difficulty: 'Medium', marks: 3,
    concept: 'Complete async/await Fetch pattern',
    prompt: 'Arrange these lines inside an async function to fetch and parse JSON safely:',
    orderedLines: [
      'try {',
      '  const res = await fetch("/api/courses");',
      '  if (!res.ok) throw new Error(res.status);',
      '  const data = await res.json();',
      '  console.log(data);',
      '} catch (err) { console.error(err); }'
    ],
    correctAnswerLabel: 'try -> fetch -> check res.ok -> await res.json() -> use data -> catch',
    whyCorrect: 'Checking res.ok before parsing JSON avoids crashing when an error response returns HTML instead of JSON.',
    whyOthersWrong: 'Forgetting await before res.json() logs a pending Promise instead of actual data.',
    detailedExplanation: 'This pattern cleanly handles both network errors and HTTP error statuses in one catch block.',
    similarQuestion: { prompt: 'Which header must you send on a JSON POST request?', answer: 'Content-Type: application/json' }
  },
  {
    id: 'sq-44', moduleId: 'mod-5', topicId: 'm5-rest', type: 'scenario', difficulty: 'Medium', marks: 3,
    concept: 'REST statelessness',
    prompt: 'Your server scales from 1 instance to 4 servers behind a load balancer. Why does REST’s statelessness make this easy?',
    options: ['Browsers store the database', 'Every request contains all auth/context, so any server can handle it', 'REST disables HTTPS', 'REST caches POST forever'],
    correctIndex: 1,
    correctAnswerLabel: 'Every request contains all auth/context, so any server can handle it',
    whyCorrect: 'Because no client session memory is stuck on Server #1, any of the 4 servers can process the next request independently.',
    whyOthersWrong: 'Browsers do not host the DB, REST works over HTTPS, and POST is not cached by default.',
    detailedExplanation: 'Statelessness also improves fault tolerance when a server restarts.',
    similarQuestion: { prompt: 'Which HTTP methods are idempotent: GET, POST, PUT, DELETE?', answer: 'GET, PUT, and DELETE (POST is not).' }
  },
  {
    id: 'sq-45', moduleId: 'mod-5', topicId: 'm5-xhr', type: 'mcq', difficulty: 'Easy', marks: 2,
    concept: 'XHR vs Fetch capabilities',
    prompt: 'Which feature is still a notable reason legacy or file-upload apps occasionally keep XMLHttpRequest?',
    options: ['Cleaner Promise syntax', 'Built-in upload progress events', 'Smaller JSON format', 'Automatic HTML escaping'],
    correctIndex: 1,
    correctAnswerLabel: 'Built-in upload progress events',
    whyCorrect: 'xhr.upload.onprogress provides native byte-by-byte upload progress reporting.',
    whyOthersWrong: 'Fetch has cleaner Promise/async syntax; JSON and escaping are unrelated to XHR.',
    detailedExplanation: 'For almost all standard GET/POST API requests, fetch() is the preferred modern standard.',
    similarQuestion: { prompt: 'What method actually transmits an XHR request over the network?', answer: 'xhr.send()' }
  },

  // MODULE 6: ES6 FEATURES (9 questions)
  {
    id: 'sq-46', moduleId: 'mod-6', topicId: 'm6-template-literals', type: 'debug', difficulty: 'Easy', marks: 2,
    concept: 'Backticks vs single quotes',
    prompt: 'Why does this code literally print Hello ${name} instead of Hello Nazeer?',
    code: "const name = 'Nazeer';\nconsole.log('Hello ${name}');",
    options: ['name must use var', 'Single quotes disable interpolation — use backticks', 'Missing + operator', 'Template syntax uses #{}'],
    correctIndex: 1,
    correctAnswerLabel: 'Single quotes disable interpolation — use backticks',
    whyCorrect: 'JavaScript only interpolates ${...} inside backtick-delimited (`) template literals.',
    whyOthersWrong: 'const works fine, + is not needed inside backticks, and JS uses ${}, not #{}.',
    detailedExplanation: 'Change to console.log(`Hello ${name}`); for interpolation and native multiline strings.',
    similarQuestion: { prompt: 'Can ${...} hold a ternary expression?', answer: 'Yes — any valid JS expression works.' }
  },
  {
    id: 'sq-47', moduleId: 'mod-6', topicId: 'm6-object-destructuring', type: 'output', difficulty: 'Medium', marks: 3,
    concept: 'Renaming & default triggers in destructuring',
    prompt: 'What exact string is logged separated by a space?',
    code: 'const { a: x = 10, b = 20 } = { a: undefined, b: null };\nconsole.log(x, b);',
    expectedOutput: '10 null',
    correctAnswerLabel: '10 null',
    whyCorrect: 'a is undefined so default 10 applies to renamed variable x. b is null so default 20 does NOT trigger.',
    whyOthersWrong: 'Destructuring defaults only activate on undefined, never on null, 0, "", or false.',
    detailedExplanation: 'Remember: in { a: x }, a is the source property key and x is the new variable name.',
    similarQuestion: { prompt: 'Does variable a exist after const { a: x } = { a: 5 };?', answer: 'No — accessing a throws ReferenceError.' }
  },
  {
    id: 'sq-48', moduleId: 'mod-6', topicId: 'm6-spread-operator', type: 'output', difficulty: 'Hard', marks: 4,
    concept: 'Shallow copy behavior of spread operator',
    prompt: 'Predict the number printed:',
    code: 'const s1 = { name: "Ali", marks: [80] };\nconst s2 = { ...s1 };\ns2.marks.push(95);\nconsole.log(s1.marks.length);',
    expectedOutput: '2',
    correctAnswerLabel: '2',
    whyCorrect: 'Object spread makes a SHALLOW copy, so s1.marks and s2.marks still reference the exact same array in memory.',
    whyOthersWrong: '1 would only happen with a deep copy such as structuredClone(s1).',
    detailedExplanation: 'Top-level primitive fields are independent, while nested objects/arrays share references.',
    similarQuestion: { prompt: 'Which built-in modern JS function performs a deep clone?', answer: 'structuredClone(obj)' }
  },
  {
    id: 'sq-49', moduleId: 'mod-6', topicId: 'm6-classes', type: 'debug', difficulty: 'Medium', marks: 3,
    concept: 'Calling super() in subclass constructors',
    prompt: 'Creating new Student("Hira", 5) throws a ReferenceError. What is missing?',
    code: 'class Person { constructor(name) { this.name = name; } }\nclass Student extends Person {\n  constructor(name, sem) {\n    this.sem = sem;\n  }\n}',
    options: ['Must export Person', 'Must call super(name) before accessing this', 'Use function instead of class', 'Remove extends'],
    correctIndex: 1,
    correctAnswerLabel: 'Must call super(name) before accessing this',
    whyCorrect: 'In derived classes, `this` is uninitialized until super() executes.',
    whyOthersWrong: 'Exporting is unnecessary inside one file and ES6 classes fully support inheritance.',
    detailedExplanation: 'Call super(name); as the very first line inside Student’s constructor.',
    similarQuestion: { prompt: 'Are ES6 class declarations hoisted like functions?', answer: 'No — they live in the Temporal Dead Zone until declared.' }
  },
  {
    id: 'sq-50', moduleId: 'mod-6', topicId: 'm6-modules', type: 'multi-select', difficulty: 'Easy', marks: 3,
    concept: 'ES6 named vs default exports',
    prompt: 'Select ALL valid statements about ES6 Modules:',
    options: ['A file can have multiple named exports', 'A file can have multiple default exports', 'Named imports use curly braces { }', 'Default imports omit curly braces', 'Modules run in strict mode automatically'],
    correctIndices: [0, 2, 3, 4],
    correctAnswerLabel: 'Multiple named exports, { } for named, no { } for default, strict mode by default',
    whyCorrect: 'Every module can export many named bindings and at most ONE default binding.',
    whyOthersWrong: 'Having two export default statements in the same file throws a SyntaxError.',
    detailedExplanation: 'In HTML, enable module syntax with <script type="module" src="main.js"></script>.',
    similarQuestion: { prompt: 'How do you rename a named import `add` to `sum`?', answer: 'import { add as sum } from "./math.js";' }
  },
  {
    id: 'sq-51', moduleId: 'mod-6', topicId: 'm6-rest-parameters', type: 'matching', difficulty: 'Medium', marks: 4,
    concept: 'Rest vs Spread vs Enhanced Literals vs Destructuring',
    prompt: 'Match each ES6 syntax feature with its exact example:',
    pairs: [
      { expression: 'Rest parameter', description: 'function sum(...nums) { return nums.length; }' },
      { expression: 'Spread operator', description: 'const merged = [...a, ...b];' },
      { expression: 'Computed key', description: 'const obj = { [field]: 95 };' },
      { expression: 'Array destructuring swap', description: '[x, y] = [y, x];' }
    ],
    correctAnswerLabel: 'Rest -> gather args; Spread -> expand items; Computed -> [field]; Swap -> [x,y]=[y,x]',
    whyCorrect: 'Both Rest and Spread use `...`, distinguished purely by position (gathering vs expanding).',
    whyOthersWrong: 'A rest parameter must always be the final parameter in a function signature.',
    detailedExplanation: 'Unlike legacy arguments, rest parameters produce a genuine Array.',
    similarQuestion: { prompt: 'Does function fn(...a, b) {} work?', answer: 'No — SyntaxError: Rest parameter must be last.' }
  },
  {
    id: 'sq-52', moduleId: 'mod-6', topicId: 'm6-promises-callbacks', type: 'output', difficulty: 'Hard', marks: 4,
    concept: 'Microtask queue vs synchronous code',
    prompt: 'Trace execution order and enter the three letters separated by spaces:',
    code: 'console.log("A");\nPromise.resolve().then(() => console.log("B"));\nconsole.log("C");',
    expectedOutput: 'A C B',
    correctAnswerLabel: 'A C B',
    whyCorrect: 'Synchronous logs A and C run immediately on the call stack; the resolved Promise callback runs afterward in the microtask queue.',
    whyOthersWrong: 'Even an already-resolved Promise ALWAYS executes .then() asynchronously.',
    detailedExplanation: 'Understanding the event loop order explains subtle async exam snippets.',
    similarQuestion: { prompt: 'Between Promise.then and setTimeout(fn, 0), which runs first?', answer: 'Promise.then (microtask queue has higher priority than macrotask timers).' }
  },
  {
    id: 'sq-53', moduleId: 'mod-6', topicId: 'm6-promises-callbacks', type: 'true-false', difficulty: 'Easy', marks: 1,
    concept: 'Promise immutability once settled',
    prompt: 'True or False: Once a Promise transitions from Pending to Fulfilled, it can later change to Rejected.',
    options: ['True', 'False'],
    correctIndex: 1,
    correctAnswerLabel: 'False',
    whyCorrect: 'A settled Promise (Fulfilled or Rejected) is permanently immutable — its state and value never change again.',
    whyOthersWrong: 'Re-running an async task requires creating a brand-new Promise.',
    detailedExplanation: 'This single-transition guarantee makes async chains predictable and safe.',
    similarQuestion: { prompt: 'What happens to Promise.all([p1, p2]) if p2 rejects?', answer: 'Promise.all immediately rejects with p2’s error reason.' }
  },
  {
    id: 'sq-54', moduleId: 'mod-6', topicId: 'm6-default-parameters', type: 'scenario', difficulty: 'Medium', marks: 3,
    concept: 'Default parameters vs logical OR fallback',
    prompt: 'You write calculatePrice(amount, discount = 10). A VIP promo explicitly passes discount = 0. What happens with ES6 default parameters vs `discount = discount || 10`?',
    options: ['Both use 10', 'Both keep 0', 'ES6 default keeps 0; || wrongly replaces 0 with 10', 'ES6 default throws error'],
    correctIndex: 2,
    correctAnswerLabel: 'ES6 default keeps 0; || wrongly replaces 0 with 10',
    whyCorrect: 'ES6 default parameters trigger strictly on undefined, safely preserving valid falsy values like 0 or "".',
    whyOthersWrong: 'The old || trick treats 0 as falsy and silently overwrites it with 10.',
    detailedExplanation: 'Default parameters remove subtle pricing and config bugs.',
    similarQuestion: { prompt: 'What does ((n = 5) => n)(undefined) return?', answer: '5' }
  }
];
