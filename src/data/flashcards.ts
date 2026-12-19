import { Flashcard } from '../types/course';

export const flashcards: Flashcard[] = [
  // Module 1
  { id: 'fc-1', moduleId: 'mod-1', category: 'Variables', front: 'Difference between let and const?', back: 'Both are block-scoped and cannot be redeclared in the same scope. let allows reassignment; const forbids reassignment (must be initialized at declaration), though objects/arrays it holds can still be mutated.' },
  { id: 'fc-2', moduleId: 'mod-1', category: 'Booleans', front: 'List all 8 falsy values in JavaScript.', back: 'false, 0, -0, 0n, "" (empty string), null, undefined, and NaN. Everything else (including [], {}, "0", "false") is truthy.' },
  { id: 'fc-3', moduleId: 'mod-1', category: 'Type Conversion', front: 'Why does "5" + 2 give "52" while "5" - 2 gives 3?', back: 'The + operator prefers string concatenation when either operand is a string. The - operator is strictly mathematical and coerces operands to numbers.' },
  { id: 'fc-4', moduleId: 'mod-1', category: 'Operators', front: 'Loose equality (==) vs Strict equality (===)?', back: '== performs implicit type coercion before comparing (5 == "5" is true). === checks both value AND type with no coercion (5 === "5" is false).' },
  { id: 'fc-5', moduleId: 'mod-1', category: 'Arrays', front: 'slice() vs splice()?', back: 'slice(start, end) is non-mutating and returns a shallow copy. splice(start, deleteCount, ...items) MUTATES the original array in place.' },
  { id: 'fc-6', moduleId: 'mod-1', category: 'Loops', front: 'for...of vs for...in?', back: 'for...of iterates over VALUES of iterables (arrays, strings, Sets, Maps). for...in iterates over enumerable property KEYS of objects.' },
  { id: 'fc-7', moduleId: 'mod-1', category: 'Scope', front: 'What is the Temporal Dead Zone (TDZ)?', back: 'The region between entering a block scope and the declaration line of a let/const variable where accessing it throws a ReferenceError.' },
  { id: 'fc-8', moduleId: 'mod-1', category: 'Functions', front: 'What is an IIFE?', back: 'Immediately Invoked Function Expression — a function executed immediately after definition to create an isolated private scope.', codeSnippet: '(function() {\n  const x = 1;\n})();' },

  // Module 2
  { id: 'fc-9', moduleId: 'mod-2', category: 'Errors', front: 'ReferenceError vs TypeError?', back: 'ReferenceError occurs when accessing an undeclared variable. TypeError occurs when performing an invalid operation on a value of the wrong type (e.g., null.foo).' },
  { id: 'fc-10', moduleId: 'mod-2', category: 'Exceptions', front: 'Does finally run if try has a return statement?', back: 'YES. The finally block always executes before control leaves the try...catch...finally block.' },
  { id: 'fc-11', moduleId: 'mod-2', category: 'Functions', front: 'What is a Higher-Order Function (HOF)?', back: 'A function that takes one or more functions as arguments and/or returns a function (e.g., map, filter, reduce, setTimeout).' },
  { id: 'fc-12', moduleId: 'mod-2', category: 'Closures', front: 'Define a closure in one sentence.', back: 'A closure is a function bundled together with references to its outer lexical scope, letting it keep accessing outer variables after the outer function has returned.' },
  { id: 'fc-13', moduleId: 'mod-2', category: 'Array Methods', front: 'forEach() vs map()?', back: 'forEach() executes side effects and returns undefined. map() transforms every element and returns a NEW chainable array of the same length.' },
  { id: 'fc-14', moduleId: 'mod-2', category: 'Array Methods', front: 'find() vs filter()?', back: 'find() stops early and returns the FIRST matching element (or undefined). filter() scans all items and returns a new array of ALL matches (or []).' },
  { id: 'fc-15', moduleId: 'mod-2', category: 'Array Methods', front: 'some() vs every() on empty array []?', back: '[].some(fn) returns false (no element matches). [].every(fn) returns true (vacuous truth: no element violates the rule).' },
  { id: 'fc-16', moduleId: 'mod-2', category: 'Array Methods', front: 'Why does [10, 2, 30].sort() fail numerically?', back: 'Without a comparator callback, sort() converts elements to strings and orders them alphabetically ("10" < "2" < "30"). Always use (a, b) => a - b for numbers.' },

  // Module 3
  { id: 'fc-17', moduleId: 'mod-3', category: 'DOM', front: 'window vs document?', back: 'window is the global browser tab object (timers, localStorage, location). document (window.document) is the loaded HTML page tree.' },
  { id: 'fc-18', moduleId: 'mod-3', category: 'Selectors', front: 'Static NodeList vs Live HTMLCollection?', back: 'querySelectorAll() returns a static NodeList (snapshot, supports forEach). getElementsByClassName/TagName return a live HTMLCollection (auto-updates, lacks forEach).' },
  { id: 'fc-19', moduleId: 'mod-3', category: 'Nodes', front: 'childNodes vs children?', back: 'childNodes includes ALL Node types (elements, whitespace text nodes, comments). children includes ONLY HTML Element nodes.' },
  { id: 'fc-20', moduleId: 'mod-3', category: 'Values', front: 'textContent vs innerText vs innerHTML?', back: 'textContent: fast, XSS-safe plain text. innerText: CSS-aware rendered text. innerHTML: parses HTML markup (XSS risk with untrusted input).' },
  { id: 'fc-21', moduleId: 'mod-3', category: 'Insertion', front: 'append() vs appendChild()?', back: 'append() accepts multiple Nodes or strings and returns undefined. appendChild() accepts strictly ONE Node and returns that Node.' },
  { id: 'fc-22', moduleId: 'mod-3', category: 'Traversal', front: 'parentElement vs closest(selector)?', back: 'parentElement moves up one level only. closest(selector) checks the element itself and climbs ancestors until the first CSS selector match.' },

  // Module 4
  { id: 'fc-23', moduleId: 'mod-4', category: 'Events', front: 'DOMContentLoaded vs window load?', back: 'DOMContentLoaded fires when HTML parsing finishes and the DOM tree is ready. load waits for ALL images, stylesheets, and assets to finish loading.' },
  { id: 'fc-24', moduleId: 'mod-4', category: 'Event Object', front: 'e.target vs e.currentTarget?', back: 'e.target is the deepest element that triggered the event. e.currentTarget is the element to which the currently running listener is attached.' },
  { id: 'fc-25', moduleId: 'mod-4', category: 'Propagation', front: 'What are the 3 phases of event flow?', back: '1. Capturing (window down to target), 2. Target (on the target element), 3. Bubbling (target back up to window — default phase).' },
  { id: 'fc-26', moduleId: 'mod-4', category: 'Methods', front: 'preventDefault() vs stopPropagation()?', back: 'preventDefault() cancels the browser’s native behavior (e.g., form reload). stopPropagation() stops the event from traveling further up/down the DOM tree.' },
  { id: 'fc-27', moduleId: 'mod-4', category: 'Storage', front: 'localStorage vs Cookies?', back: 'localStorage holds ~5MB permanently, client-side only, strings only. Cookies hold ~4KB, expire, support HttpOnly/Secure/SameSite, and auto-send with HTTP requests.' },
  { id: 'fc-28', moduleId: 'mod-4', category: 'Delegation', front: 'Why use Event Delegation?', back: 'One ancestor listener handles many child elements (saving memory) and automatically works for elements added dynamically later.' },

  // Module 5
  { id: 'fc-29', moduleId: 'mod-5', category: 'HTTP', front: 'HTTP 401 vs HTTP 403?', back: '401 Unauthorized = user is not authenticated (must log in). 403 Forbidden = user is authenticated but lacks permission.' },
  { id: 'fc-30', moduleId: 'mod-5', category: 'REST', front: 'PUT vs PATCH in REST APIs?', back: 'PUT replaces the entire target resource. PATCH applies a partial update to only the specified fields.' },
  { id: 'fc-31', moduleId: 'mod-5', category: 'JSON', front: 'Four strict rules of JSON syntax?', back: '1. Double quotes only for keys & strings. 2. No trailing commas. 3. No comments. 4. No functions or undefined values.' },
  { id: 'fc-32', moduleId: 'mod-5', category: 'Fetch', front: 'Does fetch() reject on HTTP 404 or 500?', back: 'NO. fetch() only rejects on network failures. Always check if (!response.ok) throw new Error(...) before parsing JSON.' },

  // Module 6
  { id: 'fc-33', moduleId: 'mod-6', category: 'ES6', front: 'Rest parameter vs Spread operator?', back: 'Rest (...args) GATHERS trailing items into a true Array (parameter list / destructuring left). Spread (...arr) EXPANDS an iterable into separate items (call site / literal).' },
  { id: 'fc-34', moduleId: 'mod-6', category: 'ES6', front: 'Named export vs Default export?', back: 'A module can have multiple named exports (imported inside { exactName }) and at most ONE default export (imported without braces under any name).' },
  { id: 'fc-35', moduleId: 'mod-6', category: 'ES6', front: 'Does { ...obj } make a deep copy?', back: 'NO. Spread makes a SHALLOW copy only — nested objects still share memory references. Use structuredClone() for deep copies.' },
  { id: 'fc-36', moduleId: 'mod-6', category: 'Promises', front: 'What are the 3 states of a Promise?', back: 'Pending (in progress), Fulfilled (resolved with a value), and Rejected (failed with an error reason). Once settled, it never changes.' }
];
