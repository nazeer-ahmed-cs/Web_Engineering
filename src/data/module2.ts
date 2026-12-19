import { Topic } from '../types/course';

export const module2Topics: Topic[] = [
  {
    id: 'm2-errors-types',
    moduleId: 'mod-2',
    order: 1,
    title: 'Errors and Their Types',
    summary: 'SyntaxError, ReferenceError, TypeError, RangeError, and runtime vs logical bugs.',
    estimatedMinutes: 9,
    objectives: [
      'Classify JavaScript errors into SyntaxError, ReferenceError, TypeError, and RangeError.',
      'Distinguish syntax, runtime, and logical errors.'
    ],
    explanation:
      'When something goes wrong in JavaScript, the engine creates an Error object containing a name, message, and stack trace. Understanding error types helps you debug rapidly and handle expected failures cleanly in exams and real apps.',
    definitions: [
      { term: 'SyntaxError', definition: 'Raised during parsing when code violates JavaScript grammar rules (e.g., missing bracket or parenthesis).' },
      { term: 'ReferenceError', definition: 'Raised when accessing a variable that does not exist or is in the Temporal Dead Zone.' },
      { term: 'TypeError', definition: 'Raised when a value is not of the expected type (e.g., calling a number as a function or reading property of null).' },
      { term: 'RangeError', definition: 'Raised when a numeric value falls outside the permitted range (e.g., new Array(-1) or infinite recursion stack overflow).' }
    ],
    syntax: `// Creating a custom error
const err = new Error("Invalid input");
console.log(err.name, err.message);`,
    codeExample: `// Demonstrating built-in error types safely
const demos = [
  () => { console.log(notDefinedVar); },
  () => { const n = 42; n(); },
  () => { new Array(-5); }
];

for (const fn of demos) {
  try {
    fn();
  } catch (err) {
    console.log(err.name + ":", err.message);
  }
}`,
    codeExplanation: [
      'First callback accesses an undeclared variable → ReferenceError.',
      'Second callback calls a number as a function → TypeError.',
      'Third callback creates an array with negative length → RangeError.'
    ],
    expectedOutput: `ReferenceError: notDefinedVar is not defined
TypeError: n is not a function
RangeError: Invalid array length`,
    realWorldExample:
      'Reading user.profile.email when a backend returns null throws a TypeError — checking error types in logs pinpoints the exact root cause instantly.',
    commonMistakes: [
      'Confusing ReferenceError (variable does not exist) with TypeError (variable exists, wrong operation/type).',
      'Forgetting that logical errors throw NO exception at all — they produce wrong outputs silently.'
    ],
    examQuestions: [
      {
        question: 'Identify the error type produced by: null.toUpperCase() vs console.log(age) where age was never declared.',
        answer: 'null.toUpperCase() throws a TypeError (cannot read properties of null). console.log(age) throws a ReferenceError (age is not defined).'
      }
    ],
    quickRevision: [
      'SyntaxError = bad grammar.',
      'ReferenceError = missing identifier.',
      'TypeError = wrong data type operation.',
      'RangeError = value outside allowed range.'
    ],
    practiceQuiz: [
      {
        question: 'Which error is thrown by const arr = new Array(-1);?',
        options: ['SyntaxError', 'ReferenceError', 'TypeError', 'RangeError'],
        correctIndex: 3,
        explanation: 'Array length must be a non-negative integer; passing -1 throws a RangeError.'
      },
      {
        question: 'What error occurs when you reassign a const variable?',
        options: ['SyntaxError', 'TypeError', 'ReferenceError', 'RangeError'],
        correctIndex: 1,
        explanation: 'Reassigning a const binding throws a TypeError at runtime.'
      }
    ]
  },
  {
    id: 'm2-exception-handling',
    moduleId: 'mod-2',
    order: 2,
    title: 'Exception Handling',
    summary: 'Handling runtime failures gracefully using try, catch, finally, and throw.',
    estimatedMinutes: 9,
    objectives: [
      'Protect risky code inside try...catch blocks.',
      'Use finally for guaranteed cleanup.',
      'Throw custom errors with descriptive messages.'
    ],
    explanation:
      'An unhandled exception immediately crashes execution of the current script. Exception handling wraps risky operations inside try { ... }. If an error occurs, control jumps straight to catch (error) { ... } so the app can recover or show a friendly message. The optional finally { ... } block always runs afterward, whether an error occurred or not.',
    definitions: [
      { term: 'try Block', definition: 'Contains code that might throw a runtime exception.' },
      { term: 'catch Block', definition: 'Receives the thrown error object and defines recovery logic.' },
      { term: 'finally Block', definition: 'Executes unconditionally after try/catch (used for cleanup such as hiding loaders).' },
      { term: 'throw', definition: 'Statement used to manually generate an exception.' }
    ],
    syntax: `try {
  // risky code
} catch (error) {
  // handle error
} finally {
  // always runs
}`,
    codeExample: `function divide(a, b) {
  if (b === 0) {
    throw new Error("Division by zero is not allowed");
  }
  return a / b;
}

try {
  console.log("Result 1:", divide(10, 2));
  console.log("Result 2:", divide(10, 0));
} catch (err) {
  console.log("Caught error:", err.message);
} finally {
  console.log("Cleanup completed.");
}`,
    codeExplanation: [
      'divide(10, 2) succeeds and prints 5.',
      'divide(10, 0) throws a custom Error object.',
      'Execution jumps directly to catch, logging the error message.',
      'finally runs unconditionally afterward.'
    ],
    expectedOutput: `Result 1: 5
Caught error: Division by zero is not allowed
Cleanup completed.`,
    realWorldExample:
      'Parsing untrusted JSON with JSON.parse() or handling failed network fetches so the app displays a helpful alert instead of freezing.',
    commonMistakes: [
      'Using empty catch blocks (swallowing errors silently), which makes bugs impossible to trace.',
      'Expecting try...catch to catch SyntaxError in the same script — syntax errors fail before execution begins.'
    ],
    examQuestions: [
      {
        question: 'Does the finally block execute even if there is a return statement inside try?',
        answer: 'Yes! The finally block always executes before control leaves the try...catch...finally construct.'
      }
    ],
    quickRevision: [
      'try = risky code, catch = error recovery, finally = guaranteed cleanup.',
      'throw new Error("msg") raises custom exceptions.',
      'try...catch handles runtime errors, not parse-time syntax errors.'
    ],
    practiceQuiz: [
      {
        question: 'Which block always executes regardless of whether an error was thrown?',
        options: ['try', 'catch', 'finally', 'throw'],
        correctIndex: 2,
        explanation: 'The finally block runs unconditionally after try and (if triggered) catch finish.'
      }
    ]
  },
  {
    id: 'm2-hof',
    moduleId: 'mod-2',
    order: 3,
    title: 'Higher-Order Functions',
    summary: 'Functions that accept other functions as arguments or return functions as results.',
    estimatedMinutes: 10,
    objectives: [
      'Define higher-order functions (HOFs) and explain why first-class functions enable them.',
      'Build functions that take callbacks and functions that return new functions.'
    ],
    explanation:
      'In JavaScript, functions are first-class citizens — they can be stored in variables, passed as arguments, and returned from other functions. A Higher-Order Function (HOF) is any function that does at least one of these: (1) takes another function as an argument, or (2) returns a function as its result. Built-in methods like map(), filter(), reduce(), and addEventListener() are all HOFs.',
    definitions: [
      { term: 'Higher-Order Function', definition: 'A function that accepts a function as a parameter and/or returns a function.' },
      { term: 'First-Class Function', definition: 'Language property treating functions just like any other value (numbers, strings, objects).' }
    ],
    syntax: `// Taking a function
function repeat(times, action) {
  for (let i = 0; i < times; i++) action(i);
}

// Returning a function
const multiplier = factor => num => num * factor;`,
    codeExample: `// 1. Accepting a callback
function applyOperation(a, b, operation) {
  return operation(a, b);
}
console.log("Add:", applyOperation(6, 4, (x, y) => x + y));
console.log("Multiply:", applyOperation(6, 4, (x, y) => x * y));

// 2. Returning a function
function createMultiplier(factor) {
  return function(number) {
    return number * factor;
  };
}
const double = createMultiplier(2);
const triple = createMultiplier(3);
console.log("Double 7:", double(7));
console.log("Triple 7:", triple(7));`,
    codeExplanation: [
      'applyOperation delegates the math rule to whichever callback function is passed in.',
      'createMultiplier acts as a function factory, returning customized multiplier functions.',
      'double and triple remember their respective factor values via closure.'
    ],
    expectedOutput: `Add: 10
Multiply: 24
Double 7: 14
Triple 7: 21`,
    realWorldExample:
      'Express.js middleware, React event handlers, and array pipelines (filter -> map -> reduce) rely heavily on higher-order functions.',
    commonMistakes: [
      'Calling the callback immediately (`fn(callback())`) instead of passing the reference (`fn(callback)`).'
    ],
    examQuestions: [
      {
        question: 'Give two examples of built-in higher-order functions in JavaScript and explain why they qualify.',
        answer: 'Array.prototype.map() and setTimeout() both qualify because they accept a callback function as an argument.'
      }
    ],
    quickRevision: [
      'HOF = takes a function OR returns a function.',
      'Pass function references without (), unless you want immediate execution.',
      'map, filter, reduce, forEach, and addEventListener are HOFs.'
    ],
    practiceQuiz: [
      {
        question: 'Which makes a function a Higher-Order Function?',
        options: ['Using loops', 'Taking or returning a function', 'Having async/await', 'Having 3+ parameters'],
        correctIndex: 1,
        explanation: 'A Higher-Order Function accepts a function as an argument and/or returns a function.'
      }
    ]
  },
  {
    id: 'm2-closures',
    moduleId: 'mod-2',
    order: 4,
    title: 'Closures',
    summary: 'How inner functions remember their outer lexical environment even after returning.',
    estimatedMinutes: 11,
    objectives: [
      'Explain how closures work using lexical scope.',
      'Use closures to implement private variables and function factories.',
      'Avoid classic closure-in-a-loop pitfalls with let.'
    ],
    explanation:
      'A closure is formed when an inner function remembers and continues to access variables from its outer (enclosing) function even after the outer function has finished executing. Closures give JavaScript private state, data encapsulation, and stateful callbacks.',
    analogy:
      'When an inner function leaves its parent function, it carries a backpack containing references to the outer variables it needs. Even after the parent returns, the backpack stays alive.',
    definitions: [
      { term: 'Closure', definition: 'The combination of a function bundled together with references to its surrounding lexical environment.' },
      { term: 'Private State', definition: 'Data hidden inside a closure that can only be read or changed via returned helper functions.' }
    ],
    syntax: `function makeCounter() {
  let count = 0;
  return () => ++count;
}`,
    codeExample: `function createCounter() {
  let count = 0; // private variable
  return {
    increment() { return ++count; },
    decrement() { return --count; },
    getValue() { return count; }
  };
}

const counter = createCounter();
console.log("Inc:", counter.increment());
console.log("Inc:", counter.increment());
console.log("Dec:", counter.decrement());
console.log("Direct count access:", counter.count); // undefined!`,
    codeExplanation: [
      'createCounter() finishes executing on line 10, yet count stays alive inside memory.',
      'increment, decrement, and getValue all share the same closed-over count variable.',
      'Line 14 prints undefined because count cannot be mutated directly from outside.'
    ],
    expectedOutput: `Inc: 1
Inc: 2
Dec: 1
Direct count access: undefined`,
    realWorldExample:
      'Debounce/throttle timers, memoization caches, bank-account balance encapsulation, and React hooks rely on closures.',
    commonMistakes: [
      'Using var inside a for loop with setTimeout — every callback shares one i and prints the final value. Use let to create a fresh binding per iteration.'
    ],
    examQuestions: [
      {
        question: 'Explain why for (var i = 0; i < 3; i++) setTimeout(() => console.log(i), 0) prints 3, 3, 3 instead of 0, 1, 2.',
        answer: 'var is function-scoped, so all three closures share the single variable i, which equals 3 when the callbacks run. Using let creates a new block-scoped i for each iteration, printing 0, 1, 2.'
      }
    ],
    quickRevision: [
      'Closure = function + its remembered outer lexical scope.',
      'Enables private state without exposing variables globally.',
      'Use let inside loops to capture distinct iteration values.'
    ],
    practiceQuiz: [
      {
        question: 'What is printed by: for (let i = 0; i < 3; i++) { setTimeout(() => console.log(i), 0); }?',
        options: ['3, 3, 3', '0, 1, 2', '2, 2, 2', '0, 0, 0'],
        correctIndex: 1,
        explanation: 'let creates a fresh lexical binding for each loop iteration, so each closure logs its own value: 0, 1, 2.'
      }
    ]
  },
  {
    id: 'm2-iterators',
    moduleId: 'mod-2',
    order: 5,
    title: 'Iterators',
    summary: 'Understanding the iterator protocol, next() method, and built-in iterables.',
    estimatedMinutes: 8,
    objectives: [
      'Define the JavaScript iterator protocol ({ value, done }).',
      'Retrieve an iterator using Symbol.iterator and step through values manually.'
    ],
    explanation:
      'An iterator is an object that exposes a next() method returning an object of the shape { value, done }. Calling next() advances through a sequence one item at a time until done becomes true. Arrays, strings, Maps, and Sets are built-in iterables that power for...of loops and the spread operator.',
    definitions: [
      { term: 'Iterator Protocol', definition: 'Contract requiring a next() method returning { value: any, done: boolean }.' },
      { term: 'Iterable', definition: 'Any object implementing [Symbol.iterator]() that returns an iterator.' }
    ],
    syntax: `const it = arr[Symbol.iterator]();
it.next(); // { value: first, done: false }`,
    codeExample: `const subjects = ["JS", "DOM", "ES6"];
const iterator = subjects[Symbol.iterator]();

console.log(iterator.next());
console.log(iterator.next());
console.log(iterator.next());
console.log(iterator.next());`,
    codeExplanation: [
      'Line 2 obtains the array’s built-in iterator via Symbol.iterator.',
      'Each next() call returns the next item with done: false.',
      'After the last element, next() returns { value: undefined, done: true }.'
    ],
    expectedOutput: `{ value: 'JS', done: false }
{ value: 'DOM', done: false }
{ value: 'ES6', done: false }
{ value: undefined, done: true }`,
    realWorldExample:
      'Lazy data streams, paginated database cursors, and custom for...of data structures.',
    commonMistakes: [
      'Expecting plain objects ({ a: 1 }) to be iterable — they lack Symbol.iterator by default.'
    ],
    examQuestions: [
      {
        question: 'What object shape must an iterator’s next() method return?',
        answer: 'An object with two properties: value (the current element or undefined when finished) and done (a boolean indicating whether iteration has completed).'
      }
    ],
    quickRevision: [
      'Iterators expose next() returning { value, done }.',
      'Arrays, strings, Maps, and Sets implement Symbol.iterator.',
      'for...of consumes iterators automatically under the hood.'
    ],
    practiceQuiz: [
      {
        question: 'Which property indicates an iterator has no more elements left?',
        options: ['finished: true', 'end: true', 'done: true', 'complete: true'],
        correctIndex: 2,
        explanation: 'The iterator protocol specifies { value, done }, with done: true marking exhaustion.'
      }
    ]
  },
  // Array Methods — each with FULL 10-point breakdown!
  {
    id: 'm2-foreach',
    moduleId: 'mod-2',
    order: 6,
    title: 'forEach()',
    summary: 'Execute a side-effect callback once for every element in an array.',
    estimatedMinutes: 8,
    objectives: [
      'Use forEach() with (element, index, array) parameters.',
      'Understand why forEach() always returns undefined and cannot be chained.'
    ],
    explanation:
      'forEach() executes a provided callback function once for each element in an array, in ascending index order. It is strictly intended for side effects like logging, updating totals, or modifying the DOM — it never returns a new array (its return value is always undefined).',
    definitions: [
      { term: 'Side Effect', definition: 'An action that interacts with state outside the callback, such as printing to the console or appending to the DOM.' }
    ],
    syntax: `array.forEach((element, index, array) => {
  // side effect
});`,
    codeExample: `const scores = [70, 85, 90];
let total = 0;

scores.forEach((score, index) => {
  total += score;
  console.log("Student " + (index + 1) + ": " + score);
});

console.log("Total:", total);`,
    codeExplanation: [
      'Callback executes once for each score (70, 85, 90) along with its index.',
      'total accumulates the running sum outside the callback.',
      'forEach itself returns undefined.'
    ],
    expectedOutput: `Student 1: 70
Student 2: 85
Student 3: 90
Total: 245`,
    realWorldExample:
      'Attaching click event listeners to every button matched by document.querySelectorAll(".btn").',
    commonMistakes: [
      'Writing const doubled = nums.forEach(n => n * 2); — doubled will be undefined! Use map() when you need a new array.',
      'Trying to stop forEach() early with break or return — return only skips the current callback pass, and break throws a SyntaxError.'
    ],
    examQuestions: [
      {
        question: 'Compare forEach() and map().',
        answer: 'forEach() runs side effects and always returns undefined (not chainable). map() transforms every element and returns a brand-new array of the same length (chainable).'
      }
    ],
    quickRevision: [
      'forEach() returns undefined.',
      'Cannot use break or continue inside forEach().',
      'Use for side effects; use map() for transformations.'
    ],
    arrayMethodDetail: {
      inputArray: '[70, 85, 90]',
      stepByStep: [
        'Pass 1 (index 0): score = 70 → total becomes 70, logs "Student 1: 70".',
        'Pass 2 (index 1): score = 85 → total becomes 155, logs "Student 2: 85".',
        'Pass 3 (index 2): score = 90 → total becomes 245, logs "Student 3: 90".',
        'Loop completes and returns undefined.'
      ],
      output: 'Return value: undefined (side effect prints 3 lines & total = 245)',
      whenToUse: 'When you want to perform an action for every element (logging, DOM updates, attaching listeners) and do not need a returned array.',
      commonMistake: 'Expecting forEach() to return a transformed array or trying to break out of it early.',
      comparison: 'Unlike map(), forEach() returns undefined. Unlike for...of, forEach() does not support break, continue, or await properly.'
    },
    practiceQuiz: [
      {
        question: 'What does [1, 2, 3].forEach(x => x * 2) return?',
        options: ['[2, 4, 6]', '[1, 2, 3]', 'undefined', '6'],
        correctIndex: 2,
        explanation: 'forEach() always returns undefined regardless of what its callback returns.'
      }
    ]
  },
  {
    id: 'm2-map',
    moduleId: 'mod-2',
    order: 7,
    title: 'map()',
    summary: 'Transform every element into a brand-new array of the exact same length.',
    estimatedMinutes: 8,
    objectives: [
      'Transform arrays non-mutatingly using map().',
      'Always return a value from the map() callback.'
    ],
    explanation:
      'map() creates a new array by calling a transformation function on every element of the original array and storing each returned result. The original array is never modified, and the resulting array always has the same length as the input.',
    definitions: [
      { term: '1-to-1 Transformation', definition: 'Every input element maps to exactly one output element in the new array.' }
    ],
    syntax: `const newArray = array.map((element, index, array) => {
  return transformedElement;
});`,
    codeExample: `const prices = [100, 200, 300];
const withTax = prices.map(price => price * 1.1);

console.log("Original:", prices);
console.log("With 10% tax:", withTax);`,
    codeExplanation: [
      'Callback receives each price and returns price * 1.1.',
      'map collects the returned numbers into a brand-new array.',
      'The original prices array remains untouched.'
    ],
    expectedOutput: `Original: [ 100, 200, 300 ]
With 10% tax: [ 110, 220, 330 ]`,
    realWorldExample:
      'Converting raw API JSON objects into UI cards or React JSX elements, or extracting just usernames from a list of user records.',
    commonMistakes: [
      'Forgetting return when using curly braces { } in an arrow function, producing [undefined, undefined, ...].',
      'Using map() purely for console.log() side effects instead of forEach().'
    ],
    examQuestions: [
      {
        question: 'Does map() mutate the original array? What is the length of its returned array?',
        answer: 'No, map() is non-mutating and always returns a new array with the exact same length as the input array.'
      }
    ],
    quickRevision: [
      'Returns a new array of the SAME length.',
      'Does not mutate the original array.',
      'Always return a value from the callback.'
    ],
    arrayMethodDetail: {
      inputArray: '[100, 200, 300]',
      stepByStep: [
        'Pass 1: 100 → 100 * 1.1 = 110 → result [110]',
        'Pass 2: 200 → 200 * 1.1 = 220 → result [110, 220]',
        'Pass 3: 300 → 300 * 1.1 = 330 → result [110, 220, 330]',
        'Returns new array [110, 220, 330]; input unchanged.'
      ],
      output: '[110, 220, 330]',
      whenToUse: 'When converting every element in an array into a new shape or value while keeping the same element count.',
      commonMistake: 'Using curly braces without return, creating an array filled with undefined.',
      comparison: 'Unlike forEach(), map() returns a new chainable array. Unlike filter(), map() never removes elements.'
    },
    practiceQuiz: [
      {
        question: 'What is the output of [1, 2, 3].map(n => { n * 2; })?',
        options: ['[2, 4, 6]', '[1, 2, 3]', '[undefined, undefined, undefined]', 'undefined'],
        correctIndex: 2,
        explanation: 'Using curly braces without an explicit return causes the callback to return undefined for every element.'
      }
    ]
  },
  {
    id: 'm2-filter',
    moduleId: 'mod-2',
    order: 8,
    title: 'filter()',
    summary: 'Keep only elements matching a boolean predicate condition in a new array.',
    estimatedMinutes: 8,
    objectives: [
      'Create subsets of arrays using predicate callbacks.',
      'Chain filter() with map() for expressive data pipelines.'
    ],
    explanation:
      'filter() tests every element against a predicate function (a callback returning truthy or falsy). Elements that pass are included in a brand-new array; elements that fail are omitted. If nothing matches, filter() returns an empty array [].',
    definitions: [
      { term: 'Predicate', definition: 'A function returning true or false to decide whether an item matches a condition.' }
    ],
    syntax: `const filtered = array.filter((element, index, array) => {
  return condition;
});`,
    codeExample: `const marks = [42, 78, 35, 91, 60];
const passed = marks.filter(m => m >= 50);

console.log("Passed:", passed);
console.log("Original:", marks);`,
    codeExplanation: [
      'Each mark is tested against m >= 50.',
      '42 and 35 fail and are excluded; 78, 91, and 60 pass.',
      'Returns a new array [78, 91, 60] without mutating marks.'
    ],
    expectedOutput: `Passed: [ 78, 91, 60 ]
Original: [ 42, 78, 35, 91, 60 ]`,
    realWorldExample:
      'Live search bars, category filter buttons, removing a deleted item from a todo list (`todos.filter(t => t.id !== id)`).',
    commonMistakes: [
      'Expecting filter() to transform values — filter() only keeps or removes original elements; chain .map() to transform them.'
    ],
    examQuestions: [
      {
        question: 'What does filter() return when zero elements satisfy the condition?',
        answer: 'It returns an empty array [], never null or undefined.'
      }
    ],
    quickRevision: [
      'Returns a NEW array containing only matching elements.',
      'Length is between 0 and original length.',
      'Returns [] if nothing matches.'
    ],
    arrayMethodDetail: {
      inputArray: '[42, 78, 35, 91, 60]',
      stepByStep: [
        '42 >= 50 → false (skip)',
        '78 >= 50 → true (keep → [78])',
        '35 >= 50 → false (skip)',
        '91 >= 50 → true (keep → [78, 91])',
        '60 >= 50 → true (keep → [78, 91, 60])'
      ],
      output: '[78, 91, 60]',
      whenToUse: 'When you want all elements matching a rule (multiple results) or want to remove items immutably.',
      commonMistake: 'Returning transformed values inside filter() — filter() treats any truthy return as "keep original item".',
      comparison: 'Unlike find() (returns only the FIRST match), filter() checks every element and returns ALL matches in an array.'
    },
    practiceQuiz: [
      {
        question: 'What does [1, 2, 3].filter(n => n > 10) return?',
        options: ['undefined', 'null', '[]', 'false'],
        correctIndex: 2,
        explanation: 'filter() always returns an array — an empty array [] when no elements match.'
      }
    ]
  },
  {
    id: 'm2-find',
    moduleId: 'mod-2',
    order: 9,
    title: 'find()',
    summary: 'Return the first single element matching a predicate, or undefined.',
    estimatedMinutes: 7,
    objectives: [
      'Locate the first matching element efficiently with short-circuiting.',
      'Handle the undefined return value when no element matches.'
    ],
    explanation:
      'find() searches an array from index 0 and immediately stops and returns the FIRST element that satisfies the callback condition. If no element matches, it returns undefined.',
    definitions: [
      { term: 'Short-Circuit Search', definition: 'Stops iterating the moment the first matching element is found.' }
    ],
    syntax: `const item = array.find((element, index, array) => condition);`,
    codeExample: `const students = [
  { id: 101, name: "Ali", gpa: 3.1 },
  { id: 102, name: "Hira", gpa: 3.8 },
  { id: 103, name: "Omar", gpa: 3.9 }
];

const topStudent = students.find(s => s.gpa >= 3.5);
console.log("First high GPA:", topStudent);
console.log("Missing id:", students.find(s => s.id === 999));`,
    codeExplanation: [
      'Ali (3.1) fails; Hira (3.8) passes and is returned immediately — Omar is never checked.',
      'Searching for id 999 finds nothing and returns undefined.'
    ],
    expectedOutput: `First high GPA: { id: 102, name: 'Hira', gpa: 3.8 }
Missing id: undefined`,
    realWorldExample:
      'Looking up a single product by its unique ID in a shopping catalog or selecting a user record from a loaded list.',
    commonMistakes: [
      'Treating the result of find() as an array and calling .map() on it, or not guarding against undefined.'
    ],
    examQuestions: [
      {
        question: 'Compare find() and filter() when 3 elements match a condition.',
        answer: 'find() stops at the first matching element and returns that element directly. filter() scans the entire array and returns a new array containing all 3 matching elements.'
      }
    ],
    quickRevision: [
      'Returns the FIRST matching element (not an array).',
      'Stops early once found.',
      'Returns undefined if nothing matches.'
    ],
    arrayMethodDetail: {
      inputArray: '[{id:101,gpa:3.1}, {id:102,gpa:3.8}, {id:103,gpa:3.9}]',
      stepByStep: [
        'Index 0 (Ali, 3.1 >= 3.5): false → continue',
        'Index 1 (Hira, 3.8 >= 3.5): true → STOP and return Hira object',
        'Index 2 (Omar) is never evaluated.'
      ],
      output: "{ id: 102, name: 'Hira', gpa: 3.8 }",
      whenToUse: 'When searching for ONE specific record (e.g., by unique ID) and you want the item itself.',
      commonMistake: 'Accessing .name on the result without checking if find() returned undefined.',
      comparison: 'Unlike filter() (returns array of all matches), find() returns one item or undefined. Unlike findIndex(), find() returns the value rather than its position.'
    },
    practiceQuiz: [
      {
        question: 'What does [5, 12, 8, 130].find(n => n > 1000) return?',
        options: ['-1', '[]', 'undefined', 'null'],
        correctIndex: 2,
        explanation: 'find() returns undefined when no element satisfies the condition (findIndex returns -1).'
      }
    ]
  },
  {
    id: 'm2-findindex',
    moduleId: 'mod-2',
    order: 10,
    title: 'findIndex()',
    summary: 'Return the index of the first matching element, or -1 if not found.',
    estimatedMinutes: 7,
    objectives: [
      'Find element positions using custom predicate callbacks.',
      'Check index !== -1 before using the returned index with splice() or indexing.'
    ],
    explanation:
      'findIndex() works just like find(), except it returns the zero-based INDEX of the first element passing the test instead of the element itself. If no element matches, it returns -1.',
    definitions: [
      { term: 'Sentinel -1', definition: 'Standard numeric return value meaning "not found", since valid indices start at 0.' }
    ],
    syntax: `const idx = array.findIndex((element, index, array) => condition);`,
    codeExample: `const nums = [12, 25, 38, 41];
const idx = nums.findIndex(n => n > 30);
const missing = nums.findIndex(n => n > 100);

console.log("First > 30 index:", idx, "value:", nums[idx]);
console.log("Missing index:", missing);`,
    codeExplanation: [
      '12 and 25 fail; 38 passes at index 2 and returns 2 immediately.',
      'No element exceeds 100, so missing is -1.'
    ],
    expectedOutput: `First > 30 index: 2 value: 38
Missing index: -1`,
    realWorldExample:
      'Finding which index to update or splice out in an array of objects by ID.',
    commonMistakes: [
      'Using if (idx) instead of if (idx !== -1) — index 0 is falsy and would be wrongly treated as "not found"!'
    ],
    examQuestions: [
      {
        question: 'Compare indexOf() and findIndex().',
        answer: 'indexOf(val) searches by strict equality (===) for primitive values or exact references. findIndex(fn) accepts a callback predicate, making it ideal for searching arrays of objects or complex conditions.'
      }
    ],
    quickRevision: [
      'Returns first matching index (0-based), or -1.',
      'Always test idx !== -1 (never if (idx)).',
      'Prefer over indexOf() when searching objects.'
    ],
    arrayMethodDetail: {
      inputArray: '[12, 25, 38, 41]',
      stepByStep: [
        'Index 0 (12 > 30): false',
        'Index 1 (25 > 30): false',
        'Index 2 (38 > 30): true → STOP and return 2'
      ],
      output: '2 (and -1 when no match exists)',
      whenToUse: 'When you need the numeric position of an object/condition match (e.g., to splice or replace it).',
      commonMistake: 'Writing if (idx) instead of if (idx !== -1), which fails when the match is at index 0.',
      comparison: 'Unlike find() (returns element or undefined), findIndex() returns numeric index or -1.'
    },
    practiceQuiz: [
      {
        question: 'What does [10, 20, 30].findIndex(n => n === 99) return?',
        options: ['undefined', 'null', '-1', 'false'],
        correctIndex: 2,
        explanation: 'findIndex() returns -1 when no element satisfies the testing function.'
      }
    ]
  },
  {
    id: 'm2-reduce',
    moduleId: 'mod-2',
    order: 11,
    title: 'reduce()',
    summary: 'Fold an entire array down into a single accumulated value (number, object, or array).',
    estimatedMinutes: 11,
    objectives: [
      'Trace accumulator and currentValue across every step of reduce().',
      'Always provide an explicit initialValue for safety and clarity.'
    ],
    explanation:
      'reduce() executes a reducer callback on every element of the array, passing the running result (accumulator) from each step into the next, ultimately producing a single final value. That value can be a sum, maximum, object frequency map, flattened array, or string.',
    definitions: [
      { term: 'Accumulator (acc)', definition: 'The running value carried forward from the previous iteration.' },
      { term: 'Initial Value', definition: 'The starting value for the accumulator on the first iteration (second argument to reduce()).' }
    ],
    syntax: `const result = array.reduce((acc, current, index, array) => {
  return updatedAcc;
}, initialValue);`,
    codeExample: `const numbers = [10, 20, 30, 40];
const sum = numbers.reduce((acc, num) => acc + num, 0);
console.log("Sum:", sum);

// Frequency count object
const votes = ["JS", "CSS", "JS", "HTML", "JS"];
const tally = votes.reduce((acc, item) => {
  acc[item] = (acc[item] || 0) + 1;
  return acc;
}, {});
console.log("Tally:", tally);`,
    codeExplanation: [
      'First reduce starts with acc = 0 and adds each element: 0+10 → 10+20 → 30+30 → 60+40 = 100.',
      'Second reduce starts with {} and counts how many times each string appears.'
    ],
    expectedOutput: `Sum: 100
Tally: { JS: 3, CSS: 1, HTML: 1 }`,
    realWorldExample:
      'Calculating total cart price, grouping transactions by category, or computing student GPA sums.',
    commonMistakes: [
      'Forgetting to return acc from the callback — acc becomes undefined on the next pass!',
      'Calling reduce() on an empty array without an initialValue (throws a TypeError).'
    ],
    examQuestions: [
      {
        question: 'What happens if you omit initialValue in reduce() on a non-empty vs empty array?',
        answer: 'On a non-empty array, element 0 becomes the initial accumulator and iteration starts at index 1. On an empty array, omitting initialValue throws a TypeError.'
      }
    ],
    quickRevision: [
      'reduce((acc, cur) => ..., initialValue).',
      'Always return the updated accumulator.',
      'Always pass an initialValue to prevent errors on empty arrays.'
    ],
    arrayMethodDetail: {
      inputArray: '[10, 20, 30, 40] (initialValue = 0)',
      stepByStep: [
        'Pass 1: acc = 0, cur = 10 → returns 10',
        'Pass 2: acc = 10, cur = 20 → returns 30',
        'Pass 3: acc = 30, cur = 30 → returns 60',
        'Pass 4: acc = 60, cur = 40 → returns 100'
      ],
      output: '100',
      whenToUse: 'When collapsing an array into one summary value (sum, average, max, grouped object, or flattened structure).',
      commonMistake: 'Forgetting return acc or omitting initialValue for empty arrays.',
      comparison: 'Unlike map() (same length) or filter() (subset), reduce() can output ANY single data type (number, string, object, array).'
    },
    practiceQuiz: [
      {
        question: 'What happens when [].reduce((a, b) => a + b) runs with no initial value?',
        options: ['Returns 0', 'Returns undefined', 'Throws TypeError', 'Returns null'],
        correctIndex: 2,
        explanation: 'Reducing an empty array with no initialValue throws a TypeError.'
      }
    ]
  },
  {
    id: 'm2-some',
    moduleId: 'mod-2',
    order: 12,
    title: 'some()',
    summary: 'Test whether AT LEAST ONE element in an array satisfies a condition.',
    estimatedMinutes: 6,
    objectives: [
      'Use some() to express "does any item match?" checks cleanly.',
      'Recognize short-circuit behavior returning a boolean.'
    ],
    explanation:
      'some() returns true if AT LEAST ONE element passes the callback predicate, and false otherwise. It stops immediately upon finding the first truthy match. On an empty array, some() always returns false.',
    definitions: [
      { term: 'Existential Check', definition: 'Verifying whether one or more elements meet a rule (analogous to logical OR).' }
    ],
    syntax: `const hasMatch = array.some(element => condition);`,
    codeExample: `const marks = [65, 72, 40, 88];
const hasFailed = marks.some(m => m < 50);
const hasPerfect = marks.some(m => m === 100);

console.log("Any failed?", hasFailed);
console.log("Any perfect?", hasPerfect);`,
    codeExplanation: [
      'hasFailed checks 65 (false), 72 (false), 40 (true) → stops immediately and returns true.',
      'hasPerfect checks all items and returns false.'
    ],
    expectedOutput: `Any failed? true
Any perfect? false`,
    realWorldExample:
      'Checking whether a shopping cart contains any out-of-stock item or whether a user has at least one admin role.',
    commonMistakes: [
      'Using filter(...).length > 0 instead of some() — some() stops at the first match and avoids allocating a new array.'
    ],
    examQuestions: [
      {
        question: 'Compare some() and every() on an empty array [].',
        answer: '[].some(fn) always returns false (no element satisfies the rule). [].every(fn) always returns true (vacuous truth — no element violates the rule).'
      }
    ],
    quickRevision: [
      'Returns true if ANY element matches (logical OR).',
      'Stops early on first true.',
      '[].some(fn) === false.'
    ],
    arrayMethodDetail: {
      inputArray: '[65, 72, 40, 88]',
      stepByStep: [
        '65 < 50 → false',
        '72 < 50 → false',
        '40 < 50 → true → STOP and return true (88 never checked)'
      ],
      output: 'true',
      whenToUse: 'When you only need a yes/no answer to "does at least one item match?".',
      commonMistake: 'Using some() expecting it to return the matching element — use find() for that.',
      comparison: 'some() is logical OR (at least one true); every() is logical AND (all must be true).'
    },
    practiceQuiz: [
      {
        question: 'What does [].some(x => x > 0) return?',
        options: ['true', 'false', 'undefined', 'TypeError'],
        correctIndex: 1,
        explanation: 'An empty array has no element satisfying the predicate, so some() returns false.'
      }
    ]
  },
  {
    id: 'm2-every',
    moduleId: 'mod-2',
    order: 13,
    title: 'every()',
    summary: 'Test whether ALL elements in an array satisfy a condition.',
    estimatedMinutes: 6,
    objectives: [
      'Validate entire arrays cleanly with every().',
      'Understand vacuous truth on empty arrays.'
    ],
    explanation:
      'every() checks whether ALL elements in an array pass the callback predicate. It returns true only if every element matches, and stops immediately upon encountering the first false result. Note: on an empty array, every() returns true (vacuous truth).',
    definitions: [
      { term: 'Universal Check', definition: 'Verifying that every item satisfies a constraint (analogous to logical AND).' }
    ],
    syntax: `const allMatch = array.every(element => condition);`,
    codeExample: `const ages = [19, 22, 24, 21];
const allAdults = ages.every(age => age >= 18);
const allOver21 = ages.every(age => age > 21);

console.log("All >= 18:", allAdults);
console.log("All > 21:", allOver21);`,
    codeExplanation: [
      'allAdults checks every age and returns true.',
      'allOver21 stops immediately at 19 (19 > 21 is false) and returns false.'
    ],
    expectedOutput: `All >= 18: true
All > 21: false`,
    realWorldExample:
      'Form validation ensuring every required field is non-empty before enabling the Submit button.',
    commonMistakes: [
      'Forgetting that [].every(fn) returns true when validating potentially empty arrays!'
    ],
    examQuestions: [
      {
        question: 'Why does [].every(n => n > 100) return true?',
        answer: 'By mathematical vacuous truth, there is no counterexample element in an empty array that fails the predicate.'
      }
    ],
    quickRevision: [
      'Returns true only if ALL elements pass (logical AND).',
      'Stops early on first false.',
      '[].every(fn) === true.'
    ],
    arrayMethodDetail: {
      inputArray: '[19, 22, 24, 21]',
      stepByStep: [
        'For age > 21: index 0 (19 > 21) → false → STOP and return false immediately.',
        'For age >= 18: 19, 22, 24, 21 all true → returns true.'
      ],
      output: 'All >= 18: true | All > 21: false',
      whenToUse: 'When verifying that every item satisfies a rule (form validation, permissions, numeric bounds).',
      commonMistake: 'Not checking arr.length > 0 when empty arrays should be treated as invalid.',
      comparison: 'every() requires ALL elements to pass; some() requires only ONE element to pass.'
    },
    practiceQuiz: [
      {
        question: 'What does [2, 4, 5, 8].every(n => n % 2 === 0) return?',
        options: ['true', 'false', '[2, 4, 8]', '5'],
        correctIndex: 1,
        explanation: '5 is odd, so every() stops at 5 and returns false.'
      }
    ]
  },
  {
    id: 'm2-sort',
    moduleId: 'mod-2',
    order: 14,
    title: 'sort()',
    summary: 'Sort arrays in place with proper numeric comparator functions.',
    estimatedMinutes: 9,
    objectives: [
      'Avoid the default string-sorting trap for numbers.',
      'Write ascending and descending comparator callbacks.',
      'Avoid mutating the original array when needed using [...arr].sort().'
    ],
    explanation:
      'sort() arranges elements of an array IN PLACE (mutating the original!) and returns the sorted reference. By default, without a comparator function, sort() converts elements to strings and orders them alphabetically by UTF-16 code units — which makes 10 come BEFORE 2! For numbers or objects, always pass a compare function (a, b) => a - b.',
    definitions: [
      { term: 'Comparator Function', definition: '(a, b) => negative puts a before b; positive puts b before a; 0 leaves order unchanged.' }
    ],
    syntax: `// Ascending numeric sort
arr.sort((a, b) => a - b);

// Descending non-mutating copy
const desc = [...arr].sort((a, b) => b - a);`,
    codeExample: `const nums = [10, 2, 30, 5];

console.log("Default bug:", [...nums].sort());
console.log("Ascending:", [...nums].sort((a, b) => a - b));
console.log("Descending:", [...nums].sort((a, b) => b - a));
console.log("Original safe:", nums);`,
    codeExplanation: [
      'Line 3 sorts as strings: "10", "2", "30", "5" → WRONG numeric order!',
      'Line 4 uses (a, b) => a - b for true numeric ascending order.',
      'Line 5 uses b - a for descending order.',
      'Spreading [...nums] keeps the original array untouched.'
    ],
    expectedOutput: `Default bug: [ 10, 2, 30, 5 ]
Ascending: [ 2, 5, 10, 30 ]
Descending: [ 30, 10, 5, 2 ]
Original safe: [ 10, 2, 30, 5 ]`,
    realWorldExample:
      'Sorting product listings by price (low-to-high), ranking leaderboards by score, or ordering students alphabetically with a.name.localeCompare(b.name).',
    commonMistakes: [
      'Calling numbers.sort() with no comparator function.',
      'Forgetting sort() MUTATES the original array in place — clone with [...arr].sort(...) first (or use modern toSorted()).'
    ],
    examQuestions: [
      {
        question: 'Why does [10, 2, 1].sort() return [1, 10, 2]?',
        answer: 'Without a comparator callback, sort() converts elements to strings and compares them lexicographically ("1" < "10" < "2").'
      }
    ],
    quickRevision: [
      'sort() MUTATES the original array.',
      'Default sort compares as STRINGS.',
      'Ascending numbers: (a, b) => a - b.',
      'Clone with [...arr].sort(...) to avoid mutation.'
    ],
    arrayMethodDetail: {
      inputArray: '[10, 2, 30, 5]',
      stepByStep: [
        'Compare (10, 2): 10 - 2 = +8 → place 2 before 10 → [2, 10, 30, 5]',
        'Compare (30, 5): 30 - 5 = +25 → move 5 left',
        'Compare (10, 5): 10 - 5 = +5 → move 5 before 10 → [2, 5, 10, 30]'
      ],
      output: '[2, 5, 10, 30]',
      whenToUse: 'Whenever reordering lists by number, date, or object property.',
      commonMistake: 'Forgetting the comparator for numeric sorting or mutating React state arrays directly.',
      comparison: 'Unlike map()/filter() (non-mutating), sort() mutates the array in place unless copied first.'
    },
    practiceQuiz: [
      {
        question: 'What does [10, 2, 30].sort() produce without a comparator?',
        options: ['[2, 10, 30]', '[30, 10, 2]', '[10, 2, 30]', '[2, 30, 10]'],
        correctIndex: 2,
        explanation: 'Lexicographic string sorting compares "10", "2", "30": "1" < "2" < "3", keeping [10, 2, 30].'
      }
    ]
  },
  {
    id: 'm2-choosing-iterator',
    moduleId: 'mod-2',
    order: 15,
    title: 'Choosing the Right Iterator',
    summary: 'Decision guide comparing every array method by return type, length, and mutation.',
    estimatedMinutes: 8,
    objectives: [
      'Select the optimal array iterator based on the desired output type.',
      'Chain filter(), map(), and reduce() cleanly for multi-step problems.'
    ],
    explanation:
      'Picking the right iterator makes your code self-documenting and bug-free. Ask yourself one question: "What do I want back?"\n• Just run an action (nothing returned) → forEach()\n• A new array of the SAME length → map()\n• A subset array of ALL matches → filter()\n• A SINGLE matching item → find()\n• The POSITION of a match → findIndex()\n• A single combined value (sum/object) → reduce()\n• true/false if ANY match → some()\n• true/false if ALL match → every()\n• Reordered array (mutates!) → sort()',
    definitions: [
      { term: 'Method Chaining', definition: 'Calling multiple array methods back-to-back on returned arrays, e.g., arr.filter(...).map(...).reduce(...).' }
    ],
    syntax: `const total = students
  .filter(s => s.passed)
  .map(s => s.score)
  .reduce((sum, s) => sum + s, 0);`,
    codeExample: `const products = [
  { name: "Laptop", price: 1200, inStock: true },
  { name: "Mouse", price: 25, inStock: false },
  { name: "Monitor", price: 300, inStock: true }
];

const inStockNames = products
  .filter(p => p.inStock)
  .map(p => p.name);

const totalStockValue = products
  .filter(p => p.inStock)
  .reduce((sum, p) => sum + p.price, 0);

console.log("Available:", inStockNames);
console.log("Total value: $" + totalStockValue);`,
    codeExplanation: [
      'filter keeps only available items.',
      'map extracts just their names into a new string array.',
      'reduce sums their prices starting from 0.'
    ],
    expectedOutput: `Available: [ 'Laptop', 'Monitor' ]
Total value: $1500`,
    realWorldExample:
      'Building e-commerce checkout pipelines, dashboard aggregations, and analytics tables directly from raw API arrays.',
    commonMistakes: [
      'Attempting to chain after forEach() (returns undefined) or after reduce() when it returns a number.'
    ],
    examQuestions: [
      {
        question: 'Which array method would you choose for: (a) checking if any price > 100, (b) getting all prices > 100, (c) computing the sum of prices?',
        answer: '(a) some() returns boolean. (b) filter() returns subset array. (c) reduce() returns the single numeric sum.'
      }
    ],
    quickRevision: [
      'Side effect → forEach | Transform → map | Subset → filter.',
      '1 item → find | Position → findIndex | Single total → reduce.',
      'Any true? → some | All true? → every | Reorder → sort.'
    ],
    arrayMethodDetail: {
      inputArray: '[{Laptop, 1200, true}, {Mouse, 25, false}, {Monitor, 300, true}]',
      stepByStep: [
        'filter(inStock): keeps Laptop & Monitor (2 items)',
        'map(name): transforms to ["Laptop", "Monitor"]',
        'reduce(sum): 0 + 1200 + 300 = 1500'
      ],
      output: 'Available: ["Laptop", "Monitor"] | Total: $1500',
      whenToUse: 'Use this decision matrix whenever solving exam coding questions or data-processing tasks.',
      commonMistake: 'Forcing every problem into forEach() with manual push() calls instead of expressive filter/map/reduce.',
      comparison: 'Non-mutating & chainable: map, filter. Mutating: sort. Single-value outputs: find, findIndex, reduce, some, every. No return: forEach.'
    },
    practiceQuiz: [
      {
        question: 'Which method is best for turning an array of products into an array of just product names?',
        options: ['forEach()', 'filter()', 'map()', 'find()'],
        correctIndex: 2,
        explanation: 'map() performs a 1-to-1 transformation and returns a new array of the same length.'
      }
    ]
  }
];
