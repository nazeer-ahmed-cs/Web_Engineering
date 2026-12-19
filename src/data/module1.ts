import { Topic } from '../types/course';

export const module1Topics: Topic[] = [
  {
    id: 'm1-intro-js',
    moduleId: 'mod-1',
    order: 1,
    title: 'Introduction to JavaScript',
    summary: 'Role of JavaScript in web development, how engines execute it, and linking JS to HTML.',
    estimatedMinutes: 8,
    objectives: [
      'Explain what JavaScript is and why it is essential for interactive web pages.',
      'Differentiate between HTML (structure), CSS (style), and JavaScript (behavior).',
      'Identify the three ways to add JavaScript to an HTML document.',
      'Understand how browsers parse and execute JavaScript code.'
    ],
    explanation:
      'JavaScript (JS) is a high-level, interpreted, dynamically typed programming language that powers interactivity on the web. While HTML builds the skeleton of a webpage and CSS controls its appearance, JavaScript brings the page to life by responding to user actions, validating forms, updating content dynamically, and communicating with servers. Every modern browser contains a JavaScript engine (such as V8 in Chrome/Node.js or SpiderMonkey in Firefox) that reads and executes JS code line by line.',
    analogy:
      'Think of a house: HTML is the bricks and walls (structure), CSS is the paint and furniture (design), and JavaScript is the electricity, switches, and smart appliances (behavior).',
    definitions: [
      { term: 'JavaScript Engine', definition: 'A program inside the browser (e.g., V8, SpiderMonkey) that compiles and executes JavaScript code.' },
      { term: 'Client-Side Scripting', definition: 'Code that executes directly in the user’s browser rather than on a remote web server.' },
      { term: 'Dynamically Typed', definition: 'A language feature where variable types are checked at runtime rather than fixed at declaration.' }
    ],
    syntax: `// External script (recommended best practice)
<script src="app.js" defer></script>

// Internal script
<script>
  console.log("Hello, CSC-352!");
</script>`,
    codeExample: `// Basic JavaScript output and interaction
const courseCode = "CSC-352";
const courseTitle = "Web Engineering";

console.log("Welcome to " + courseCode + ": " + courseTitle);
console.log("JavaScript makes static HTML pages interactive.");
console.log("2 + 3 =", 2 + 3);`,
    codeExplanation: [
      'Lines 2–3 declare two string values storing the course code and title.',
      'Line 5 concatenates strings with the + operator and prints them to the console.',
      'Line 6 logs a descriptive message explaining JavaScript’s role.',
      'Line 7 evaluates the arithmetic expression 2 + 3 before printing the result 5.'
    ],
    expectedOutput: `Welcome to CSC-352: Web Engineering
JavaScript makes static HTML pages interactive.
2 + 3 = 5`,
    realWorldExample:
      'When you like a post on a social media feed, JavaScript detects the click, increments the counter immediately without reloading the page, and sends a background request to save your reaction.',
    commonMistakes: [
      'Placing <script> inside <head> without defer or async, which blocks HTML parsing and fails when accessing DOM elements that do not exist yet.',
      'Confusing Java with JavaScript — they are completely different languages with distinct designs and runtimes.',
      'Forgetting that JavaScript is case-sensitive (console.log works; Console.log throws a ReferenceError).'
    ],
    examQuestions: [
      {
        question: 'Compare inline, internal, and external JavaScript. Why is external JS preferred?',
        answer: 'Inline JS sits inside HTML event attributes, internal JS sits inside <script> tags, and external JS lives in separate .js files linked with <script src="...">. External JS is preferred for maintainability, separation of concerns, reusability across pages, and browser caching.'
      },
      {
        question: 'What does the defer attribute do on a <script> tag?',
        answer: 'defer downloads the script in parallel with HTML parsing and executes it only after the entire HTML document has been parsed, preserving script order.'
      }
    ],
    quickRevision: [
      'HTML = structure, CSS = presentation, JavaScript = behavior.',
      'JS is interpreted, single-threaded, event-driven, and dynamically typed.',
      'Always prefer external .js files with the defer attribute.',
      'JavaScript is case-sensitive.'
    ],
    practiceQuiz: [
      {
        question: 'Which attribute downloads an external script during HTML parsing and executes it after parsing completes?',
        options: ['async', 'defer', 'load', 'module-wait'],
        correctIndex: 1,
        explanation: 'defer downloads scripts without blocking HTML parsing and guarantees execution after the document is parsed, in document order.'
      },
      {
        question: 'Which JavaScript engine is used by Google Chrome and Node.js?',
        options: ['SpiderMonkey', 'JavaScriptCore', 'V8', 'Chakra'],
        correctIndex: 2,
        explanation: 'V8 is Google’s open-source JavaScript engine used in Chrome and Node.js.'
      }
    ]
  },
  {
    id: 'm1-variables-const',
    moduleId: 'mod-1',
    order: 2,
    title: 'Variables and Const Variables',
    summary: 'Declaring and managing data using var, let, and const with mutability and scoping rules.',
    estimatedMinutes: 10,
    objectives: [
      'Declare variables correctly using let, const, and understand legacy var.',
      'Explain reassignment vs mutation for const objects and arrays.',
      'Apply valid identifier naming rules and conventions.'
    ],
    explanation:
      'Variables are named containers that store data values in memory. Modern JavaScript provides two primary keywords: let (for values that can change later) and const (for values whose binding must not be reassigned). The older var keyword is function-scoped and hoisted with undefined, which often causes subtle bugs, so modern code prefers const by default and let when reassignment is required.',
    analogy:
      'A let variable is like a whiteboard where you can erase and write a new value anytime. A const variable is like a permanently engraved name plate pointing to a box — you cannot change which box it points to, though items inside an object/array box can still be updated.',
    definitions: [
      { term: 'Declaration', definition: 'Creating a variable name in scope (e.g., let score;).' },
      { term: 'Initialization', definition: 'Assigning an initial value to a variable (e.g., const maxScore = 100;).' },
      { term: 'Temporal Dead Zone (TDZ)', definition: 'The period between entering a block and initializing a let/const variable where accessing it throws a ReferenceError.' }
    ],
    syntax: `let count = 0;        // Can be reassigned
const PI = 3.14159;   // Cannot be reassigned
var legacy = "old";   // Avoid in modern JS`,
    codeExample: `let studentScore = 72;
console.log("Initial score:", studentScore);

studentScore = 88; // Reassignment allowed with let
console.log("Updated score:", studentScore);

const course = "CSC-352";
const topics = ["JS", "DOM"];
topics.push("ES6"); // Allowed: mutating array contents, not reassigning binding
console.log(course, topics);`,
    codeExplanation: [
      'Line 1 declares studentScore with let and initializes it to 72.',
      'Line 4 reassigns studentScore to 88, which succeeds for let.',
      'Line 7 declares a constant string course that cannot be reassigned.',
      'Lines 8–9 demonstrate that const arrays can still be mutated via methods like push().',
      'Line 10 logs both values showing the updated array.'
    ],
    expectedOutput: `Initial score: 72
Updated score: 88
CSC-352 [ 'JS', 'DOM', 'ES6' ]`,
    realWorldExample:
      'In a shopping cart application, const stores the taxRate or API base URL so they are never accidentally overwritten, while let stores totalItems as the user adds or removes products.',
    commonMistakes: [
      'Declaring a const variable without initializing it (const x; causes a SyntaxError).',
      'Trying to reassign a const primitive variable (const pi = 3.14; pi = 3; throws a TypeError).',
      'Thinking const makes objects/arrays deeply immutable — use Object.freeze() if immutability is needed.'
    ],
    examQuestions: [
      {
        question: 'Differentiate between var, let, and const in terms of scope, reassignment, and redeclaration.',
        answer: 'var is function-scoped and allows reassignment and redeclaration. let is block-scoped, allows reassignment, but forbids redeclaration in the same scope. const is block-scoped and forbids both reassignment and redeclaration (must be initialized at declaration).'
      },
      {
        question: 'Why does const arr = [1, 2]; arr.push(3); work without throwing an error?',
        answer: 'const locks the variable binding (memory reference), not the internal contents of the array or object. Reassigning arr = [4] throws a TypeError, while mutating its elements works.'
      }
    ],
    quickRevision: [
      'Default to const; switch to let only when reassignment is needed.',
      'var is function-scoped; let and const are block-scoped.',
      'const must be initialized immediately upon declaration.',
      'const prevents reassignment of the binding, not mutation of objects/arrays.'
    ],
    practiceQuiz: [
      {
        question: 'What happens if you run: const x; x = 10;?',
        options: ['Logs 10', 'Logs undefined', 'SyntaxError', 'ReferenceError'],
        correctIndex: 2,
        explanation: 'const declarations must be initialized at the time of declaration; otherwise a SyntaxError is thrown.'
      },
      {
        question: 'Which keyword allows redeclaration of the same variable name in the same block scope?',
        options: ['let', 'const', 'var', 'none of them'],
        correctIndex: 2,
        explanation: 'Only var permits redeclaring the same identifier within the same scope without error.'
      }
    ]
  },
  {
    id: 'm1-numbers-strings',
    moduleId: 'mod-1',
    order: 3,
    title: 'Numbers and Strings',
    summary: 'Working with numeric values, IEEE-754 quirks, string methods, and text manipulation.',
    estimatedMinutes: 10,
    objectives: [
      'Perform operations on JavaScript numbers including special values (NaN, Infinity).',
      'Create and manipulate strings using built-in properties and methods.',
      'Check types reliably using typeof and Number.isNaN().'
    ],
    explanation:
      'JavaScript has a single primary Number type (64-bit IEEE-754 floating-point) for both integers and decimals, along with special numeric values like NaN (Not-a-Number), Infinity, and -Infinity. Strings represent sequences of characters enclosed in single quotes, double quotes, or backticks. Strings are immutable — string methods always return a new string without changing the original.',
    definitions: [
      { term: 'NaN', definition: 'Special numeric value representing an invalid math result (e.g., 0 / 0 or Number("abc")). Ironically, typeof NaN is "number".' },
      { term: 'Immutability', definition: 'Once created, a string’s characters cannot be changed in place; methods return a fresh string.' },
      { term: 'Escape Character', definition: 'A backslash (\\) used to insert special characters like newlines (\\n) or quotes inside strings.' }
    ],
    syntax: `const price = 199.95;
const label = "  Web Engineering  ";
label.trim().toUpperCase(); // "WEB ENGINEERING"`,
    codeExample: `const a = 15;
const b = 4;
console.log("Division:", (a / b).toFixed(2));
console.log("Invalid math:", Number("hello"));
console.log("isNaN check:", Number.isNaN(Number("hello")));

const raw = "  csc-352 web engineering  ";
const cleaned = raw.trim().toUpperCase();
console.log("Cleaned:", cleaned);
console.log("Length:", cleaned.length);
console.log("Slice:", cleaned.slice(0, 7));
console.log("Includes WEB:", cleaned.includes("WEB"));`,
    codeExplanation: [
      'Line 3 divides 15 by 4 (3.75) and formats it to 2 decimal places using toFixed(2).',
      'Line 4 tries to convert "hello" into a number, yielding NaN.',
      'Line 5 verifies NaN safely with Number.isNaN().',
      'Lines 8–12 trim spaces, convert to uppercase, read length, slice characters 0–6, and search for "WEB".'
    ],
    expectedOutput: `Division: 3.75
Invalid math: NaN
isNaN check: true
Cleaned: CSC-352 WEB ENGINEERING
Length: 23
Slice: CSC-352
Includes WEB: true`,
    realWorldExample:
      'Form validation trims leading/trailing whitespace from email inputs, lowercases them for database consistency, and formats currency totals with toFixed(2).',
    commonMistakes: [
      'Assuming toFixed() returns a number — it actually returns a string!',
      'Using global isNaN("abc") carelessly (it coerces strings first); prefer Number.isNaN().',
      'Trying to mutate a string character like str[0] = "A" — strings are immutable so this silently fails in non-strict mode.'
    ],
    examQuestions: [
      {
        question: 'Why does 0.1 + 0.2 === 0.3 evaluate to false in JavaScript?',
        answer: 'JavaScript numbers use 64-bit binary floating-point (IEEE-754) representation, which cannot represent 0.1 and 0.2 exactly. Their sum is 0.30000000000000004.'
      },
      {
        question: 'What is the difference between slice(start, end) and substring(start, end)?',
        answer: 'slice() accepts negative indices to count from the end of the string and returns "" if start > end. substring() treats negative values as 0 and swaps arguments if start > end.'
      }
    ],
    quickRevision: [
      'typeof NaN returns "number".',
      'Use Number.isNaN() instead of global isNaN().',
      'Strings are immutable; methods like trim(), slice(), replace() return new strings.',
      'toFixed(n) returns a formatted string, not a number.'
    ],
    practiceQuiz: [
      {
        question: 'What does typeof NaN evaluate to?',
        options: ['"nan"', '"undefined"', '"number"', '"object"'],
        correctIndex: 2,
        explanation: 'By IEEE-754 and ECMAScript specification, NaN is considered a value of the number type.'
      },
      {
        question: 'Which string method removes whitespace from both ends of a string?',
        options: ['strip()', 'trim()', 'clean()', 'slice()'],
        correctIndex: 1,
        explanation: 'String.prototype.trim() strips whitespace characters from both the start and end of a string.'
      }
    ]
  },
  {
    id: 'm1-booleans',
    moduleId: 'mod-1',
    order: 4,
    title: 'Booleans',
    summary: 'True/false logic, truthy vs falsy values, and Boolean evaluation in conditions.',
    estimatedMinutes: 7,
    objectives: [
      'Distinguish boolean primitives (true, false) from truthy and falsy values.',
      'Memorize all 8 falsy values in JavaScript.',
      'Use Boolean() or double negation (!!) to inspect truthiness.'
    ],
    explanation:
      'A Boolean represents one of two logical values: true or false. In conditions such as if statements and loops, JavaScript automatically converts non-boolean values into booleans. Values that convert to false are called falsy; everything else is truthy.',
    definitions: [
      { term: 'Falsy Values', definition: 'Values that evaluate to false in a boolean context: false, 0, -0, 0n, "", null, undefined, and NaN.' },
      { term: 'Truthy Values', definition: 'Every value that is not falsy — including "0", "false", [], {}, and functions.' }
    ],
    syntax: `const isPassed = true;
const isEmpty = Boolean(""); // false
const isNonEmpty = !!"hi";   // true`,
    codeExample: `const testValues = [0, "", null, undefined, NaN, "0", "false", [], {}, 42];

for (const value of testValues) {
  console.log(String(value), "->", Boolean(value));
}`,
    codeExplanation: [
      'Line 1 creates an array mixing falsy and surprisingly truthy values.',
      'Lines 3–5 loop through each item and print its Boolean conversion.',
      'Notice that "0", "false", empty array [], and empty object {} are all truthy.'
    ],
    expectedOutput: `0 -> false
 -> false
null -> false
undefined -> false
NaN -> false
0 -> true
false -> true
 -> true
[object Object] -> true
42 -> true`,
    realWorldExample:
      'Checking whether a user has typed a name: if (username.trim()) evaluates to false when empty or whitespace, and true once text is entered.',
    commonMistakes: [
      'Assuming an empty array [] or empty object {} is falsy — both are truthy! Check arr.length > 0 instead.',
      'Assuming the string "false" is false — any non-empty string is truthy.'
    ],
    examQuestions: [
      {
        question: 'List the falsy values in JavaScript.',
        answer: 'false, 0, -0, 0n (BigInt zero), "" (empty string), null, undefined, and NaN. All other values are truthy.'
      }
    ],
    quickRevision: [
      'Only 8 falsy values exist: false, 0, -0, 0n, "", null, undefined, NaN.',
      '[], {}, "0", and "false" are ALL truthy.',
      'Use Boolean(x) or !!x to explicitly convert a value to boolean.'
    ],
    practiceQuiz: [
      {
        question: 'Which of the following values is falsy?',
        options: ['"false"', '[]', 'NaN', '{}'],
        correctIndex: 2,
        explanation: 'NaN is one of the 8 falsy values. Non-empty strings, arrays, and objects are all truthy.'
      },
      {
        question: 'What does Boolean([]) return?',
        options: ['false', 'true', 'undefined', 'Throws TypeError'],
        correctIndex: 1,
        explanation: 'Every object in JavaScript — including an empty array [] — is truthy.'
      }
    ]
  },
  {
    id: 'm1-type-conversion',
    moduleId: 'mod-1',
    order: 5,
    title: 'Type Conversion',
    summary: 'Implicit type coercion vs explicit conversion using Number(), String(), parseInt(), and Boolean().',
    estimatedMinutes: 10,
    objectives: [
      'Differentiate between implicit coercion and explicit type conversion.',
      'Predict how the + operator behaves with mixed strings and numbers.',
      'Convert values safely using Number(), parseInt(), parseFloat(), String(), and Boolean().'
    ],
    explanation:
      'Because JavaScript is dynamically typed, values frequently change types. Explicit conversion (type casting) happens when the programmer deliberately calls functions like Number("42") or String(100). Implicit conversion (coercion) happens automatically when JavaScript operators encounter mismatched types — most notoriously with the + operator (which concatenates if either side is a string) vs -, *, / (which convert operands to numbers).',
    definitions: [
      { term: 'Explicit Conversion', definition: 'Manual conversion using built-in functions: Number(), String(), Boolean(), parseInt(), parseFloat().' },
      { term: 'Implicit Coercion', definition: 'Automatic conversion performed by JavaScript during operations or loose equality (==).' }
    ],
    syntax: `Number("42")      // 42
parseInt("42px")  // 42
parseFloat("3.5") // 3.5
String(99)        // "99"
Boolean(1)        // true`,
    codeExample: `console.log("5" + 2);          // String concatenation
console.log("5" - 2);          // Numeric subtraction
console.log("10" * "2");       // Numeric multiplication
console.log(Number("42"));     // Explicit number
console.log(Number("42px"));   // NaN (strict)
console.log(parseInt("42px")); // 42 (parses prefix)
console.log(true + true);      // 1 + 1 = 2`,
    codeExplanation: [
      '"5" + 2 triggers string coercion because + prefers concatenation if any operand is a string.',
      '"5" - 2 and "10" * "2" coerce operands to numbers because - and * are strictly mathematical.',
      'Number("42px") fails strictly and returns NaN, whereas parseInt("42px") reads leading digits up to "p".',
      'true coerces to 1, so true + true equals 2.'
    ],
    expectedOutput: `52
3
20
42
NaN
42
2`,
    realWorldExample:
      'HTML <input> values are always returned as strings (even when type="number"). Always convert them with Number(input.value) before adding prices together so "100" + "50" doesn’t become "10050".',
    commonMistakes: [
      'Forgetting that input.value is always a string, causing "10" + "20" === "1020".',
      'Omitting the radix in parseInt (best practice: parseInt("08", 10)).',
      'Relying on == instead of ===, leading to surprising coercions like "" == 0 being true.'
    ],
    examQuestions: [
      {
        question: 'Compare Number("12px") and parseInt("12px").',
        answer: 'Number("12px") returns NaN because the entire string is not a valid number. parseInt("12px") parses digits from the left and stops at "p", returning 12.'
      },
      {
        question: 'Why does "5" + 3 produce "53" while "5" - 3 produces 2?',
        answer: 'The + operator is overloaded for both string concatenation and addition; if either operand is a string, both become strings. The - operator only performs numeric subtraction, so it coerces "5" to 5.'
      }
    ],
    quickRevision: [
      '+ with a string → string concatenation.',
      '-, *, / → numeric coercion.',
      'Number() is strict; parseInt()/parseFloat() stop at first non-numeric character.',
      'Always convert DOM input.value strings before doing math.'
    ],
    practiceQuiz: [
      {
        question: 'What is the output of "10" + 5 - 3?',
        options: ['12', '"102"', '102', 'NaN'],
        correctIndex: 2,
        explanation: '"10" + 5 evaluates first to "105" (string). Then "105" - 3 coerces "105" to 105 and subtracts 3, giving 102.'
      },
      {
        question: 'What does Number("") evaluate to?',
        options: ['NaN', '0', 'undefined', 'null'],
        correctIndex: 1,
        explanation: 'An empty string converts to numeric 0 with Number("").'
      }
    ]
  },
  {
    id: 'm1-arrays',
    moduleId: 'mod-1',
    order: 6,
    title: 'Arrays',
    summary: 'Ordered collections, zero-based indexing, mutation methods, and array utilities.',
    estimatedMinutes: 10,
    objectives: [
      'Create, access, and modify arrays using zero-based indices.',
      'Use push, pop, shift, unshift, splice, and slice correctly.',
      'Distinguish mutating methods from non-mutating methods.'
    ],
    explanation:
      'An array is an ordered, zero-indexed list that can store multiple values of any type (numbers, strings, objects, or even other arrays). The first element is at index 0 and the last element is at index array.length - 1. JavaScript arrays are dynamic in size and come with rich built-in methods.',
    definitions: [
      { term: 'Zero-Based Indexing', definition: 'Counting positions starting at 0 rather than 1.' },
      { term: 'Mutating Method', definition: 'A method that alters the original array in place (e.g., push, pop, splice, sort).' },
      { term: 'Non-Mutating Method', definition: 'A method that returns a new array without changing the original (e.g., slice, concat, map, filter).' }
    ],
    syntax: `const colors = ["navy", "violet", "slate"];
colors[0];            // "navy"
colors.push("cyan");  // adds to end
colors.pop();         // removes from end`,
    codeExample: `const marks = [78, 85, 92];
marks.push(95);            // add to end
marks.unshift(70);         // add to start
console.log("After add:", marks);

const removed = marks.pop(); // remove last
console.log("Removed:", removed);

const topTwo = marks.slice(2, 4); // non-mutating copy
console.log("Top slice:", topTwo);
console.log("Original:", marks);`,
    codeExplanation: [
      'push(95) appends 95 to the end; unshift(70) prepends 70 to the start.',
      'pop() removes and returns the last element (95).',
      'slice(2, 4) copies elements at indices 2 and 3 without modifying marks.'
    ],
    expectedOutput: `After add: [ 70, 78, 85, 92, 95 ]
Removed: 95
Top slice: [ 85, 92 ]
Original: [ 70, 78, 85, 92 ]`,
    realWorldExample:
      'E-commerce carts, playlist queues, todo lists, and quiz question banks are all stored and managed as JavaScript arrays.',
    commonMistakes: [
      'Confusing splice() (mutates original, takes start & deleteCount) with slice() (non-mutating, takes start & end index).',
      'Using typeof arr to check for arrays — typeof [] returns "object". Always use Array.isArray(arr).',
      'Accessing arr[arr.length] instead of arr[arr.length - 1], which returns undefined.'
    ],
    examQuestions: [
      {
        question: 'Explain the difference between slice() and splice().',
        answer: 'slice(start, end) returns a shallow copy of a portion without modifying the original array. splice(start, deleteCount, ...items) directly modifies the original array by removing and/or inserting elements and returns an array of removed items.'
      },
      {
        question: 'How do you reliably check whether a variable is an array?',
        answer: 'Use Array.isArray(variable), which returns true for arrays and false for plain objects, null, or primitives.'
      }
    ],
    quickRevision: [
      'push/pop operate at the end; unshift/shift operate at the start.',
      'slice() does NOT mutate; splice() DOES mutate.',
      'Use Array.isArray(x) instead of typeof x.'
    ],
    practiceQuiz: [
      {
        question: 'What does typeof [1, 2, 3] return?',
        options: ['"array"', '"list"', '"object"', '"collection"'],
        correctIndex: 2,
        explanation: 'Arrays are special objects in JavaScript, so typeof returns "object". Use Array.isArray() to test for arrays.'
      },
      {
        question: 'Which method removes the first element from an array?',
        options: ['pop()', 'shift()', 'unshift()', 'slice()'],
        correctIndex: 1,
        explanation: 'shift() removes and returns the element at index 0, shifting all remaining items left.'
      }
    ]
  },
  {
    id: 'm1-objects',
    moduleId: 'mod-1',
    order: 7,
    title: 'Objects',
    summary: 'Key-value data structures, dot vs bracket notation, nested objects, and methods.',
    estimatedMinutes: 10,
    objectives: [
      'Create objects containing properties and methods.',
      'Access and update properties using dot and bracket notation.',
      'Iterate over object keys using Object.keys(), Object.values(), and Object.entries().'
    ],
    explanation:
      'Objects store structured data as collections of key-value pairs (properties). While arrays organize data by numeric position, objects organize data by meaningful names. A property whose value is a function is called a method, and inside a method the keyword this refers to the object owning the call.',
    definitions: [
      { term: 'Property', definition: 'A named key-value pair inside an object (e.g., name: "Sara").' },
      { term: 'Method', definition: 'A function stored as an object property.' },
      { term: 'this Keyword', definition: 'Refers to the object on which a regular method is invoked.' }
    ],
    syntax: `const student = {
  name: "Ayesha",
  semester: 5,
  greet() {
    return "Hi, " + this.name;
  }
};`,
    codeExample: `const student = {
  name: "Ayesha",
  rollNo: "BSCS-22-014",
  scores: { js: 90, dom: 85 },
  getInfo() {
    return this.name + " (" + this.rollNo + ")";
  }
};

const key = "rollNo";
console.log("Dot:", student.name);
console.log("Bracket:", student[key]);
console.log("Method:", student.getInfo());
console.log("Keys:", Object.keys(student));`,
    codeExplanation: [
      'Lines 1–8 define a student object with nested scores and a method getInfo().',
      'Line 11 accesses name with dot notation.',
      'Line 12 accesses rollNo dynamically via a variable key using bracket notation.',
      'Line 13 calls the method; this refers to student.',
      'Line 14 returns an array of the object’s own enumerable property names.'
    ],
    expectedOutput: `Dot: Ayesha
Bracket: BSCS-22-014
Method: Ayesha (BSCS-22-014)
Keys: [ 'name', 'rollNo', 'scores', 'getInfo' ]`,
    realWorldExample:
      'Every JSON response from a REST API — user profiles, weather readings, product catalogs — maps directly into JavaScript objects.',
    commonMistakes: [
      'Using student.key when key is a variable holding a property name — that looks for a literal property named "key" instead of using student[key].',
      'Expecting two objects with identical properties to be equal ({a:1} === {a:1} is false because objects are compared by reference).',
      'Using an arrow function as an object method when this is needed (arrow functions do not bind their own this).'
    ],
    examQuestions: [
      {
        question: 'When must you use bracket notation instead of dot notation?',
        answer: 'When the property name is stored in a variable, contains spaces or hyphens (e.g., obj["first-name"]), or starts with a digit.'
      },
      {
        question: 'Why does { name: "Ali" } === { name: "Ali" } evaluate to false?',
        answer: 'Objects are reference types. The === operator checks whether both sides point to the exact same object in memory, not whether their contents match.'
      }
    ],
    quickRevision: [
      'Objects map keys to values; methods are functions inside objects.',
      'Use bracket notation for dynamic keys or keys with spaces/hyphens.',
      'Objects are copied and compared by reference.',
      'Object.keys/values/entries convert object contents into arrays.'
    ],
    practiceQuiz: [
      {
        question: 'Given const prop = "age"; const user = { age: 21 }; how do you read 21 using prop?',
        options: ['user.prop', 'user[prop]', 'user["prop"]', 'user->prop'],
        correctIndex: 1,
        explanation: 'user[prop] evaluates the variable prop to "age" and reads user.age.'
      },
      {
        question: 'What does { a: 1 } === { a: 1 } evaluate to?',
        options: ['true', 'false', 'undefined', 'SyntaxError'],
        correctIndex: 1,
        explanation: 'Each object literal creates a distinct reference in memory, so strict equality returns false.'
      }
    ]
  },
  {
    id: 'm1-arithmetic-operators',
    moduleId: 'mod-1',
    order: 8,
    title: 'Arithmetic Operators',
    summary: 'Addition, subtraction, multiplication, division, modulus, exponentiation, and precedence.',
    estimatedMinutes: 7,
    objectives: [
      'Apply all arithmetic operators: +, -, *, /, %, **.',
      'Use the modulus (%) operator for even/odd checks and wrapping values.',
      'Follow operator precedence (PEMDAS / grouping with parentheses).'
    ],
    explanation:
      'Arithmetic operators perform mathematical calculations on numeric values. Beyond standard +, -, *, and /, JavaScript provides modulus (%) for remainders and exponentiation (**) for powers. Shorthand compound assignment operators (+=, -=, *=, /=) combine arithmetic with reassignment.',
    definitions: [
      { term: 'Modulus (%)', definition: 'Returns the remainder after dividing the left operand by the right operand (e.g., 10 % 3 === 1).' },
      { term: 'Exponentiation (**)', definition: 'Raises the left operand to the power of the right operand (e.g., 2 ** 3 === 8).' }
    ],
    syntax: `a + b   // addition
a - b   // subtraction
a * b   // multiplication
a / b   // division
a % b   // remainder
a ** b  // exponent`,
    codeExample: `const x = 17;
const y = 5;
console.log("Sum:", x + y);
console.log("Division:", x / y);
console.log("Remainder:", x % y);
console.log("Power:", 2 ** 4);
console.log("Precedence:", 2 + 3 * 4, "vs", (2 + 3) * 4);

let score = 10;
score += 5; // score = score + 5
console.log("Score:", score);`,
    codeExplanation: [
      '17 / 5 yields floating-point 3.4 (JavaScript has no separate integer division operator).',
      '17 % 5 yields remainder 2.',
      '2 ** 4 computes 2 raised to the 4th power (16).',
      'Multiplication runs before addition unless overridden with parentheses.'
    ],
    expectedOutput: `Sum: 22
Division: 3.4
Remainder: 2
Power: 16
Precedence: 14 vs 20
Score: 15`,
    realWorldExample:
      'Calculating cart totals, paginating items with Math.ceil(total / pageSize), or highlighting alternating table rows using index % 2 === 0.',
    commonMistakes: [
      'Using ^ for exponentiation — in JS, ^ is bitwise XOR! Always use ** or Math.pow().',
      'Expecting 7 / 2 to return 3 like C/Java — in JS it returns 3.5. Use Math.floor(7 / 2) for integer division.'
    ],
    examQuestions: [
      {
        question: 'How do you perform integer division in JavaScript?',
        answer: 'Divide normally and apply Math.floor() (for positive numbers) or Math.trunc() (to drop decimals regardless of sign), e.g., Math.trunc(7 / 2) === 3.'
      }
    ],
    quickRevision: [
      'Use ** for powers, never ^ (bitwise XOR).',
      'Use % for remainders and even/odd tests.',
      'Division always produces floating-point numbers.'
    ],
    practiceQuiz: [
      {
        question: 'What is the result of 14 % 4 + 2 ** 3?',
        options: ['10', '8', '12', '6'],
        correctIndex: 0,
        explanation: '14 % 4 is 2 and 2 ** 3 is 8. 2 + 8 equals 10.'
      }
    ]
  },
  {
    id: 'm1-relational-operators',
    moduleId: 'mod-1',
    order: 9,
    title: 'Relational Operators',
    summary: 'Comparisons (<, >, <=, >=) and loose (==) vs strict (===) equality rules.',
    estimatedMinutes: 8,
    objectives: [
      'Use <, <=, >, >=, ==, ===, !=, and !== accurately.',
      'Explain why strict equality (===) is preferred over loose equality (==).',
      'Compare strings lexicographically.'
    ],
    explanation:
      'Relational (comparison) operators compare two values and always return a boolean (true or false). JavaScript offers two pairs of equality checks: loose equality (== / !=) converts operand types before comparing, while strict equality (=== / !==) checks both value AND data type with no conversion.',
    definitions: [
      { term: 'Loose Equality (==)', definition: 'Compares values after performing implicit type coercion (e.g., 5 == "5" is true).' },
      { term: 'Strict Equality (===)', definition: 'Compares both value and type with zero coercion (e.g., 5 === "5" is false).' }
    ],
    syntax: `5 === "5"   // false (different types)
5 == "5"    // true  (coerced)
5 !== "5"   // true
10 >= 10    // true`,
    codeExample: `console.log("5 == '5':", 5 == "5");
console.log("5 === '5':", 5 === "5");
console.log("null == undefined:", null == undefined);
console.log("null === undefined:", null === undefined);
console.log("'apple' < 'banana':", "apple" < "banana");
console.log("10 >= 10:", 10 >= 10);`,
    codeExplanation: [
      'Loose equality coerces "5" to 5 and returns true.',
      'Strict equality sees number vs string and returns false.',
      'null == undefined is a special spec rule returning true, whereas === returns false.',
      'Strings compare character by character using UTF-16 code units.'
    ],
    expectedOutput: `5 == '5': true
5 === '5': false
null == undefined: true
null === undefined: false
'apple' < 'banana': true
10 >= 10: true`,
    realWorldExample:
      'Checking user authentication roles (`user.role === "admin"`) strictly avoids coercion vulnerabilities.',
    commonMistakes: [
      'Using = (assignment) instead of === (comparison) inside an if condition.',
      'Comparing NaN === NaN (always returns false; use Number.isNaN()).',
      'Comparing numeric strings like "10" < "2" — this compares alphabetically ("1" < "2") and returns true!'
    ],
    examQuestions: [
      {
        question: 'Why should developers always prefer === over ==?',
        answer: '=== avoids hidden type coercion rules that cause bugs (such as 0 == "" and false == "0" both being true), making conditions predictable and easier to debug.'
      }
    ],
    quickRevision: [
      'Relational operators always return true or false.',
      'Always default to === and !==.',
      'NaN === NaN is always false.'
    ],
    practiceQuiz: [
      {
        question: 'What does "10" < "2" evaluate to in JavaScript?',
        options: ['false', 'true', 'NaN', 'TypeError'],
        correctIndex: 1,
        explanation: 'When both operands are strings, JavaScript compares character codes lexicographically: "1" (49) is less than "2" (50), so it returns true.'
      }
    ]
  },
  {
    id: 'm1-inc-dec',
    moduleId: 'mod-1',
    order: 10,
    title: 'Increment and Decrement Operators',
    summary: 'Prefix (++x, --x) vs postfix (x++, x--) behavior inside expressions and loops.',
    estimatedMinutes: 7,
    objectives: [
      'Differentiate prefix (++x) and postfix (x++) evaluation order.',
      'Trace tricky exam expressions combining ++ and --.'
    ],
    explanation:
      'The increment (++) and decrement (--) operators add or subtract 1 from a variable. When used alone on a line, prefix and postfix produce the exact same result. Inside a larger expression, however, prefix (++x) updates first and returns the NEW value, whereas postfix (x++) returns the OLD value first and updates immediately afterward.',
    definitions: [
      { term: 'Prefix (++x / --x)', definition: 'Changes the variable first, then evaluates to the updated value.' },
      { term: 'Postfix (x++ / x--)', definition: 'Evaluates to the current value first, then changes the variable.' }
    ],
    syntax: `let x = 5;
const a = ++x; // x becomes 6, a is 6
const b = x++; // b is 6, then x becomes 7`,
    codeExample: `let count = 5;
console.log("Postfix count++:", count++); // prints 5, becomes 6
console.log("After postfix:", count);     // 6

console.log("Prefix ++count:", ++count);  // becomes 7, prints 7

let a = 3;
let result = a++ + ++a; // 3 + 5
console.log("result:", result, "a:", a);`,
    codeExplanation: [
      'count++ returns 5 before incrementing count to 6.',
      '++count increments count to 7 before returning 7.',
      'In a++ + ++a with a = 3: left operand yields 3 (a becomes 4), right operand increments a to 5 and yields 5. Sum is 8.'
    ],
    expectedOutput: `Postfix count++: 5
After postfix: 6
Prefix ++count: 7
result: 8 a: 5`,
    realWorldExample:
      'Counters inside for loops (`for (let i = 0; i < n; i++)`) and tracking attempt numbers in quizzes.',
    commonMistakes: [
      'Writing x = x++ — this assigns the OLD value back to x, so x never actually changes!',
      'Using ++ on a const variable (throws a TypeError).'
    ],
    examQuestions: [
      {
        question: 'If let x = 4; what is logged by console.log(x++ + x++ + ++x)?',
        answer: 'First x++ gives 4 (x=5), second x++ gives 5 (x=6), third ++x increments to 7 and gives 7. Total: 4 + 5 + 7 = 16.'
      }
    ],
    quickRevision: [
      '++x = update then use.',
      'x++ = use then update.',
      'Never write x = x++ (it cancels the increment).'
    ],
    practiceQuiz: [
      {
        question: 'If let n = 5; what does console.log(n--); output, and what is n afterward?',
        options: ['4, then n=4', '5, then n=4', '5, then n=5', '4, then n=5'],
        correctIndex: 1,
        explanation: 'Postfix n-- returns the current value (5) first, then decrements n to 4.'
      }
    ]
  },
  {
    id: 'm1-if-else',
    moduleId: 'mod-1',
    order: 11,
    title: 'If and Else',
    summary: 'Binary branching control flow and the concise ternary operator.',
    estimatedMinutes: 7,
    objectives: [
      'Write conditional statements using if and else blocks.',
      'Simplify binary assignments using the ternary operator (? :).'
    ],
    explanation:
      'The if...else statement executes one block of code when a condition evaluates to truthy and an alternate block when it evaluates to falsy. Curly braces define the block scope. For simple two-way value selection, JavaScript also offers the conditional (ternary) operator: condition ? valueIfTrue : valueIfFalse.',
    definitions: [
      { term: 'Conditional Branching', definition: 'Choosing which code path to execute based on a boolean expression.' },
      { term: 'Ternary Operator', definition: 'A three-operand shorthand expression returning one of two values depending on a condition.' }
    ],
    syntax: `if (condition) {
  // runs if truthy
} else {
  // runs if falsy
}

const label = condition ? "Yes" : "No";`,
    codeExample: `const marks = 64;

if (marks >= 50) {
  console.log("Status: Passed");
} else {
  console.log("Status: Failed");
}

// Equivalent ternary expression
const result = marks >= 50 ? "Pass" : "Fail";
console.log("Ternary:", result);`,
    codeExplanation: [
      'Line 3 checks whether marks is at least 50.',
      'Because 64 >= 50 is true, the first block runs and the else block is skipped.',
      'Line 10 expresses the exact same choice in a single value-returning expression.'
    ],
    expectedOutput: `Status: Passed
Ternary: Pass`,
    realWorldExample:
      'Displaying "In Stock" or "Out of Stock" on an e-commerce product page based on inventory count.',
    commonMistakes: [
      'Placing a stray semicolon right after if (condition); which terminates the statement early.',
      'Deeply nesting ternary expressions until code becomes hard to read.'
    ],
    examQuestions: [
      {
        question: 'When should you use a ternary operator instead of an if...else block?',
        answer: 'Use a ternary when choosing between two short values in an expression (like assigning a variable or returning a value). Use if...else when running multi-statement blocks or complex logic.'
      }
    ],
    quickRevision: [
      'if runs on truthy conditions; else runs on falsy.',
      'Ternary syntax: condition ? exprIfTrue : exprIfFalse.',
      'Never put a semicolon directly after if (...).'
    ],
    practiceQuiz: [
      {
        question: 'What does const msg = 0 ? "Active" : "Inactive"; assign to msg?',
        options: ['"Active"', '"Inactive"', '0', 'undefined'],
        correctIndex: 1,
        explanation: '0 is falsy, so the ternary operator evaluates to the second branch: "Inactive".'
      }
    ]
  },
  {
    id: 'm1-else-if',
    moduleId: 'mod-1',
    order: 12,
    title: 'Else-if',
    summary: 'Chaining multiple mutually exclusive conditions in top-to-bottom priority order.',
    estimatedMinutes: 7,
    objectives: [
      'Build multi-branch decision ladders using else if.',
      'Order numeric range conditions properly so higher thresholds are not shadowed.'
    ],
    explanation:
      'When you have more than two possible outcomes, chain multiple conditions using else if. JavaScript evaluates conditions strictly from top to bottom and executes ONLY the first block that evaluates to true — ignoring all subsequent branches even if they are also true.',
    definitions: [
      { term: 'Else-If Ladder', definition: 'A sequential chain of mutually exclusive conditional checks evaluated top-down.' }
    ],
    syntax: `if (cond1) {
  // branch 1
} else if (cond2) {
  // branch 2
} else {
  // fallback
}`,
    codeExample: `const score = 84;
let grade;

if (score >= 90) {
  grade = "A";
} else if (score >= 80) {
  grade = "B";
} else if (score >= 70) {
  grade = "C";
} else if (score >= 50) {
  grade = "D";
} else {
  grade = "F";
}

console.log("Score:", score, "Grade:", grade);`,
    codeExplanation: [
      '90 is checked first (84 >= 90 is false).',
      '80 is checked next (84 >= 80 is true), so grade becomes "B".',
      'All remaining checks (70, 50, else) are skipped completely.'
    ],
    expectedOutput: `Score: 84 Grade: B`,
    realWorldExample:
      'University grading calculators, shipping tier discounts, and progressive tax brackets.',
    commonMistakes: [
      'Ordering thresholds ascending (checking >= 50 before >= 90) — a score of 95 would stop at the first match and get the wrong grade.',
      'Forgetting the final else fallback to handle unexpected values.'
    ],
    examQuestions: [
      {
        question: 'In an else-if ladder, what happens if two conditions are both true?',
        answer: 'Only the first true branch from the top executes; JavaScript skips the rest of the ladder.'
      }
    ],
    quickRevision: [
      'Conditions are evaluated top to bottom.',
      'Only the FIRST matching branch runs.',
      'Order descending thresholds (>= 90 before >= 80).'
    ],
    practiceQuiz: [
      {
        question: 'If score = 92, and the first check is if (score >= 50) "Pass" else if (score >= 90) "A", what happens?',
        options: ['Returns "A"', 'Returns "Pass"', 'Returns both', 'Throws an error'],
        correctIndex: 1,
        explanation: 'The first branch matches (92 >= 50) so JavaScript executes "Pass" and skips the rest of the ladder.'
      }
    ]
  },
  {
    id: 'm1-and-or',
    moduleId: 'mod-1',
    order: 13,
    title: 'AND and OR Operators',
    summary: 'Logical operators (&&, ||, !), short-circuit evaluation, and nullish coalescing (??).',
    estimatedMinutes: 9,
    objectives: [
      'Combine conditions with && (AND), || (OR), and ! (NOT).',
      'Trace short-circuit return values accurately (not just true/false).'
    ],
    explanation:
      'Logical operators combine multiple conditions. AND (&&) succeeds only when all operands are truthy; OR (||) succeeds when at least one operand is truthy; NOT (!) flips truthiness. Crucially, in JavaScript && and || do NOT always return a boolean — they short-circuit and return the actual operand value that decided the result.',
    definitions: [
      { term: 'Short-Circuit Evaluation', definition: 'Stopping evaluation early once the outcome is known: && returns the first falsy operand (or the last operand); || returns the first truthy operand (or the last operand).' },
      { term: 'Operator Precedence', definition: '! runs first, then &&, then ||.' }
    ],
    syntax: `a && b   // true if both truthy; returns first falsy or b
a || b   // true if either truthy; returns first truthy or b
!a       // logical negation (always boolean)`,
    codeExample: `const isLoggedIn = true;
const hasAccess = false;
console.log("Can enter:", isLoggedIn && hasAccess);
console.log("Either true:", isLoggedIn || hasAccess);
console.log("Negated:", !hasAccess);

// Short-circuit value returns
const displayName = "" || "Guest";
const greeting = isLoggedIn && "Welcome back!";
console.log("Display:", displayName);
console.log("Greeting:", greeting);`,
    codeExplanation: [
      'isLoggedIn && hasAccess returns false because the second value is falsy.',
      '"" || "Guest" returns "Guest" because "" is falsy so || falls through to the right operand.',
      'isLoggedIn && "Welcome back!" evaluates both and returns the last operand.'
    ],
    expectedOutput: `Can enter: false
Either true: true
Negated: true
Display: Guest
Greeting: Welcome back!`,
    realWorldExample:
      'Conditional rendering in UI (`isLoading && <Spinner />`) or providing default settings (`userTheme || "light"`).',
    commonMistakes: [
      'Writing if (x === 1 || 2) — because 2 is truthy, this is always true! Write if (x === 1 || x === 2).',
      'Using || for numeric defaults when 0 is valid (`0 || 10` returns 10). Use nullish coalescing `0 ?? 10` instead.'
    ],
    examQuestions: [
      {
        question: 'Explain short-circuit evaluation with an example of both && and ||.',
        answer: 'In false && fn(), fn() is never called because && already knows the result is false. In "Ali" || "Guest", "Guest" is skipped and "Ali" is returned immediately.'
      }
    ],
    quickRevision: [
      '&& returns first falsy value, else last value.',
      '|| returns first truthy value, else last value.',
      'Precedence: ! > && > ||.'
    ],
    practiceQuiz: [
      {
        question: 'What does "hello" && 0 && "world" evaluate to?',
        options: ['"hello"', '0', '"world"', 'false'],
        correctIndex: 1,
        explanation: '&& stops at and returns the first falsy value encountered, which is 0.'
      }
    ]
  },
  {
    id: 'm1-switch',
    moduleId: 'mod-1',
    order: 14,
    title: 'Switch Statement',
    summary: 'Multi-way exact matching using switch, case, break, fall-through, and default.',
    estimatedMinutes: 8,
    objectives: [
      'Write clean switch statements comparing a single expression against multiple values.',
      'Prevent unintentional fall-through using break.',
      'Group multiple cases intentionally when they share logic.'
    ],
    explanation:
      'A switch statement evaluates an expression once and compares it using strict equality (===) against each case label. When a match is found, JavaScript runs statements until it hits a break keyword or the end of the switch block. If no case matches, the optional default block executes.',
    definitions: [
      { term: 'Fall-Through', definition: 'When execution continues into subsequent case blocks because a break statement was omitted.' },
      { term: 'default Case', definition: 'Fallback branch executed when none of the case values strictly match.' }
    ],
    syntax: `switch (expression) {
  case value1:
    // code
    break;
  default:
    // fallback
}`,
    codeExample: `const day = "Saturday";

switch (day) {
  case "Monday":
  case "Tuesday":
  case "Wednesday":
    console.log("Weekday study session");
    break;
  case "Saturday":
  case "Sunday":
    console.log("Weekend mock exam");
    break;
  default:
    console.log("Invalid day");
}`,
    codeExplanation: [
      'switch compares "Saturday" using strict equality (===) against each case.',
      'Saturday matches and intentionally falls through into Sunday’s shared code.',
      'break exits the switch block so default does not run.'
    ],
    expectedOutput: `Weekend mock exam`,
    realWorldExample:
      'Routing menu actions, HTTP status code descriptions (200, 404, 500), or keyboard arrow handlers.',
    commonMistakes: [
      'Forgetting break causes unintentional fall-through executing the next case too.',
      'Expecting loose equality — switch uses ===, so case 1: will NOT match "1".'
    ],
    examQuestions: [
      {
        question: 'Does switch use loose (==) or strict (===) equality? Explain what happens when break is omitted.',
        answer: 'switch uses strict equality (===). Omitting break causes fall-through, meaning subsequent case bodies execute even if their labels do not match.'
      }
    ],
    quickRevision: [
      'switch compares using === (strict equality).',
      'Use break to stop fall-through.',
      'Stack empty cases to share one block of logic.'
    ],
    practiceQuiz: [
      {
        question: 'Which equality check does a JavaScript switch statement use?',
        options: ['Loose equality (==)', 'Strict equality (===)', 'Object.is()', 'Abstract comparison'],
        correctIndex: 1,
        explanation: 'switch matches cases using strict equality (===), so types must match as well as values.'
      }
    ]
  },
  {
    id: 'm1-loops',
    moduleId: 'mod-1',
    order: 15,
    title: 'Loops (for, while, do-while, for...of, for...in)',
    summary: 'All five core JavaScript loop constructs and when to pick each one.',
    estimatedMinutes: 14,
    objectives: [
      'Write for, while, and do...while loops accurately without infinite loops.',
      'Iterate array/string values with for...of and object keys with for...in.',
      'Control iteration flow with break and continue.'
    ],
    explanation:
      'Loops repeat a block of code multiple times without duplicating statements. JavaScript gives you five main loop styles:\n• for loop: Best when you know the exact number of iterations.\n• while loop: Runs while a condition remains true (checks BEFORE running).\n• do...while loop: Always executes at least ONCE (checks AFTER running).\n• for...of loop: Cleanly loops over VALUES of iterables (arrays, strings, Sets, Maps).\n• for...in loop: Loops over enumerable property KEYS of an object.',
    definitions: [
      { term: 'break', definition: 'Immediately terminates the innermost loop.' },
      { term: 'continue', definition: 'Skips the remainder of the current iteration and jumps to the next one.' },
      { term: 'for...of vs for...in', definition: 'for...of gives VALUES of iterables; for...in gives KEYS (property names) of objects.' }
    ],
    syntax: `// 1. for          2. while         3. do...while
for (let i=0; i<3; i++) {}
while (cond) {}
do {} while (cond);

// 4. for...of (values)   5. for...in (keys)
for (const item of arr) {}
for (const key in obj) {}`,
    codeExample: `// 1. for loop
for (let i = 1; i <= 3; i++) console.log("for:", i);

// 2. while loop
let w = 0;
while (w < 2) { console.log("while:", w); w++; }

// 3. do...while (runs at least once!)
let d = 5;
do { console.log("do-while ran with d =", d); } while (d < 3);

// 4. for...of (values of array)
for (const lang of ["HTML", "CSS", "JS"]) {
  console.log("for...of:", lang);
}

// 5. for...in (keys of object)
const user = { name: "Nazeer", course: "CSC-352" };
for (const key in user) {
  console.log("for...in:", key, "=", user[key]);
}`,
    codeExplanation: [
      'for runs for i = 1, 2, 3 using initializer, condition, and increment.',
      'while checks w < 2 before each pass and logs 0 and 1.',
      'do...while logs once even though d < 3 is false from the start.',
      'for...of pulls each element value directly from the array.',
      'for...in pulls each property name ("name", "course") from the object.'
    ],
    expectedOutput: `for: 1
for: 2
for: 3
while: 0
while: 1
do-while ran with d = 5
for...of: HTML
for...of: CSS
for...of: JS
for...in: name = Nazeer
for...in: course = CSC-352`,
    realWorldExample:
      'Rendering lists of products (for...of), inspecting dynamic API object fields (for...in), retrying input prompts (do...while), or stepping through fixed quiz questions (for).',
    commonMistakes: [
      'Creating an infinite while loop by forgetting to update the loop counter.',
      'Using for...in on arrays — it iterates string indices ("0", "1") and inherited properties; prefer for...of for arrays.',
      'Using for...of directly on a plain object — plain objects are not iterable and throw a TypeError.'
    ],
    examQuestions: [
      {
        question: 'Compare while and do...while loops.',
        answer: 'A while loop is entry-controlled: it tests the condition first, so it may run 0 times. A do...while loop is exit-controlled: it executes the body first and tests afterward, guaranteeing at least 1 execution.'
      },
      {
        question: 'Differentiate between for...of and for...in.',
        answer: 'for...of iterates over VALUES of iterable collections (arrays, strings, Maps, Sets). for...in iterates over enumerable property KEYS of objects.'
      }
    ],
    quickRevision: [
      'for = known count; while = entry-controlled; do...while = exit-controlled (≥1 run).',
      'for...of → VALUES (arrays, strings).',
      'for...in → KEYS (objects).',
      'break exits loop; continue skips current pass.'
    ],
    practiceQuiz: [
      {
        question: 'Which loop is guaranteed to execute its body at least once even if the condition is initially false?',
        options: ['for', 'while', 'do...while', 'for...of'],
        correctIndex: 2,
        explanation: 'do...while evaluates its condition at the end of the block, ensuring one guaranteed execution.'
      },
      {
        question: 'What does for...in iterate over?',
        options: ['Element values only', 'Enumerable property keys', 'Promise results', 'Numeric indices only'],
        correctIndex: 1,
        explanation: 'for...in iterates over all enumerable string property keys of an object.'
      }
    ]
  },
  {
    id: 'm1-scope',
    moduleId: 'mod-1',
    order: 16,
    title: 'Scope',
    summary: 'Global scope, function scope, block scope, lexical scope, and hoisting basics.',
    estimatedMinutes: 10,
    objectives: [
      'Distinguish global, function, and block scope.',
      'Trace variable shadowing and the scope chain.',
      'Explain how var behaves differently from let/const inside blocks.'
    ],
    explanation:
      'Scope determines where variables and functions are accessible in your code. JavaScript uses lexical (static) scope: inner scopes can access variables declared in outer scopes, but outer scopes cannot look inside inner scopes. The three scope levels are Global (accessible everywhere), Function (confined to a function body), and Block (confined to { } for let and const).',
    definitions: [
      { term: 'Scope Chain', definition: 'The hierarchy JavaScript walks outward from the current scope to the global scope when resolving a variable name.' },
      { term: 'Variable Shadowing', definition: 'Declaring an inner variable with the same name as an outer variable, temporarily hiding the outer one.' },
      { term: 'Hoisting', definition: 'JavaScript’s behavior of moving declarations to the top of their scope before execution (var initializes as undefined; let/const enter TDZ).' }
    ],
    syntax: `const globalVar = "global";
function test() {
  const fnVar = "function";
  if (true) {
    const blockVar = "block";
    var leaked = "function-scoped";
  }
  console.log(leaked); // works
}`,
    codeExample: `const course = "Global CSC-352";

function showScope() {
  const course = "Shadowed Function Scope";
  if (true) {
    let blockOnly = "Hidden outside if";
    var leakedVar = "Escapes if block!";
    console.log("Inside if:", course, "|", blockOnly);
  }
  console.log("After if:", leakedVar);
}

showScope();
console.log("Global:", course);`,
    codeExplanation: [
      'Line 1 declares a global course variable.',
      'Line 4 shadows course inside showScope() without changing the global one.',
      'blockOnly (let) is restricted to the if block, while leakedVar (var) leaks out to function scope.',
      'Line 14 still prints the untouched global variable.'
    ],
    expectedOutput: `Inside if: Shadowed Function Scope | Hidden outside if
After if: Escapes if block!
Global: Global CSC-352`,
    realWorldExample:
      'Avoiding global variables prevents third-party scripts and different modules from accidentally overwriting each other’s state.',
    commonMistakes: [
      'Forgetting let/const when assigning inside a function, which accidentally creates a global variable in sloppy mode.',
      'Expecting var declared inside a for loop or if block to stay private to that block.'
    ],
    examQuestions: [
      {
        question: 'Explain lexical scope and the difference between function scope and block scope.',
        answer: 'Lexical scope means accessibility is determined by where code is physically written. Function scope limits variables (like var) to the enclosing function, while block scope limits variables (let, const) to any surrounding { } block such as if or for.'
      }
    ],
    quickRevision: [
      'Global → Function → Block (inner sees outer, not vice versa).',
      'let/const are block-scoped; var is function-scoped.',
      'Shadowing hides outer variables with the same name.'
    ],
    practiceQuiz: [
      {
        question: 'What is logged by: { var a = 1; let b = 2; } console.log(typeof a, typeof b);',
        options: ['"number" "number"', '"number" "undefined"', '"undefined" "undefined"', 'ReferenceError on a'],
        correctIndex: 1,
        explanation: 'var ignores block braces so a is 1 ("number"). let is block-scoped so b is not defined outside (typeof undeclared variable returns "undefined").'
      }
    ]
  },
  {
    id: 'm1-functions',
    moduleId: 'mod-1',
    order: 17,
    title: 'Functions',
    summary: 'Function declarations, parameters vs arguments, return values, and default parameters.',
    estimatedMinutes: 10,
    objectives: [
      'Define and invoke reusable functions with parameters and return statements.',
      'Distinguish parameters (definition) from arguments (call site).',
      'Compare function declarations vs function expressions.'
    ],
    explanation:
      'Functions are reusable blocks of code designed to perform a specific task. They help avoid repetition (DRY — Don’t Repeat Yourself). Functions declared with the function keyword are hoisted (callable before their line in the file). A function without an explicit return statement returns undefined.',
    definitions: [
      { term: 'Parameter', definition: 'Named placeholder variable listed inside the function definition parentheses.' },
      { term: 'Argument', definition: 'Actual value passed to a function when it is called.' },
      { term: 'Return Value', definition: 'The output sent back to the caller; immediately exits the function.' }
    ],
    syntax: `function add(a, b) {
  return a + b;
}
const sum = add(4, 6); // 10`,
    codeExample: `console.log("Hoisted call:", calculateArea(5, 3));

function calculateArea(width, height) {
  return width * height;
}

function greet(name = "Student") {
  return "Welcome, " + name + "!";
}

console.log(greet("Sara"));
console.log(greet());`,
    codeExplanation: [
      'Line 1 calls calculateArea() before its declaration — allowed because function declarations are hoisted.',
      'Line 7 sets a default parameter name = "Student" used when no argument is supplied.',
      'Lines 11–12 show calling greet() with and without an argument.'
    ],
    expectedOutput: `Hoisted call: 15
Welcome, Sara!
Welcome, Student!`,
    realWorldExample:
      'Utility helpers like formatCurrency(amount), validateEmail(str), and calculateGPA(grades) keep code modular and testable.',
    commonMistakes: [
      'Forgetting the return keyword and wondering why the caller gets undefined.',
      'Writing unreachable code after a return statement.'
    ],
    examQuestions: [
      {
        question: 'Differentiate between a function declaration and a function expression.',
        answer: 'A function declaration starts with the function keyword and a name; it is fully hoisted. A function expression assigns a function to a variable and is NOT hoisted as a callable function before assignment.'
      }
    ],
    quickRevision: [
      'Parameters = placeholders; Arguments = actual values.',
      'Function declarations are hoisted.',
      'Missing return yields undefined.'
    ],
    practiceQuiz: [
      {
        question: 'What does a function return if it has no return statement?',
        options: ['null', '0', 'undefined', 'false'],
        correctIndex: 2,
        explanation: 'Every JavaScript function implicitly returns undefined unless a return value is specified.'
      }
    ]
  },
  {
    id: 'm1-arrow-functions',
    moduleId: 'mod-1',
    order: 18,
    title: 'Arrow Functions',
    summary: 'Concise ES6 function syntax, implicit returns, and lexical this behavior.',
    estimatedMinutes: 8,
    objectives: [
      'Convert traditional functions into concise arrow functions.',
      'Use implicit return for single expressions and wrap object literals in parentheses.',
      'Explain why arrow functions inherit this lexically.'
    ],
    explanation:
      'Arrow functions (=>) provide a shorter syntax for writing function expressions. Single-expression arrow functions automatically return the expression without writing return or curly braces. Unlike regular functions, arrow functions do NOT bind their own this keyword — they inherit this from their surrounding lexical scope.',
    definitions: [
      { term: 'Implicit Return', definition: 'Omitting { } and return in a single-expression arrow function so the expression value is returned automatically.' },
      { term: 'Lexical this', definition: 'Arrow functions capture this from the enclosing scope where they are defined rather than how they are called.' }
    ],
    syntax: `const double = n => n * 2;
const add = (a, b) => a + b;
const makeUser = name => ({ name });`,
    codeExample: `const square = n => n * n;
const add = (a, b) => a + b;
const makePoint = (x, y) => ({ x, y });

console.log("Square:", square(6));
console.log("Add:", add(10, 15));
console.log("Point:", makePoint(3, 4));

const nums = [1, 2, 3, 4];
console.log("Doubled:", nums.map(n => n * 2));`,
    codeExplanation: [
      'Line 1 omits parentheses around a single parameter and implicitly returns n * n.',
      'Line 3 wraps the returned object literal in ({ }) so JavaScript does not mistake { } for a function body.',
      'Line 10 uses an arrow function cleanly as a callback to map().'
    ],
    expectedOutput: `Square: 36
Add: 25
Point: { x: 3, y: 4 }
Doubled: [ 2, 4, 6, 8 ]`,
    realWorldExample:
      'Array callbacks (map, filter, reduce), React event handlers, and Promise .then() chains almost universally use arrow functions.',
    commonMistakes: [
      'Returning an object literal without parentheses: const fn = () => { a: 1 }; returns undefined.',
      'Adding curly braces { n * 2 } without writing return.'
    ],
    examQuestions: [
      {
        question: 'List three differences between regular functions and arrow functions.',
        answer: '1) Arrow functions have no own this (lexical this). 2) Arrow functions do not have their own arguments object. 3) Arrow functions cannot be called as constructors with new.'
      }
    ],
    quickRevision: [
      'No { } means implicit return.',
      'Return object literals using ({ key: value }).',
      'Arrow functions inherit this lexically and cannot use new.'
    ],
    practiceQuiz: [
      {
        question: 'What does const f = () => { x: 10 }; return when called?',
        options: ['{ x: 10 }', '10', 'undefined', 'SyntaxError'],
        correctIndex: 2,
        explanation: 'Curly braces start a function body, making x: a label statement with no return value, so it returns undefined.'
      }
    ]
  },
  {
    id: 'm1-anonymous-functions',
    moduleId: 'mod-1',
    order: 19,
    title: 'Anonymous Functions',
    summary: 'Nameless functions used as callbacks, function expressions, and IIFEs.',
    estimatedMinutes: 7,
    objectives: [
      'Identify anonymous functions in callbacks, timers, and expressions.',
      'Understand Immediately Invoked Function Expressions (IIFEs).'
    ],
    explanation:
      'An anonymous function is a function without a declared name. Because functions are first-class values in JavaScript, anonymous functions are routinely assigned to variables, passed directly as callback arguments (to setTimeout, addEventListener, map), or invoked immediately as an IIFE to create a private scope.',
    definitions: [
      { term: 'Callback Function', definition: 'A function passed into another function to be executed later.' },
      { term: 'IIFE', definition: 'Immediately Invoked Function Expression: (function() { ... })() runs immediately upon definition.' }
    ],
    syntax: `// As a callback
setTimeout(function() {
  console.log("Done");
}, 500);

// IIFE
(function() {
  const secret = "isolated";
})();`,
    codeExample: `// Assigned to a variable
const multiply = function(a, b) {
  return a * b;
};
console.log("Multiply:", multiply(4, 5));

// Passed as a callback
const numbers = [2, 4, 6];
const tripled = numbers.map(function(n) {
  return n * 3;
});
console.log("Tripled:", tripled);

// IIFE for isolated scope
const message = (function(name) {
  return "IIFE executed for " + name;
})("CSC-352");
console.log(message);`,
    codeExplanation: [
      'Lines 2–4 assign an anonymous function expression to multiply.',
      'Lines 9–11 pass an unnamed callback straight into numbers.map().',
      'Lines 15–17 wrap a function in parentheses and execute it immediately with ("CSC-352").'
    ],
    expectedOutput: `Multiply: 20
Tripled: [ 6, 12, 18 ]
IIFE executed for CSC-352`,
    realWorldExample:
      'Button click handlers (`btn.addEventListener("click", function() { ... })`) and one-off array transformations use anonymous functions constantly.',
    commonMistakes: [
      'Writing a standalone anonymous function declaration without wrapping it in () or assigning it (throws SyntaxError).',
      'Trying to remove an anonymous event listener later — removeEventListener requires a named function reference!'
    ],
    examQuestions: [
      {
        question: 'Why are anonymous functions not suitable when you later need removeEventListener()?',
        answer: 'removeEventListener() requires passing the exact same function reference that was added. Anonymous inline functions create a new reference each time, so they cannot be matched and removed.'
      }
    ],
    quickRevision: [
      'Anonymous = function without a name.',
      'Common in callbacks, expressions, and IIFEs.',
      'Cannot be removed with removeEventListener() unless saved in a variable.'
    ],
    practiceQuiz: [
      {
        question: 'What does IIFE stand for?',
        options: [
          'Internal Inline Function Execution',
          'Immediately Invoked Function Expression',
          'Iterative Index Function Engine',
          'Inherited Interface Function Event'
        ],
        correctIndex: 1,
        explanation: 'An IIFE (Immediately Invoked Function Expression) executes right after it is defined, commonly to isolate variables.'
      }
    ]
  }
];
