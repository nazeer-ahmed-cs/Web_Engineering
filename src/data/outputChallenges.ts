import { OutputChallenge } from '../types/course';

export const outputChallenges: OutputChallenge[] = [
  {
    id: 'out-1', moduleId: 'mod-1', topic: 'Type Conversion', difficulty: 'Easy',
    code: 'console.log("5" + 3 - 2);',
    expectedOutput: '51',
    hint: 'Evaluate left to right: + with a string concatenates first.',
    explanation: '"5" + 3 evaluates to string "53". Then "53" - 2 forces numeric coercion: 53 - 2 = 51.'
  },
  {
    id: 'out-2', moduleId: 'mod-1', topic: 'Type Conversion', difficulty: 'Easy',
    code: 'console.log(true + true + false);',
    expectedOutput: '2',
    hint: 'In numeric addition, true becomes 1 and false becomes 0.',
    explanation: 'true coerces to 1 and false to 0, so 1 + 1 + 0 = 2.'
  },
  {
    id: 'out-3', moduleId: 'mod-1', topic: 'Increment Operators', difficulty: 'Medium',
    code: 'let x = 4;\nconsole.log(x++ + ++x);',
    expectedOutput: '10',
    hint: 'Postfix returns old value then increments; prefix increments first.',
    explanation: 'x++ returns 4 (x becomes 5). ++x increments x to 6 and returns 6. 4 + 6 = 10.'
  },
  {
    id: 'out-4', moduleId: 'mod-1', topic: 'Scope & Hoisting', difficulty: 'Medium',
    code: 'console.log(a);\nvar a = 10;',
    expectedOutput: 'undefined',
    hint: 'var declarations are hoisted, but their initializations are not.',
    explanation: 'JS treats this as `var a; console.log(a); a = 10;` so it logs undefined instead of throwing.'
  },
  {
    id: 'out-5', moduleId: 'mod-1', topic: 'Booleans & Equality', difficulty: 'Medium',
    code: 'console.log(Boolean("false"), Boolean([]));',
    expectedOutput: 'true true',
    hint: 'Only 8 falsy values exist; non-empty strings and objects are truthy.',
    explanation: '"false" is a non-empty string (truthy) and [] is an object (truthy).'
  },
  {
    id: 'out-6', moduleId: 'mod-1', topic: 'Arrays & Reference', difficulty: 'Medium',
    code: 'const a = [1, 2];\nconst b = a;\nb.push(3);\nconsole.log(a.length);',
    expectedOutput: '3',
    hint: 'Arrays are assigned by reference, not copied.',
    explanation: 'a and b point to the same array in memory, so pushing via b changes a.length to 3.'
  },
  {
    id: 'out-7', moduleId: 'mod-1', topic: 'Loops & var Scope', difficulty: 'Hard',
    code: 'let out = [];\nfor (var i = 0; i < 3; i++) {}\nout.push(i);\nconsole.log(out[0]);',
    expectedOutput: '3',
    hint: 'var is not block-scoped inside for loops.',
    explanation: 'Because var leaks out of the loop block, i still exists afterward with its exit value 3.'
  },
  {
    id: 'out-8', moduleId: 'mod-1', topic: 'Short-Circuit Logic', difficulty: 'Easy',
    code: 'console.log("JS" && 0 && "ES6");',
    expectedOutput: '0',
    hint: '&& returns the first falsy value it encounters.',
    explanation: '"JS" is truthy, 0 is falsy → && stops immediately and returns 0.'
  },
  {
    id: 'out-9', moduleId: 'mod-2', topic: 'Closures', difficulty: 'Hard',
    code: 'function counter() {\n  let c = 0;\n  return () => ++c;\n}\nconst a = counter();\nconst b = counter();\nconsole.log(a(), a(), b());',
    expectedOutput: '1 2 1',
    hint: 'Each call to counter() creates its own independent closure.',
    explanation: 'a has its own c (1, then 2). b starts a brand-new closure with c = 0 (returns 1).'
  },
  {
    id: 'out-10', moduleId: 'mod-2', topic: 'Higher-Order Functions', difficulty: 'Medium',
    code: 'const add = x => y => x + y;\nconsole.log(add(5)(7));',
    expectedOutput: '12',
    hint: 'add(5) returns a function waiting for y.',
    explanation: 'Curried arrow function: add(5) returns (y) => 5 + y; calling it with 7 yields 12.'
  },
  {
    id: 'out-11', moduleId: 'mod-2', topic: 'Array map() + filter()', difficulty: 'Easy',
    code: 'const res = [1, 2, 3, 4]\n  .filter(n => n % 2 === 0)\n  .map(n => n * 10);\nconsole.log(res.join(","));',
    expectedOutput: '20,40',
    hint: 'Filter evens first, then multiply each by 10.',
    explanation: 'filter keeps [2, 4]; map multiplies to [20, 40]; join outputs "20,40".'
  },
  {
    id: 'out-12', moduleId: 'mod-2', topic: 'Array reduce()', difficulty: 'Medium',
    code: 'const nums = [10, 20, 5];\nconsole.log(nums.reduce((acc, n) => (n > acc ? n : acc), 0));',
    expectedOutput: '20',
    hint: 'Track the running maximum starting at 0.',
    explanation: '0→10, 10→20, 20→20. Returns the maximum number 20.'
  },
  {
    id: 'out-13', moduleId: 'mod-2', topic: 'Array sort()', difficulty: 'Hard',
    code: 'console.log([10, 2, 30, 5].sort().join("-"));',
    expectedOutput: '10-2-30-5',
    hint: 'Without a comparator, sort() compares strings alphabetically.',
    explanation: '"10" < "2" < "30" < "5" in UTF-16 lexicographical order.'
  },
  {
    id: 'out-14', moduleId: 'mod-2', topic: 'Array forEach()', difficulty: 'Easy',
    code: 'const out = [1, 2, 3].forEach(n => n * 2);\nconsole.log(out);',
    expectedOutput: 'undefined',
    hint: 'forEach() never builds a returned array.',
    explanation: 'forEach() always returns undefined regardless of the callback’s return statement.'
  },
  {
    id: 'out-15', moduleId: 'mod-2', topic: 'Exception Handling', difficulty: 'Hard',
    code: 'let msg = "";\ntry {\n  msg += "A";\n  throw new Error("x");\n} catch {\n  msg += "B";\n} finally {\n  msg += "C";\n}\nconsole.log(msg);',
    expectedOutput: 'ABC',
    hint: 'try runs until throw, catch handles it, finally always runs.',
    explanation: 'Appends A, throws into catch appending B, then finally appends C → "ABC".'
  },
  {
    id: 'out-16', moduleId: 'mod-6', topic: 'Destructuring Defaults', difficulty: 'Medium',
    code: 'const { a = 1, b = 2 } = { a: undefined, b: null };\nconsole.log(a, b);',
    expectedOutput: '1 null',
    hint: 'Defaults trigger strictly on undefined, never on null.',
    explanation: 'a is undefined → defaults to 1. b is null → remains null.'
  },
  {
    id: 'out-17', moduleId: 'mod-6', topic: 'Spread Shallow Copy', difficulty: 'Hard',
    code: 'const u1 = { scores: [10] };\nconst u2 = { ...u1 };\nu2.scores.push(20);\nconsole.log(u1.scores.length);',
    expectedOutput: '2',
    hint: 'Object spread performs a shallow copy only.',
    explanation: 'u1.scores and u2.scores point to the exact same array reference, so length becomes 2.'
  },
  {
    id: 'out-18', moduleId: 'mod-6', topic: 'Default Parameters', difficulty: 'Medium',
    code: 'function greet(name = "Student") {\n  return name;\n}\nconsole.log(greet(""), greet(undefined));',
    expectedOutput: ' Student',
    acceptedAnswers: ['Student', ' Student', '"" Student'],
    hint: 'An empty string "" is NOT undefined.',
    explanation: '"" is preserved as empty string; undefined activates the default "Student".'
  },
  {
    id: 'out-19', moduleId: 'mod-6', topic: 'Promises & Event Loop', difficulty: 'Hard',
    code: 'console.log(1);\nPromise.resolve().then(() => console.log(2));\nconsole.log(3);',
    expectedOutput: '1 3 2',
    acceptedAnswers: ['1 3 2', '1\n3\n2', '1,3,2', '132'],
    hint: 'Promise .then() runs asynchronously in the microtask queue AFTER synchronous code.',
    explanation: 'Synchronous logs 1 and 3 run first; the resolved Promise microtask prints 2 afterward.'
  },
  {
    id: 'out-20', moduleId: 'mod-6', topic: 'Arrow Function Return', difficulty: 'Medium',
    code: 'const fn = () => { count: 5 };\nconsole.log(fn());',
    expectedOutput: 'undefined',
    hint: 'Are those curly braces an object literal or a function body?',
    explanation: 'Without outer parentheses `({ count: 5 })`, { } is parsed as a function block with a label and no return, returning undefined.'
  }
];
