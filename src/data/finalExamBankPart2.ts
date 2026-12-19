import { FinalExamQuestion } from '../types/course';

/**
 * Final Exam Preparation Bank — Part 2
 * Covers Categories 7–12:
 *  - storage-cookies
 *  - http-rest
 *  - json
 *  - xhr-fetch
 *  - promises-async
 *  - es6-features
 */
export const finalExamBankPart2: FinalExamQuestion[] = [
  // ===================== 7. LOCALSTORAGE & COOKIES =====================
  {
    id: 'fx-sto-1',
    format: 'flow-diagram',
    category: 'storage-cookies',
    moduleId: 'mod-4',
    difficulty: 'Easy',
    marks: 5,
    title: 'Flow Diagram: LocalStorage Save & Restore Cycle',
    prompt:
      'Arrange the 5 steps required to safely persist and restore a JavaScript object (such as user preferences) in localStorage across browser reloads.',
    diagramSteps: [
      { label: 'JS Object in Memory', detail: 'Example: { theme: "dark", fontSize: 16 }' },
      { label: 'JSON.stringify()', detail: 'Serialize object into a plain JSON string' },
      { label: 'localStorage.setItem()', detail: 'Store string under key e.g. "prefs"' },
      { label: 'localStorage.getItem()', detail: 'Read string back after page reload' },
      { label: 'JSON.parse()', detail: 'Convert JSON string back into usable JS object' }
    ],
    diagramHint: 'localStorage only accepts strings—remember both serialization boundaries!',
    explanation:
      'localStorage stores key-value string pairs only. Saving requires JSON.stringify(), and reading requires JSON.parse() with a fallback check for null.'
  },
  {
    id: 'fx-sto-2',
    format: 'output',
    category: 'storage-cookies',
    moduleId: 'mod-4',
    difficulty: 'Medium',
    marks: 3,
    title: 'Storing an Object Without JSON.stringify()',
    prompt: 'What exact string does console.log print?',
    code: `localStorage.setItem("user", { name: "Ali" });\nconsole.log(localStorage.getItem("user"));`,
    expectedOutput: '[object Object]',
    acceptedAnswers: ['[object Object]', '[object object]'],
    stepByStep: [
      'setItem() coerces non-string values using String(value).',
      'String({ name: "Ali" }) produces "[object Object]".',
      'getItem("user") returns that exact literal string.'
    ],
    explanation:
      'Always serialize objects and arrays with JSON.stringify() before calling localStorage.setItem().'
  },
  {
    id: 'fx-sto-3',
    format: 'compare',
    category: 'storage-cookies',
    moduleId: 'mod-4',
    difficulty: 'Medium',
    marks: 4,
    title: 'Compare localStorage vs Cookies',
    prompt: 'Fill in the missing comparison cells comparing localStorage and HTTP Cookies.',
    compareHeaders: ['Feature', 'localStorage', 'HTTP Cookie'],
    compareRows: [
      { criterion: 'Typical max capacity', colA: '~5 MB per origin', colB: '~4 KB per cookie', blankCol: 'B' },
      { criterion: 'Sent automatically with HTTP requests?', colA: 'No', colB: 'Yes', blankCol: 'A' },
      { criterion: 'Expires automatically?', colA: 'Never (until cleared)', colB: 'Yes (Expires/Max-Age)', blankCol: 'A' }
    ],
    compareWordBank: ['~4 KB per cookie', 'No', 'Never (until cleared)', 'Yes', '~5 MB per origin'],
    explanation:
      'Cookies are small (~4 KB) and travel automatically on every matching HTTP request, making them suited for sessions/auth; localStorage holds ~5 MB purely client-side.'
  },
  {
    id: 'fx-sto-4',
    format: 'multi-select',
    category: 'storage-cookies',
    moduleId: 'mod-4',
    difficulty: 'Medium',
    marks: 2,
    title: 'Securing Authentication Cookies',
    prompt: 'Select ALL TWO cookie attributes that specifically protect session cookies from client-side script theft and unencrypted HTTP interception.',
    options: ['HttpOnly', 'Domain=*', 'Secure', 'Max-Age=999999'],
    correctIndices: [0, 2],
    explanation:
      'HttpOnly blocks JavaScript (document.cookie) from reading the cookie (mitigating XSS), and Secure restricts transmission to HTTPS only.',
    whyWrong: 'Max-Age only controls lifetime; broad Domain exposes the cookie to more subdomains.'
  },
  {
    id: 'fx-sto-5',
    format: 'debug-rewrite',
    category: 'storage-cookies',
    moduleId: 'mod-4',
    difficulty: 'Medium',
    marks: 3,
    title: 'Fix Null-Unsafe localStorage Read',
    prompt:
      'On a user’s first visit, localStorage.getItem("cart") returns null and cart.push() throws a TypeError. Rewrite it safely.',
    buggyCode: `const cart = JSON.parse(localStorage.getItem("cart"));\ncart.push("Book");`,
    correctedCode: `const cart = JSON.parse(localStorage.getItem("cart")) || [];\ncart.push("Book");`,
    rubricKeywords: ['|| []', '?? []', 'getItem', 'JSON.parse'],
    explanation:
      'JSON.parse(null) returns null, not an array. Providing a fallback `|| []` (or `?? []`) prevents crashing on first visit.'
  },
  {
    id: 'fx-sto-6',
    format: 'calculation',
    category: 'storage-cookies',
    moduleId: 'mod-4',
    difficulty: 'Easy',
    marks: 2,
    title: 'Cookie Max-Age Seconds Calculation',
    prompt:
      'Calculate the exact integer value (in seconds) you must pass to a cookie’s Max-Age attribute so it expires in 2 hours.',
    expectedOutput: '7200',
    acceptedAnswers: ['7200', '7200s'],
    stepByStep: [
      '1 hour = 60 minutes = 3600 seconds.',
      '2 hours = 2 * 3600 = 7200 seconds.'
    ],
    explanation: 'Cookie Max-Age is measured strictly in seconds (unlike JS setTimeout which uses milliseconds).'
  },

  // ===================== 8. HTTP REQUEST/RESPONSE & REST =====================
  {
    id: 'fx-http-1',
    format: 'flow-diagram',
    category: 'http-rest',
    moduleId: 'mod-5',
    difficulty: 'Easy',
    marks: 5,
    title: 'Flow Diagram: HTTP Request–Response Cycle',
    prompt:
      'Arrange the 5 stages of the HTTP Request–Response cycle when a browser loads an API resource from a REST server.',
    diagramSteps: [
      { label: 'Client Builds Request', detail: 'Method (GET/POST), URL, headers, optional body' },
      { label: 'DNS & TCP/TLS', detail: 'Resolve domain name and establish secure connection' },
      { label: 'Server Processes Route', detail: 'Authenticate, validate, and query database' },
      { label: 'HTTP Response Sent', detail: 'Status code (200/404), response headers, JSON body' },
      { label: 'Client Parses & Renders', detail: 'JS parses JSON response and updates DOM UI' }
    ],
    diagramHint: 'Follow a single request from browser click to server and back to screen.',
    explanation:
      'HTTP is a stateless client–server protocol: the client initiates every request, the server processes and returns a status code + payload, and the client updates its view.'
  },
  {
    id: 'fx-http-2',
    format: 'matching',
    category: 'http-rest',
    moduleId: 'mod-5',
    difficulty: 'Easy',
    marks: 4,
    title: 'Match HTTP Status Codes',
    prompt: 'Match each HTTP status code with its exact REST meaning.',
    pairs: [
      { prompt: '201 Created', match: 'New resource successfully created via POST' },
      { prompt: '400 Bad Request', match: 'Malformed syntax or invalid client payload' },
      { prompt: '401 Unauthorized', match: 'Authentication missing or invalid token' },
      { prompt: '404 Not Found', match: 'Requested endpoint or resource does not exist' },
      { prompt: '500 Internal Server Error', match: 'Unexpected failure on the server side' }
    ],
    unusedDistractor: 'Resource permanently moved to new URL',
    explanation:
      '2xx indicates success, 3xx redirection, 4xx client errors (input/auth/missing), and 5xx server-side errors.'
  },
  {
    id: 'fx-http-3',
    format: 'short-diff',
    category: 'http-rest',
    moduleId: 'mod-5',
    difficulty: 'Medium',
    marks: 2,
    title: 'PUT vs PATCH in REST APIs',
    prompt: 'In one sentence, explain the difference between HTTP PUT and HTTP PATCH.',
    rubricKeywords: ['full', 'replace', 'partial', 'update', 'entire'],
    referenceAnswer:
      'PUT replaces the entire target resource with the supplied payload, whereas PATCH applies only a partial update to specific fields.',
    explanation:
      'In REST design, PUT is idempotent full replacement while PATCH modifies only the included properties.'
  },
  {
    id: 'fx-http-4',
    format: 'true-false',
    category: 'http-rest',
    moduleId: 'mod-5',
    difficulty: 'Easy',
    marks: 1,
    title: 'REST Statelessness',
    prompt:
      'Under REST architecture, the server must store each client’s previous request state in RAM between calls so requests can omit authentication tokens.',
    options: ['True', 'False'],
    correctIndex: 1,
    explanation:
      'False. REST is stateless: every HTTP request must carry all information needed to understand and authorize it.'
  },
  {
    id: 'fx-http-5',
    format: 'scenario',
    category: 'http-rest',
    moduleId: 'mod-5',
    difficulty: 'Medium',
    marks: 3,
    title: 'Designing Idempotent REST Endpoints',
    prompt:
      'You are designing a REST API for library books. Which method + URL cleanly updates ONLY the title field of book #42?',
    options: [
      'GET /books/42/updateTitle',
      'PATCH /books/42 with JSON body { "title": "Clean JS" }',
      'POST /delete-and-add/42',
      'DELETE /books/42'
    ],
    correctIndex: 1,
    explanation:
      'REST uses nouns for URLs (/books/42) and HTTP verbs for actions—PATCH partially updates specific fields.',
    whyWrong:
      'GET should never mutate state; verbs like /updateTitle violate REST naming; DELETE removes the resource.'
  },
  {
    id: 'fx-http-6',
    format: 'fill-blank',
    category: 'http-rest',
    moduleId: 'mod-5',
    difficulty: 'Easy',
    marks: 2,
    title: 'HTTP Content-Type & Status',
    prompt:
      'When sending a JSON body via fetch, set the header "____" to "application/json", and verify the response with response.____ (boolean for 200–299 status).',
    blankLabels: ['Header name', 'Response boolean property'],
    acceptedBlanks: [
      ['Content-Type', 'content-type'],
      ['ok']
    ],
    explanation:
      'Content-Type tells the server the body format is JSON, and response.ok is true only for HTTP statuses 200–299.'
  },

  // ===================== 9. JSON =====================
  {
    id: 'fx-json-1',
    format: 'debug-rewrite',
    category: 'json',
    moduleId: 'mod-5',
    difficulty: 'Easy',
    marks: 3,
    title: 'Fix Invalid JSON Payload',
    prompt:
      'The JSON payload below causes JSON.parse() to throw a SyntaxError. Identify all syntax errors and rewrite valid JSON.',
    buggyCode: `{\n  name: 'Sara',\n  score: 92,\n  passed: true,\n}`,
    correctedCode: `{\n  "name": "Sara",\n  "score": 92,\n  "passed": true\n}`,
    rubricKeywords: ['"name"', '"Sara"', '"score"', '"passed"'],
    stepByStep: [
      'Property keys must be wrapped in double quotes.',
      'String values must use double quotes (not single quotes).',
      'Trailing commas after the last property are forbidden in JSON.'
    ],
    explanation:
      'Strict JSON requires double-quoted keys and strings, no trailing commas, and no comments or undefined values.'
  },
  {
    id: 'fx-json-2',
    format: 'output',
    category: 'json',
    moduleId: 'mod-5',
    difficulty: 'Medium',
    marks: 3,
    title: 'JSON.stringify() Dropping Values',
    prompt: 'Predict the exact JSON string printed to the console.',
    code: `const obj = { a: 1, b: undefined, c: () => 2, d: null };\nconsole.log(JSON.stringify(obj));`,
    expectedOutput: '{"a":1,"d":null}',
    acceptedAnswers: ['{"a":1,"d":null}', '{ "a": 1, "d": null }'],
    stepByStep: [
      'JSON cannot represent undefined or functions in objects, so keys b and c are omitted.',
      'null IS a valid JSON value, so d: null is preserved.'
    ],
    explanation:
      'JSON.stringify() silently strips object properties whose values are undefined, functions, or Symbols.'
  },
  {
    id: 'fx-json-3',
    format: 'true-false',
    category: 'json',
    moduleId: 'mod-5',
    difficulty: 'Easy',
    marks: 1,
    title: 'Single Quotes in JSON',
    prompt: 'Single-quoted keys such as {\'id\': 5} are valid according to the official JSON specification.',
    options: ['True', 'False'],
    correctIndex: 1,
    explanation: 'False. Official JSON strictly requires double quotes (") for all object keys and string values.'
  },
  {
    id: 'fx-json-4',
    format: 'multi-select',
    category: 'json',
    moduleId: 'mod-5',
    difficulty: 'Easy',
    marks: 2,
    title: 'Valid JSON Data Types',
    prompt: 'Select ALL THREE values that are natively valid JSON data types.',
    options: ['Function', 'Array', 'undefined', 'Boolean', 'Number', 'RegExp'],
    correctIndices: [1, 3, 4],
    explanation:
      'JSON supports only six types: string, number, boolean, null, object, and array.',
    whyWrong: 'Functions, undefined, Date objects, and RegExp are not valid JSON types.'
  },
  {
    id: 'fx-json-5',
    format: 'short-diff',
    category: 'json',
    moduleId: 'mod-5',
    difficulty: 'Easy',
    marks: 2,
    title: 'JSON.parse() vs JSON.stringify()',
    prompt: 'In one sentence, explain the difference between JSON.parse() and JSON.stringify().',
    rubricKeywords: ['string', 'object', 'convert', 'serialize', 'deserialize'],
    referenceAnswer:
      'JSON.parse() converts a JSON string into a JavaScript value/object, while JSON.stringify() serializes a JavaScript value/object into a JSON-formatted string.',
    explanation: 'Use stringify when sending/storing data, and parse when receiving/loading data.'
  },

  // ===================== 10. XMLHTTPREQUEST & FETCH API =====================
  {
    id: 'fx-fet-1',
    format: 'flow-diagram',
    category: 'xhr-fetch',
    moduleId: 'mod-5',
    difficulty: 'Medium',
    marks: 5,
    title: 'Flow Diagram: Fetch API Async Workflow',
    prompt:
      'Arrange the 5 steps of a safe, modern Fetch API request with proper HTTP error handling.',
    diagramSteps: [
      { label: 'Call fetch(url)', detail: 'Starts network request and returns a Promise<Response>' },
      { label: 'Await Response Headers', detail: 'Promise resolves once HTTP headers arrive' },
      { label: 'Check response.ok', detail: 'Throw Error manually on 404/500 (fetch won’t reject!)' },
      { label: 'Parse response.json()', detail: 'Returns a second Promise that resolves to JS data' },
      { label: 'Render or Catch Error', detail: 'Update DOM with data, or display fallback in catch' }
    ],
    diagramHint: 'Remember: fetch() needs TWO awaits (headers, then body) and a manual response.ok check!',
    explanation:
      'fetch() only rejects on network failures, NOT on HTTP 404 or 500 responses—so checking if (!response.ok) throw new Error(...) is essential.'
  },
  {
    id: 'fx-fet-2',
    format: 'complete-code',
    category: 'xhr-fetch',
    moduleId: 'mod-5',
    difficulty: 'Medium',
    marks: 4,
    title: 'Complete POST Fetch Request',
    prompt: 'Fill in the two missing parts to send a JSON POST request safely.',
    code: `const res = await fetch("/api/notes", {\n  method: "POST",\n  headers: { "Content-Type": "application/json" },\n  body: ___({ title: "Exam Prep" })\n});\nif (!res.___) throw new Error("Save failed");`,
    blankLabels: ['Blank 1 (serialize body)', 'Blank 2 (HTTP success flag)'],
    acceptedBlanks: [['JSON.stringify'], ['ok']],
    explanation:
      'POST JSON bodies must be converted with JSON.stringify(), and response.ok checks for 2xx HTTP statuses.'
  },
  {
    id: 'fx-fet-3',
    format: 'compare',
    category: 'xhr-fetch',
    moduleId: 'mod-5',
    difficulty: 'Medium',
    marks: 4,
    title: 'Compare XMLHttpRequest vs Fetch API',
    prompt: 'Complete the comparison table contrasting XMLHttpRequest (XHR) and Fetch API.',
    compareHeaders: ['Aspect', 'XMLHttpRequest', 'Fetch API'],
    compareRows: [
      { criterion: 'Async programming model', colA: 'Event callbacks', colB: 'Promises / async-await', blankCol: 'B' },
      { criterion: 'Upload progress events built-in?', colA: 'Yes (xhr.upload)', colB: 'Not directly built-in', blankCol: 'A' },
      { criterion: 'Rejects on HTTP 404?', colA: 'Manual status check', colB: 'No (check res.ok)', blankCol: 'B' }
    ],
    compareWordBank: ['Promises / async-await', 'Yes (xhr.upload)', 'No (check res.ok)', 'Event callbacks'],
    explanation:
      'Fetch is cleaner and Promise-based (avoiding callback nesting), while XHR still sees niche use for built-in upload progress events.'
  },
  {
    id: 'fx-fet-4',
    format: 'arrange-code',
    category: 'xhr-fetch',
    moduleId: 'mod-5',
    difficulty: 'Medium',
    marks: 3,
    title: 'Arrange Classic XMLHttpRequest GET Call',
    prompt: 'Arrange these 4 XHR statements in the exact execution order required to fetch /users.json.',
    orderedLines: [
      'const xhr = new XMLHttpRequest();',
      'xhr.open("GET", "/users.json", true);',
      'xhr.onload = () => console.log(JSON.parse(xhr.responseText));',
      'xhr.send();'
    ],
    explanation:
      'Instantiate XHR, open() the request method/URL, attach the onload handler, and finally call send().'
  },
  {
    id: 'fx-fet-5',
    format: 'mcq',
    category: 'xhr-fetch',
    moduleId: 'mod-5',
    difficulty: 'Hard',
    marks: 2,
    title: 'Fetch 404 Error Trap',
    prompt:
      'A fetch("/missing-page") call receives HTTP 404 Not Found from the server. What happens to the Promise returned by fetch()?',
    options: [
      'It rejects automatically and jumps to catch()',
      'It resolves normally with response.ok === false and response.status === 404',
      'It stays pending forever',
      'It retries 3 times automatically'
    ],
    correctIndex: 1,
    explanation:
      'fetch() only rejects on network errors (e.g., offline, DNS failure, CORS block). HTTP 404/500 resolve with response.ok set to false.',
    whyWrong: 'Unlike axios, native fetch never rejects solely based on an HTTP error status code.'
  },

  // ===================== 11. PROMISES & ASYNC JS =====================
  {
    id: 'fx-pro-1',
    format: 'flow-diagram',
    category: 'promises-async',
    moduleId: 'mod-6',
    difficulty: 'Easy',
    marks: 5,
    title: 'Flow Diagram: Promise Lifecycle',
    prompt:
      'Arrange the 5 stages tracing a JavaScript Promise from creation through settlement and final cleanup.',
    diagramSteps: [
      { label: 'Pending State', detail: 'Async executor runs; outcome not yet known' },
      { label: 'resolve() / reject()', detail: 'Executor settles Promise exactly once (immutable)' },
      { label: 'Fulfilled / Rejected', detail: 'Internal state becomes permanent with value or reason' },
      { label: '.then() / .catch()', detail: 'Queued onto Microtask Queue before setTimeout tasks' },
      { label: '.finally()', detail: 'Runs cleanup logic (e.g., hide spinner) regardless of result' }
    ],
    diagramHint: 'Once settled, a Promise can never change state again.',
    explanation:
      'A Promise transitions once from Pending to either Fulfilled or Rejected, schedules handlers on the Microtask Queue, and always executes finally().'
  },
  {
    id: 'fx-pro-2',
    format: 'output',
    category: 'promises-async',
    moduleId: 'mod-6',
    difficulty: 'Hard',
    marks: 4,
    title: 'Event Loop: Microtask vs Macrotask Order',
    prompt: 'Predict the exact order printed (single space between numbers).',
    code: `console.log(1);\nsetTimeout(() => console.log(2), 0);\nPromise.resolve().then(() => console.log(3));\nconsole.log(4);`,
    expectedOutput: '1 4 3 2',
    acceptedAnswers: ['1 4 3 2'],
    stepByStep: [
      'Synchronous call stack runs first: logs 1, then 4.',
      'Microtask Queue (Promise .then) drains before macrotasks: logs 3.',
      'Macrotask Queue (setTimeout callback) runs last: logs 2.'
    ],
    explanation:
      'Even with a 0ms timeout, Promise microtasks always execute before setTimeout macrotasks after synchronous code finishes.'
  },
  {
    id: 'fx-pro-3',
    format: 'programming',
    category: 'promises-async',
    moduleId: 'mod-6',
    difficulty: 'Hard',
    marks: 5,
    title: 'Async Function with Parallel Fetching',
    prompt:
      'Write an async function loadDashboard(urls) that fetches all URLs in parallel, parses them as JSON, and returns null if any request fails.',
    starterCode: `async function loadDashboard(urls) {\n  \n}`,
    referenceAnswer: `async function loadDashboard(urls) {\n  try {\n    const responses = await Promise.all(urls.map(u => fetch(u)));\n    return await Promise.all(responses.map(r => {\n      if (!r.ok) throw new Error("HTTP error");\n      return r.json();\n    }));\n  } catch {\n    return null;\n  }\n}`,
    rubricKeywords: ['async', 'try', 'catch', 'Promise.all', 'fetch', 'json'],
    explanation:
      'Promise.all() runs requests concurrently instead of sequentially, while try/catch handles both network and HTTP errors cleanly.'
  },
  {
    id: 'fx-pro-4',
    format: 'matching',
    category: 'promises-async',
    moduleId: 'mod-6',
    difficulty: 'Medium',
    marks: 4,
    title: 'Match Promise Combinators',
    prompt: 'Match each Promise static combinator with its settlement rule.',
    pairs: [
      { prompt: 'Promise.all()', match: 'Resolves when ALL succeed; rejects on FIRST failure' },
      { prompt: 'Promise.allSettled()', match: 'Waits for ALL and returns status objects for each' },
      { prompt: 'Promise.race()', match: 'Settles with the FIRST promise to settle (win or fail)' },
      { prompt: 'Promise.any()', match: 'Resolves with the FIRST fulfilled promise (ignores rejections)' }
    ],
    unusedDistractor: 'Runs promises strictly one after another',
    explanation:
      'Choose all() for all-or-nothing, allSettled() for mixed reports, race() for timeouts, and any() for fastest mirror/fallback.'
  },
  {
    id: 'fx-pro-5',
    format: 'debug-rewrite',
    category: 'promises-async',
    moduleId: 'mod-6',
    difficulty: 'Medium',
    marks: 3,
    title: 'Fix Missing await & Uncaught Promise',
    prompt:
      'The function below prints Promise { <pending> } instead of the user name. Rewrite it properly.',
    buggyCode: `async function getName() {\n  const res = fetch("/api/user");\n  const data = res.json();\n  return data.name;\n}`,
    correctedCode: `async function getName() {\n  const res = await fetch("/api/user");\n  const data = await res.json();\n  return data.name;\n}`,
    rubricKeywords: ['await fetch', 'await res.json'],
    explanation:
      'Both fetch() and res.json() return Promises; both must be awaited inside an async function.'
  },

  // ===================== 12. ES6 FEATURES =====================
  {
    id: 'fx-es6-1',
    format: 'output',
    category: 'es6-features',
    moduleId: 'mod-6',
    difficulty: 'Medium',
    marks: 3,
    title: 'Destructuring + Default + Rest Output',
    prompt: 'Predict the exact console output (space-separated).',
    code: `const [first, second = 99, ...rest] = [10];\nconsole.log(first, second, rest.length);`,
    expectedOutput: '10 99 0',
    acceptedAnswers: ['10 99 0'],
    stepByStep: [
      'first receives 10.',
      'second is undefined, so default value 99 applies.',
      'rest collects remaining items into an empty array [] (length 0).'
    ],
    explanation:
      'Default values trigger when a destructured slot is strictly undefined, and the rest operator always produces an array.'
  },
  {
    id: 'fx-es6-2',
    format: 'short-diff',
    category: 'es6-features',
    moduleId: 'mod-6',
    difficulty: 'Easy',
    marks: 2,
    title: 'Spread vs Rest Operator (...)',
    prompt: 'In one sentence, explain the difference between the spread operator and the rest parameter.',
    rubricKeywords: ['expand', 'collect', 'pack', 'array', 'function'],
    referenceAnswer:
      'The spread operator expands an iterable or object into individual elements/properties, while the rest parameter collects multiple remaining items into a single array or object.',
    explanation:
      'They share the same `...` syntax, but spread unpacks values (in calls/literals) whereas rest gathers them (in parameters/destructuring).'
  },
  {
    id: 'fx-es6-3',
    format: 'fill-blank',
    category: 'es6-features',
    moduleId: 'mod-6',
    difficulty: 'Easy',
    marks: 2,
    title: 'ES6 Named vs Default Imports',
    prompt:
      'Fill in the ES6 module import statement to import the default export as Auth and named export login from "./auth.js".',
    code: `___ Auth, { ___ } from "./auth.js";`,
    blankLabels: ['Import keyword', 'Named export'],
    acceptedBlanks: [['import'], ['login']],
    explanation:
      'Default exports are imported without braces and can be renamed freely; named exports require curly braces matching their exported names.'
  },
  {
    id: 'fx-es6-4',
    format: 'mcq',
    category: 'es6-features',
    moduleId: 'mod-6',
    difficulty: 'Medium',
    marks: 2,
    title: 'Arrow Function this Binding',
    prompt: 'Why do arrow functions cause a bug when used directly as object methods that reference this.name?',
    options: [
      'Arrow functions cannot accept parameters',
      'Arrow functions do not have their own this; they inherit this lexically from the outer scope',
      'Arrow functions always bind this to document.body',
      'Arrow functions execute asynchronously'
    ],
    correctIndex: 1,
    explanation:
      'Arrow functions inherit this from their surrounding lexical scope rather than the calling object.',
    whyWrong: 'Arrow functions accept parameters and run synchronously; they simply lack dynamic this binding.'
  },
  {
    id: 'fx-es6-5',
    format: 'programming',
    category: 'es6-features',
    moduleId: 'mod-6',
    difficulty: 'Medium',
    marks: 4,
    title: 'Custom Range Iterator (Symbol.iterator)',
    prompt:
      'Create an iterable object range(start, end) implementing [Symbol.iterator]() so for (const n of range(1, 4)) logs 1, 2, 3, 4.',
    starterCode: `function range(start, end) {\n  return {\n    // implement [Symbol.iterator]()\n  };\n}`,
    referenceAnswer: `function range(start, end) {\n  return {\n    [Symbol.iterator]() {\n      let cur = start;\n      return {\n        next() {\n          return cur <= end\n            ? { value: cur++, done: false }\n            : { value: undefined, done: true };\n        }\n      };\n    }\n  };\n}`,
    rubricKeywords: ['Symbol.iterator', 'next', 'value', 'done'],
    explanation:
      'Any object with a [Symbol.iterator]() method returning an iterator with next() -> { value, done } works with for...of, spread, and destructuring.'
  },
  {
    id: 'fx-es6-6',
    format: 'output',
    category: 'es6-features',
    moduleId: 'mod-6',
    difficulty: 'Medium',
    marks: 3,
    title: 'Shallow Copy Spread Trap',
    prompt: 'Predict the exact console output (space-separated).',
    code: `const orig = { user: { score: 10 }, active: true };\nconst copy = { ...orig };\ncopy.active = false;\ncopy.user.score = 99;\nconsole.log(orig.active, orig.user.score);`,
    expectedOutput: 'true 99',
    acceptedAnswers: ['true 99'],
    stepByStep: [
      'Object spread { ...orig } creates a SHALLOW copy.',
      'active is a primitive, so changing copy.active leaves orig.active as true.',
      'user is a nested object reference shared by both, so copy.user.score = 99 mutates orig.user.score too.'
    ],
    explanation:
      'Spread only copies top-level properties; nested objects share references (use structuredClone() for deep copies).'
  }
];
