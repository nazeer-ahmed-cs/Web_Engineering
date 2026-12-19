import { QuizQuestion } from '../types/course';

export const quizBank: QuizQuestion[] = [
  // MODULE 1: JAVASCRIPT FUNDAMENTALS (11 unique questions)
  {
    id: 'q1-1', moduleId: 'mod-1', topicId: 'm1-variables-const', difficulty: 'Easy', category: 'Conceptual',
    question: 'Which keyword creates a block-scoped variable whose binding cannot be reassigned?',
    options: ['var', 'let', 'const', 'static'], correctIndex: 2,
    explanation: 'const declares a block-scoped binding that must be initialized immediately and cannot be reassigned.'
  },
  {
    id: 'q1-2', moduleId: 'mod-1', topicId: 'm1-variables-const', difficulty: 'Medium', category: 'Code',
    question: 'What is the result of executing this snippet?',
    code: 'const list = ["JS"];\nlist.push("DOM");\nconsole.log(list.length);',
    options: ['Throws TypeError', '1', '2', 'undefined'], correctIndex: 2,
    explanation: 'const prevents reassigning list itself, not mutating its contents with push(), so length becomes 2.'
  },
  {
    id: 'q1-3', moduleId: 'mod-1', topicId: 'm1-type-conversion', difficulty: 'Easy', category: 'Output',
    question: 'What does console.log("8" - 3 + "2") print?',
    options: ['"8-1"', '"52"', '7', 'NaN'], correctIndex: 1,
    explanation: '"8" - 3 evaluates first to numeric 5; then 5 + "2" concatenates to the string "52".'
  },
  {
    id: 'q1-4', moduleId: 'mod-1', topicId: 'm1-booleans', difficulty: 'Easy', category: 'Conceptual',
    question: 'Which of the following is TRUTHY in JavaScript?',
    options: ['""', '0', 'NaN', '"0"'], correctIndex: 3,
    explanation: 'Any non-empty string — including "0" and "false" — evaluates to true in a boolean context.'
  },
  {
    id: 'q1-5', moduleId: 'mod-1', topicId: 'm1-arrays', difficulty: 'Medium', category: 'Conceptual',
    question: 'Which array method modifies the original array in place?',
    options: ['slice()', 'concat()', 'splice()', 'map()'], correctIndex: 2,
    explanation: 'splice() removes/inserts elements directly inside the original array, while slice(), concat(), and map() return new arrays.'
  },
  {
    id: 'q1-6', moduleId: 'mod-1', topicId: 'm1-objects', difficulty: 'Medium', category: 'Output',
    question: 'What does this log?',
    code: 'const a = { score: 10 };\nconst b = { score: 10 };\nconsole.log(a === b);',
    options: ['true', 'false', 'undefined', 'Throws ReferenceError'], correctIndex: 1,
    explanation: 'Objects are compared by memory reference, not property equality. Two distinct object literals are never ===.'
  },
  {
    id: 'q1-7', moduleId: 'mod-1', topicId: 'm1-inc-dec', difficulty: 'Hard', category: 'Output',
    question: 'What is logged by the following expression?',
    code: 'let x = 3;\nconsole.log(x++ + ++x);',
    options: ['6', '7', '8', '9'], correctIndex: 2,
    explanation: 'x++ evaluates to 3 (then x becomes 4). ++x increments x to 5 and evaluates to 5. 3 + 5 = 8.'
  },
  {
    id: 'q1-8', moduleId: 'mod-1', topicId: 'm1-and-or', difficulty: 'Medium', category: 'Output',
    question: 'What does console.log(null || "Fallback" || "Backup") output?',
    options: ['true', 'null', '"Fallback"', '"Backup"'], correctIndex: 2,
    explanation: 'The || operator short-circuits and returns the first truthy operand encountered, which is "Fallback".'
  },
  {
    id: 'q1-9', moduleId: 'mod-1', topicId: 'm1-switch', difficulty: 'Medium', category: 'Error',
    question: 'Why does the following switch statement fail to match?',
    code: 'const code = "2";\nswitch (code) {\n  case 2: console.log("Matched"); break;\n  default: console.log("No match");\n}',
    options: ['Missing semicolon', 'switch uses ===, so "2" !== 2', 'Strings are forbidden in switch', 'break is wrong'], correctIndex: 1,
    explanation: 'switch performs strict equality (===) comparisons; string "2" does not equal number 2.'
  },
  {
    id: 'q1-10', moduleId: 'mod-1', topicId: 'm1-loops', difficulty: 'Easy', category: 'Conceptual',
    question: 'Which loop iterates cleanly over the VALUES of an array or string?',
    options: ['for...in', 'for...of', 'switch', 'do...in'], correctIndex: 1,
    explanation: 'for...of pulls values from iterables like arrays and strings; for...in iterates object property keys.'
  },
  {
    id: 'q1-11', moduleId: 'mod-1', topicId: 'm1-scope', difficulty: 'Hard', category: 'Output',
    question: 'What is logged here?',
    code: 'function demo() {\n  if (true) { var a = 1; let b = 2; }\n  console.log(typeof a, typeof b);\n}\ndemo();',
    options: ['"number" "number"', '"undefined" "undefined"', '"number" "undefined"', 'ReferenceError on a'], correctIndex: 2,
    explanation: 'var ignores block scope so a is accessible (number). let is block-scoped so typeof undeclared b returns "undefined".'
  },

  // MODULE 2: ADVANCED JAVASCRIPT (11 unique questions)
  {
    id: 'q2-1', moduleId: 'mod-2', topicId: 'm2-errors-types', difficulty: 'Easy', category: 'Error',
    question: 'Which error is thrown when calling a variable that was never declared?',
    options: ['SyntaxError', 'TypeError', 'ReferenceError', 'RangeError'], correctIndex: 2,
    explanation: 'Accessing an undeclared identifier throws a ReferenceError.'
  },
  {
    id: 'q2-2', moduleId: 'mod-2', topicId: 'm2-exception-handling', difficulty: 'Medium', category: 'Output',
    question: 'What is printed by this try/catch/finally block?',
    code: 'function test() {\n  try { return "A"; }\n  finally { console.log("B"); }\n}\nconsole.log(test());',
    options: ['A only', 'B only', 'A then B', 'B then A'], correctIndex: 3,
    explanation: 'finally always executes before test() completes its return, so "B" logs first, then the returned "A".'
  },
  {
    id: 'q2-3', moduleId: 'mod-2', topicId: 'm2-hof', difficulty: 'Easy', category: 'Conceptual',
    question: 'Which statement accurately describes a Higher-Order Function?',
    options: ['Must use async/await', 'Takes a function as an argument and/or returns a function', 'Must contain recursion', 'Cannot accept primitive values'], correctIndex: 1,
    explanation: 'A Higher-Order Function accepts one or more functions as arguments, returns a function, or both.'
  },
  {
    id: 'q2-4', moduleId: 'mod-2', topicId: 'm2-closures', difficulty: 'Hard', category: 'Output',
    question: 'What does this closure snippet log?',
    code: 'function make() {\n  let n = 10;\n  return () => ++n;\n}\nconst inc = make();\nconsole.log(inc(), inc());',
    options: ['10 10', '10 11', '11 11', '11 12'], correctIndex: 3,
    explanation: 'The inner arrow function closes over n. Prefix ++n increments first: first call gives 11, second call gives 12.'
  },
  {
    id: 'q2-5', moduleId: 'mod-2', topicId: 'm2-foreach', difficulty: 'Easy', category: 'Output',
    question: 'What is the value of res after: const res = [1, 2, 3].forEach(x => x * 2);?',
    options: ['[2, 4, 6]', '6', 'undefined', '[1, 2, 3]'], correctIndex: 2,
    explanation: 'forEach() always returns undefined; use map() to produce a transformed array.'
  },
  {
    id: 'q2-6', moduleId: 'mod-2', topicId: 'm2-map', difficulty: 'Medium', category: 'Error',
    question: 'Why does [1, 2, 3].map(n => { n + 1; }) return [undefined, undefined, undefined]?',
    options: ['map mutates inputs', 'Missing return inside curly braces', 'n is read-only', 'Arrow functions cannot use +'], correctIndex: 1,
    explanation: 'Curly braces create a function block requiring an explicit return statement.'
  },
  {
    id: 'q2-7', moduleId: 'mod-2', topicId: 'm2-filter', difficulty: 'Easy', category: 'Code',
    question: 'What does [5, 10, 15, 20].filter(n => n > 10) return?',
    options: ['15', '[15, 20]', 'true', '[10, 15, 20]'], correctIndex: 1,
    explanation: 'filter() returns a new array containing all elements where the predicate returns truthy.'
  },
  {
    id: 'q2-8', moduleId: 'mod-2', topicId: 'm2-find', difficulty: 'Medium', category: 'Conceptual',
    question: 'How does find() differ from findIndex() when no element matches?',
    options: ['Both return -1', 'Both return null', 'find returns undefined; findIndex returns -1', 'find returns []; findIndex returns 0'], correctIndex: 2,
    explanation: 'find() returns undefined when nothing matches, whereas findIndex() returns -1.'
  },
  {
    id: 'q2-9', moduleId: 'mod-2', topicId: 'm2-reduce', difficulty: 'Hard', category: 'Output',
    question: 'What does [2, 3, 4].reduce((acc, cur) => acc * cur, 1) evaluate to?',
    options: ['9', '24', '0', '1'], correctIndex: 1,
    explanation: '1 * 2 = 2 → 2 * 3 = 6 → 6 * 4 = 24.'
  },
  {
    id: 'q2-10', moduleId: 'mod-2', topicId: 'm2-every', difficulty: 'Hard', category: 'Conceptual',
    question: 'What do [].some(fn) and [].every(fn) return respectively?',
    options: ['true and false', 'false and true', 'false and false', 'undefined and undefined'], correctIndex: 1,
    explanation: 'On an empty array, some() returns false (none match) and every() returns true (vacuous truth).'
  },
  {
    id: 'q2-11', moduleId: 'mod-2', topicId: 'm2-sort', difficulty: 'Medium', category: 'Output',
    question: 'What does [10, 2, 100, 3].sort() return with NO comparator function?',
    options: ['[2, 3, 10, 100]', '[100, 10, 3, 2]', '[10, 100, 2, 3]', '[2, 10, 3, 100]'], correctIndex: 2,
    explanation: 'Default sort() converts items to strings and compares lexicographically: "10" < "100" < "2" < "3".'
  },

  // MODULE 3: DOM (11 unique questions)
  {
    id: 'q3-1', moduleId: 'mod-3', topicId: 'm3-intro-dom', difficulty: 'Easy', category: 'Conceptual',
    question: 'Which global object represents the loaded HTML page itself?',
    options: ['navigator', 'document', 'screen', 'history'], correctIndex: 1,
    explanation: 'document (window.document) is the entry point for selecting and manipulating DOM elements.'
  },
  {
    id: 'q3-2', moduleId: 'mod-3', topicId: 'm3-console-functions', difficulty: 'Easy', category: 'Conceptual',
    question: 'Which console method logs a non-fatal cautionary message?',
    options: ['console.alert()', 'console.warn()', 'console.throw()', 'console.clear()'], correctIndex: 1,
    explanation: 'console.warn() displays a yellow/amber warning without halting execution.'
  },
  {
    id: 'q3-3', moduleId: 'mod-3', topicId: 'm3-query-selector', difficulty: 'Easy', category: 'Code',
    question: 'What does document.querySelector(".card") return if 4 cards exist?',
    options: ['All 4 cards in a NodeList', 'Only the first matching card', 'The last matching card', 'An HTMLCollection'], correctIndex: 1,
    explanation: 'querySelector() always stops and returns the first matching Element in document order.'
  },
  {
    id: 'q3-4', moduleId: 'mod-3', topicId: 'm3-query-selector-all', difficulty: 'Medium', category: 'Conceptual',
    question: 'Which collection is returned by document.querySelectorAll()?',
    options: ['Live HTMLCollection', 'Static NodeList', 'Standard Array', 'Set'], correctIndex: 1,
    explanation: 'querySelectorAll() returns a static NodeList snapshot supporting .forEach().'
  },
  {
    id: 'q3-5', moduleId: 'mod-3', topicId: 'm3-get-element-by-id', difficulty: 'Medium', category: 'Error',
    question: 'Why does document.getElementById("#header") return null when <div id="header"> exists?',
    options: ['getElementById only works on <header>', 'Must omit the # prefix', 'Must be plural getElementsById', 'Must use CSS quotes'], correctIndex: 1,
    explanation: 'getElementById() expects the bare ID string ("header"), never the CSS # selector.'
  },
  {
    id: 'q3-6', moduleId: 'mod-3', topicId: 'm3-get-elements-by-class', difficulty: 'Medium', category: 'Error',
    question: 'What happens if you call document.getElementsByClassName("box").forEach(...) directly?',
    options: ['Updates every .box', 'Throws TypeError (HTMLCollection lacks forEach)', 'Logs undefined', 'Clears classes'], correctIndex: 1,
    explanation: 'HTMLCollection does not implement .forEach(); convert it via Array.from() or use for...of.'
  },
  {
    id: 'q3-7', moduleId: 'mod-3', topicId: 'm3-node-vs-element', difficulty: 'Medium', category: 'Conceptual',
    question: 'What is the key difference between el.childNodes and el.children?',
    options: ['They are identical', 'childNodes includes text & comments; children contains only Element nodes', 'children includes comments', 'childNodes only includes <div>'], correctIndex: 1,
    explanation: 'childNodes contains all Node types (including whitespace #text and comments), while children contains only HTML Element tags.'
  },
  {
    id: 'q3-8', moduleId: 'mod-3', topicId: 'm3-changing-attributes', difficulty: 'Hard', category: 'Error',
    question: 'Why does btn.setAttribute("disabled", "false") keep the button disabled?',
    options: ['Must use capital "FALSE"', 'Presence of the boolean disabled attribute always disables it', 'Buttons cannot be re-enabled', 'Only works in CSS'], correctIndex: 1,
    explanation: 'Use btn.disabled = false or btn.removeAttribute("disabled") to re-enable a boolean attribute.'
  },
  {
    id: 'q3-9', moduleId: 'mod-3', topicId: 'm3-changing-values', difficulty: 'Easy', category: 'Conceptual',
    question: 'Which property is XSS-safe for inserting untrusted user text?',
    options: ['innerHTML', 'outerHTML', 'textContent', 'insertAdjacentHTML'], correctIndex: 2,
    explanation: 'textContent escapes HTML characters and inserts plain text without parsing scripts or tags.'
  },
  {
    id: 'q3-10', moduleId: 'mod-3', topicId: 'm3-traversing-dom', difficulty: 'Medium', category: 'Code',
    question: 'Which method walks upward from an element to find the nearest ancestor matching ".row"?',
    options: ['el.querySelector(".row")', 'el.closest(".row")', 'el.nextElementSibling', 'el.parentAll(".row")'], correctIndex: 1,
    explanation: 'closest(selector) checks the element and climbs upward through ancestors for the first match.'
  },
  {
    id: 'q3-11', moduleId: 'mod-3', topicId: 'm3-adding-elements', difficulty: 'Hard', category: 'Conceptual',
    question: 'What happens if you pass a plain string "Hello" to parent.appendChild("Hello")?',
    options: ['Appends text', 'Creates a <p>', 'Throws TypeError', 'Ignores silently'], correctIndex: 2,
    explanation: 'appendChild() accepts only a Node object; append() accepts both Nodes and strings.'
  },

  // MODULE 4: JAVASCRIPT EVENTS (11 unique questions)
  {
    id: 'q4-1', moduleId: 'mod-4', topicId: 'm4-browser-events', difficulty: 'Easy', category: 'Conceptual',
    question: 'Which event fires immediately on every keystroke inside a text input?',
    options: ['change', 'input', 'submit', 'focus'], correctIndex: 1,
    explanation: 'input fires synchronously whenever the input value changes; change fires on blur/commit.'
  },
  {
    id: 'q4-2', moduleId: 'mod-4', topicId: 'm4-add-event-listener', difficulty: 'Easy', category: 'Error',
    question: 'What is wrong with btn.addEventListener("click", handleClick())?',
    options: ['Event must be "onclick"', 'handleClick() runs immediately instead of on click', 'Missing 3rd argument', 'Nothing is wrong'], correctIndex: 1,
    explanation: 'Adding parentheses invokes the function right away and passes its return value as the listener.'
  },
  {
    id: 'q4-3', moduleId: 'mod-4', topicId: 'm4-remove-event-listener', difficulty: 'Medium', category: 'Conceptual',
    question: 'Why can’t an inline anonymous arrow function be removed with removeEventListener()?',
    options: ['Arrow functions ignore events', 'A new reference is created each time so it never matches', 'Only global functions work', 'removeEventListener only removes mouse events'], correctIndex: 1,
    explanation: 'removeEventListener requires the exact same function reference that was originally registered.'
  },
  {
    id: 'q4-4', moduleId: 'mod-4', topicId: 'm4-dom-content-loaded', difficulty: 'Medium', category: 'Conceptual',
    question: 'How does DOMContentLoaded differ from window load?',
    options: ['load fires first', 'DOMContentLoaded fires after HTML parsing without waiting for images', 'They fire at the exact same millisecond', 'DOMContentLoaded only works on forms'], correctIndex: 1,
    explanation: 'DOMContentLoaded triggers once the DOM tree is parsed; load waits for images, stylesheets, and all assets.'
  },
  {
    id: 'q4-5', moduleId: 'mod-4', topicId: 'm4-event-properties', difficulty: 'Medium', category: 'Conceptual',
    question: 'Inside a parent listener catching a bubbled button click, what are e.target and e.currentTarget?',
    options: ['Both are parent', 'Both are button', 'target is button; currentTarget is parent', 'target is parent; currentTarget is button'], correctIndex: 2,
    explanation: 'e.target is where the event originated; e.currentTarget is the element owning the running listener.'
  },
  {
    id: 'q4-6', moduleId: 'mod-4', topicId: 'm4-event-target', difficulty: 'Medium', category: 'Code',
    question: 'Which pattern attaches ONE listener to a <ul> to handle clicks on dynamically added <li> buttons?',
    options: ['Event capturing', 'Event delegation', 'Event cloning', 'Polling'], correctIndex: 1,
    explanation: 'Event delegation leverages bubbling and e.target.closest() so future children work automatically.'
  },
  {
    id: 'q4-7', moduleId: 'mod-4', topicId: 'm4-localstorage', difficulty: 'Easy', category: 'Code',
    question: 'How should you store a JavaScript object safely inside localStorage?',
    options: ['localStorage.setItem("k", obj)', 'localStorage.setItem("k", JSON.stringify(obj))', 'localStorage.saveObject("k", obj)', 'localStorage.push(obj)'], correctIndex: 1,
    explanation: 'localStorage stores strings only, so objects must be serialized using JSON.stringify().'
  },
  {
    id: 'q4-8', moduleId: 'mod-4', topicId: 'm4-cookies', difficulty: 'Hard', category: 'Conceptual',
    question: 'Which cookie attribute prevents JavaScript from accessing a cookie via document.cookie?',
    options: ['SameSite', 'Path', 'HttpOnly', 'Expires'], correctIndex: 2,
    explanation: 'HttpOnly hides the cookie from client-side JS, protecting session IDs from XSS theft.'
  },
  {
    id: 'q4-9', moduleId: 'mod-4', topicId: 'm4-prevent-default', difficulty: 'Easy', category: 'Code',
    question: 'Which method stops a form submit event from reloading the webpage?',
    options: ['e.stopPropagation()', 'e.preventDefault()', 'e.stopReload()', 'e.cancel()'], correctIndex: 1,
    explanation: 'preventDefault() cancels the browser’s native action while still allowing bubbling.'
  },
  {
    id: 'q4-10', moduleId: 'mod-4', topicId: 'm4-stop-propagation', difficulty: 'Medium', category: 'Conceptual',
    question: 'What is the correct order of the three DOM event propagation phases?',
    options: ['Target → Bubble → Capture', 'Bubble → Target → Capture', 'Capture → Target → Bubble', 'Capture → Bubble → Target'], correctIndex: 2,
    explanation: 'Events travel down (Capturing), fire at the Target, then travel back up (Bubbling).'
  },
  {
    id: 'q4-11', moduleId: 'mod-4', topicId: 'm4-stop-propagation', difficulty: 'Hard', category: 'Output',
    question: 'What happens if an inner button calls e.preventDefault() on a click inside a clickable parent <div>?',
    options: ['Parent listener is blocked', 'Parent listener STILL runs', 'Browser crashes', 'Capture runs twice'], correctIndex: 1,
    explanation: 'preventDefault() only cancels the default browser action; it does NOT stop event bubbling.'
  },

  // MODULE 5: WEB WORKING (11 unique questions)
  {
    id: 'q5-1', moduleId: 'mod-5', topicId: 'm5-req-res-cycle', difficulty: 'Easy', category: 'Conceptual',
    question: 'Which HTTP status code range represents client-side errors (e.g., 400, 401, 404)?',
    options: ['2xx', '3xx', '4xx', '5xx'], correctIndex: 2,
    explanation: '4xx codes indicate client errors; 5xx codes indicate server errors.'
  },
  {
    id: 'q5-2', moduleId: 'mod-5', topicId: 'm5-req-res-cycle', difficulty: 'Medium', category: 'Conceptual',
    question: 'What is the difference between HTTP 401 and HTTP 403?',
    options: ['401 is not found; 403 is timeout', '401 means unauthenticated; 403 means authenticated without permission', '401 is server error', 'No difference'], correctIndex: 1,
    explanation: '401 Unauthorized requires authentication; 403 Forbidden denies access despite authentication.'
  },
  {
    id: 'q5-3', moduleId: 'mod-5', topicId: 'm5-rest', difficulty: 'Easy', category: 'Conceptual',
    question: 'Which HTTP method is used in REST to create a new resource?',
    options: ['GET', 'POST', 'HEAD', 'OPTIONS'], correctIndex: 1,
    explanation: 'POST submits a representation to create a new resource on the server.'
  },
  {
    id: 'q5-4', moduleId: 'mod-5', topicId: 'm5-rest', difficulty: 'Medium', category: 'Conceptual',
    question: 'What does "stateless" mean in a REST API?',
    options: ['Server has no database', 'Server does not store client session state between requests', 'Frontend has no variables', 'Responses cannot be cached'], correctIndex: 1,
    explanation: 'Every request must be self-contained with all auth and context required to fulfill it.'
  },
  {
    id: 'q5-5', moduleId: 'mod-5', topicId: 'm5-rest', difficulty: 'Medium', category: 'Conceptual',
    question: 'Compare PUT and PATCH in REST.',
    options: ['PUT deletes; PATCH reads', 'PUT replaces the entire resource; PATCH applies a partial update', 'PATCH creates resources', 'They are identical'], correctIndex: 1,
    explanation: 'PUT replaces a resource wholesale; PATCH updates only the supplied fields.'
  },
  {
    id: 'q5-6', moduleId: 'mod-5', topicId: 'm5-json', difficulty: 'Easy', category: 'Error',
    question: 'Which of the following is valid JSON?',
    options: ["{ 'name': 'Sara' }", '{ name: "Sara" }', '{ "name": "Sara", "age": 20 }', '{ "name": "Sara", }'], correctIndex: 2,
    explanation: 'JSON requires double-quoted keys/strings and prohibits trailing commas.'
  },
  {
    id: 'q5-7', moduleId: 'mod-5', topicId: 'm5-json', difficulty: 'Easy', category: 'Code',
    question: 'Which method converts a JSON string back into a JavaScript object?',
    options: ['JSON.stringify()', 'JSON.parse()', 'JSON.decode()', 'Object.fromJSON()'], correctIndex: 1,
    explanation: 'JSON.parse() converts valid JSON text into JS objects/arrays/primitives.'
  },
  {
    id: 'q5-8', moduleId: 'mod-5', topicId: 'm5-xhr', difficulty: 'Medium', category: 'Conceptual',
    question: 'In XMLHttpRequest, what does readyState === 4 indicate?',
    options: ['Request created', 'Headers sent', 'Loading partial bytes', 'Operation complete (DONE)'], correctIndex: 3,
    explanation: 'readyState 4 (DONE) means the full response has finished downloading.'
  },
  {
    id: 'q5-9', moduleId: 'mod-5', topicId: 'm5-fetch', difficulty: 'Hard', category: 'Error',
    question: 'What happens if a fetch() request receives an HTTP 404 response?',
    options: ['Promise immediately rejects into .catch()', 'Promise resolves with response.ok === false', 'Throws SyntaxError automatically', 'Retries 3 times'], correctIndex: 1,
    explanation: 'fetch() only rejects on network failures; HTTP 4xx/5xx resolve with response.ok set to false.'
  },
  {
    id: 'q5-10', moduleId: 'mod-5', topicId: 'm5-fetch', difficulty: 'Medium', category: 'Code',
    question: 'Why must you await response.json() after awaiting fetch(url)?',
    options: ['It returns a Promise while reading and parsing the response stream', 'It makes a second HTTP request', 'Syntax requirement only', 'It converts JSON to XML'], correctIndex: 0,
    explanation: 'Reading and parsing the HTTP body stream is asynchronous, so response.json() returns a Promise.'
  },
  {
    id: 'q5-11', moduleId: 'mod-5', topicId: 'm5-json', difficulty: 'Hard', category: 'Output',
    question: 'What does JSON.stringify({ a: 1, b: undefined, c: () => {} }) produce?',
    options: ['{"a":1,"b":null,"c":null}', '{"a":1}', 'Throws TypeError', '{"a":1,"b":"undefined"}'], correctIndex: 1,
    explanation: 'JSON.stringify silently omits object properties whose values are undefined or functions.'
  },

  // MODULE 6: ES6 FEATURES (11 unique questions)
  {
    id: 'q6-1', moduleId: 'mod-6', topicId: 'm6-template-literals', difficulty: 'Easy', category: 'Output',
    question: 'Which delimiters enable ${expression} interpolation in ES6 template literals?',
    options: ['Single quotes \' \'', 'Double quotes " "', 'Backticks ` `', 'Angle brackets < >'], correctIndex: 2,
    explanation: 'Only backtick (`) strings interpolate ${...} and support multiline text natively.'
  },
  {
    id: 'q6-2', moduleId: 'mod-6', topicId: 'm6-arrow-functions', difficulty: 'Medium', category: 'Output',
    question: 'What does const make = () => ({ id: 7 }); return when called?',
    options: ['undefined', '{ id: 7 }', '7', 'SyntaxError'], correctIndex: 1,
    explanation: 'Wrapping the object literal in parentheses tells JS it is an implicit return expression, not a function body.'
  },
  {
    id: 'q6-3', moduleId: 'mod-6', topicId: 'm6-classes', difficulty: 'Medium', category: 'Error',
    question: 'Inside an ES6 subclass constructor, what happens if you access `this` before calling `super()`?',
    options: ['Sets parent to null', 'Throws ReferenceError', 'Returns undefined', 'Works normally'], correctIndex: 1,
    explanation: 'Derived classes must call super() before accessing `this`, or a ReferenceError is thrown.'
  },
  {
    id: 'q6-4', moduleId: 'mod-6', topicId: 'm6-modules', difficulty: 'Easy', category: 'Conceptual',
    question: 'How do you import a default export named `formatDate` from `./utils.js`?',
    options: ['import { formatDate } from "./utils.js"', 'import formatDate from "./utils.js"', 'require("./utils.js")', 'export formatDate from "./utils.js"'], correctIndex: 1,
    explanation: 'Default exports are imported without curly braces and can be given any local name.'
  },
  {
    id: 'q6-5', moduleId: 'mod-6', topicId: 'm6-enhanced-object-literals', difficulty: 'Medium', category: 'Code',
    question: 'What does const key = "role"; const u = { [key]: "admin" }; produce?',
    options: ['{ key: "admin" }', '{ role: "admin" }', '{ "[key]": "admin" }', 'SyntaxError'], correctIndex: 1,
    explanation: 'Computed property names evaluate the expression inside [ ] to use as the object key.'
  },
  {
    id: 'q6-6', moduleId: 'mod-6', topicId: 'm6-object-destructuring', difficulty: 'Medium', category: 'Output',
    question: 'After const { name: userName = "Anon" } = { name: undefined }; what is userName?',
    options: ['undefined', '"Anon"', 'null', 'ReferenceError'], correctIndex: 1,
    explanation: 'Because name is undefined, the default value "Anon" is assigned to the renamed variable userName.'
  },
  {
    id: 'q6-7', moduleId: 'mod-6', topicId: 'm6-array-destructuring', difficulty: 'Easy', category: 'Code',
    question: 'Which ES6 line cleanly swaps variables a and b?',
    options: ['[a, b] = [b, a]', '{a, b} = {b, a}', 'swap(a, b)', 'a, b = b, a'], correctIndex: 0,
    explanation: 'Array destructuring swaps values in one expression with no temporary variable.'
  },
  {
    id: 'q6-8', moduleId: 'mod-6', topicId: 'm6-default-parameters', difficulty: 'Hard', category: 'Output',
    question: 'What does ((x = 10) => x)(null) return?',
    options: ['10', 'null', 'undefined', '0'], correctIndex: 1,
    explanation: 'ES6 default parameters trigger ONLY for undefined or omitted arguments — null is kept as null.'
  },
  {
    id: 'q6-9', moduleId: 'mod-6', topicId: 'm6-rest-parameters', difficulty: 'Medium', category: 'Conceptual',
    question: 'What data type does a rest parameter (...args) collect arguments into?',
    options: ['Arguments object', 'True Array', 'NodeList', 'Set'], correctIndex: 1,
    explanation: 'Rest parameters create a genuine Array supporting map(), filter(), reduce(), and more.'
  },
  {
    id: 'q6-10', moduleId: 'mod-6', topicId: 'm6-spread-operator', difficulty: 'Hard', category: 'Output',
    question: 'What is logged?',
    code: 'const orig = { a: 1, nested: { b: 2 } };\nconst copy = { ...orig };\ncopy.nested.b = 99;\nconsole.log(orig.nested.b);',
    options: ['2', '99', 'undefined', 'TypeError'], correctIndex: 1,
    explanation: 'Spread creates a SHALLOW copy, so nested objects still share the same reference — mutating copy.nested.b changes orig.nested.b too.'
  },
  {
    id: 'q6-11', moduleId: 'mod-6', topicId: 'm6-promises-callbacks', difficulty: 'Easy', category: 'Conceptual',
    question: 'What are the three possible states of a JavaScript Promise?',
    options: ['Start, Middle, End', 'Pending, Fulfilled, Rejected', 'Open, Loading, Closed', 'Queued, Running, Done'], correctIndex: 1,
    explanation: 'A Promise begins Pending and transitions once to either Fulfilled or Rejected.'
  }
];
