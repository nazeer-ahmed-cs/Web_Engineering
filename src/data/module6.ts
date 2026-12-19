import { Topic } from '../types/course';

export const module6Topics: Topic[] = [
  {
    id: 'm6-template-literals',
    moduleId: 'mod-6',
    order: 1,
    title: 'Template Literals',
    summary: 'Backtick strings with ${expression} interpolation and native multiline support.',
    estimatedMinutes: 7,
    objectives: [
      'Replace clunky + concatenation with clean template literals.',
      'Embed expressions and create multiline strings effortlessly.'
    ],
    explanation:
      'Template literals use backticks (`) instead of single or double quotes. They let you embed any JavaScript expression directly inside ${...} placeholders and preserve line breaks natively without \\n escape sequences.',
    definitions: [
      { term: 'Interpolation', definition: 'Inserting evaluated expressions directly inside a string using ${expression}.' }
    ],
    syntax: 'const msg = `Student: ${name}, Score: ${score + 5}%`;',
    codeExample: `const name = "Ayesha";
const marks = 86;
const status = marks >= 50 ? "Pass" : "Fail";

const summary = \`Report Card
Student: \${name}
Marks: \${marks}/100
Result: \${status}\`;

console.log(summary);`,
    codeExplanation: [
      'Backticks preserve newlines cleanly across lines 5–8.',
      '${name}, ${marks}, and ${status} evaluate and insert directly into the string.'
    ],
    expectedOutput: `Report Card
Student: Ayesha
Marks: 86/100
Result: Pass`,
    realWorldExample:
      'Constructing dynamic API URLs (`https://api.site.com/users/${id}`) and formatted notification messages.',
    commonMistakes: [
      'Using single quotes \'Hello ${name}\' instead of backticks `Hello ${name}` — interpolation is completely ignored in regular quotes!'
    ],
    examQuestions: [
      {
        question: 'Compare traditional string concatenation with ES6 template literals.',
        answer: 'Template literals use backticks, support direct ${expr} interpolation, preserve multiline formatting natively, and eliminate awkward quote escaping and + operators.'
      }
    ],
    quickRevision: [
      'Use backticks ` ` (not quotes).',
      'Any JS expression works inside ${...}.',
      'Supports native multiline strings.'
    ],
    comparison: {
      traditionalLabel: 'Traditional JS (ES5)',
      traditionalCode: 'var msg = "Hello, " + name + "!\\nScore: " + (score + 5);',
      modernLabel: 'ES6 Template Literal',
      modernCode: 'const msg = `Hello, ${name}!\\nScore: ${score + 5}`;',
      takeaway: 'Cleaner, readable interpolation and native multi-line text with zero + chains.'
    },
    practiceQuiz: [
      {
        question: 'What does \'Total: ${2 + 3}\' evaluate to (single quotes)?',
        options: ['"Total: 5"', '"Total: ${2 + 3}"', 'SyntaxError', '5'],
        correctIndex: 1,
        explanation: 'Single quotes do NOT perform interpolation; only backticks (`) evaluate ${...}.'
      }
    ]
  },
  {
    id: 'm6-arrow-functions',
    moduleId: 'mod-6',
    order: 2,
    title: 'Arrow Functions (ES6)',
    summary: 'Comparing ES5 functions and ES6 arrow functions, implicit returns, and lexical this.',
    estimatedMinutes: 8,
    objectives: [
      'Compare ES5 function expressions with ES6 arrow functions side by side.',
      'Explain when NOT to use arrow functions (object methods needing this, constructors).'
    ],
    explanation:
      'ES6 arrow functions dramatically simplify short callbacks and preserve lexical this from the enclosing scope, solving the notorious ES5 `var self = this;` workaround inside setTimeout and array callbacks.',
    definitions: [
      { term: 'Lexical this', definition: 'Arrow functions reuse the `this` value of the surrounding scope instead of creating a new one.' }
    ],
    syntax: `const add = (a, b) => a + b;`,
    codeExample: `const team = {
  name: "Web Eng",
  members: ["Ali", "Sara"],
  print() {
    // Arrow inherits this === team!
    this.members.forEach(m => console.log(this.name + ": " + m));
  }
};
team.print();`,
    codeExplanation: [
      'Inside print(), this refers to team.',
      'Because the forEach callback is an arrow function, it inherits team as this.'
    ],
    expectedOutput: `Web Eng: Ali
Web Eng: Sara`,
    realWorldExample:
      'Keeping component context intact inside event callbacks and array transformations.',
    commonMistakes: [
      'Using an arrow function directly as an object method (`obj = { greet: () => this.name }`) — `this` becomes window/undefined!'
    ],
    examQuestions: [
      {
        question: 'Why did ES6 arrow functions eliminate the need for var self = this;?',
        answer: 'Regular callbacks rebind their own this (often undefined or window). Arrow functions inherit this lexically from the outer method automatically.'
      }
    ],
    quickRevision: [
      'Shorter syntax + implicit single-expression return.',
      'Lexical this (no own this, arguments, or new).',
      'Great for callbacks; avoid for constructors and object methods.'
    ],
    comparison: {
      traditionalLabel: 'Traditional JS (ES5)',
      traditionalCode: 'var self = this;\narr.map(function(x) { return x * self.factor; });',
      modernLabel: 'ES6 Arrow Function',
      modernCode: 'arr.map(x => x * this.factor);',
      takeaway: 'Eliminates boilerplate and automatically preserves surrounding `this`.'
    },
    practiceQuiz: [
      {
        question: 'Which statement is true about ES6 arrow functions?',
        options: ['They can be called with new', 'They have their own arguments object', 'They inherit this lexically', 'They are hoisted like declarations'],
        correctIndex: 2,
        explanation: 'Arrow functions capture `this` from the enclosing scope and cannot be used as constructors.'
      }
    ]
  },
  {
    id: 'm6-classes',
    moduleId: 'mod-6',
    order: 3,
    title: 'Classes',
    summary: 'ES6 class syntax, constructor(), methods, inheritance with extends/super, and static methods.',
    estimatedMinutes: 10,
    objectives: [
      'Define classes with constructors and instance methods.',
      'Implement inheritance using extends and super().'
    ],
    explanation:
      'ES6 classes provide clean, familiar object-oriented syntax over JavaScript’s existing prototype-based inheritance. Inside a class, constructor() initializes each new instance, methods live cleanly on the prototype, and extends + super() enable inheritance.',
    definitions: [
      { term: 'constructor()', definition: 'Special method invoked automatically when creating an instance with `new`.' },
      { term: 'extends & super()', definition: 'extends creates a subclass; super() calls the parent constructor before using `this`.' },
      { term: 'static Method', definition: 'Method called on the class itself rather than on an instance.' }
    ],
    syntax: `class Student extends Person {
  constructor(name, roll) {
    super(name);
    this.roll = roll;
  }
}`,
    codeExample: `class Person {
  constructor(name) {
    this.name = name;
  }
  greet() {
    return "Hi, I'm " + this.name;
  }
}

class Student extends Person {
  constructor(name, course) {
    super(name); // MUST call before using this
    this.course = course;
  }
  info() {
    return this.greet() + " studying " + this.course;
  }
}

const s = new Student("Bilal", "CSC-352");
console.log(s.info());`,
    codeExplanation: [
      'Student inherits greet() from Person via extends.',
      'super(name) initializes the parent class’s this.name property.',
      'new Student(...) creates an instance with both inherited and subclass methods.'
    ],
    expectedOutput: `Hi, I'm Bilal studying CSC-352`,
    realWorldExample:
      'Custom Error subclasses (`class ValidationError extends Error`), game entities, and data models.',
    commonMistakes: [
      'Accessing `this` inside a subclass constructor before calling `super()` (throws ReferenceError).',
      'Forgetting `new` when instantiating a class (throws TypeError).'
    ],
    examQuestions: [
      {
        question: 'Are ES6 classes a brand-new inheritance model in JavaScript?',
        answer: 'No. They are cleaner syntactic sugar over JavaScript’s existing prototype-based inheritance.'
      }
    ],
    quickRevision: [
      'Class syntax wraps prototypes cleanly.',
      'Always call super() before using this in a subclass constructor.',
      'Classes are NOT hoisted like function declarations.'
    ],
    comparison: {
      traditionalLabel: 'Traditional Prototype (ES5)',
      traditionalCode: 'function Student(name) { this.name = name; }\nStudent.prototype.greet = function() { return "Hi " + this.name; };',
      modernLabel: 'ES6 Class',
      modernCode: 'class Student {\n  constructor(name) { this.name = name; }\n  greet() { return `Hi ${this.name}`; }\n}',
      takeaway: 'Groups constructor, prototype methods, and inheritance cleanly in one readable block.'
    },
    practiceQuiz: [
      {
        question: 'In a subclass constructor, what must be called before referencing `this`?',
        options: ['parent()', 'base()', 'super()', 'init()'],
        correctIndex: 2,
        explanation: 'Calling super() initializes `this` via the parent constructor before subclass properties are assigned.'
      }
    ]
  },
  {
    id: 'm6-modules',
    moduleId: 'mod-6',
    order: 4,
    title: 'Modules',
    summary: 'Splitting code cleanly across files with ES6 export, export default, and import.',
    estimatedMinutes: 8,
    objectives: [
      'Distinguish named exports from default exports.',
      'Import modules cleanly using ES6 import syntax and <script type="module">.'
    ],
    explanation:
      'ES6 Modules let you split large applications into small, reusable, private files. Everything inside a module is scoped privately by default — only values explicitly marked with export are visible to other files. Each file can have multiple named exports and at most ONE default export.',
    definitions: [
      { term: 'Named Export', definition: 'export const x = 1; — imported using exact name inside curly braces: import { x } from "./file.js".' },
      { term: 'Default Export', definition: 'export default function() {} — one per file; imported without braces under any name.' }
    ],
    syntax: `// math.js
export const PI = 3.14;
export default function add(a, b) { return a + b; }

// app.js
import add, { PI } from './math.js';`,
    codeExample: `// Simulating module exports & imports conceptually
const mathModule = {
  PI: 3.14159,
  add: (a, b) => a + b,
  square: (n) => n * n
};

// Destructuring mirrors named import syntax!
const { PI, add, square } = mathModule;
console.log("PI:", PI);
console.log("add(3,4):", add(3, 4));
console.log("square(5):", square(5));`,
    codeExplanation: [
      'ES modules automatically run in strict mode.',
      'HTML loads module entry files with <script type="module" src="main.js"></script>.'
    ],
    expectedOutput: `PI: 3.14159
add(3,4): 7
square(5): 25`,
    realWorldExample:
      'Every modern React, Vite, or Node.js codebase separates data, hooks, utilities, and UI components into dedicated ES modules.',
    commonMistakes: [
      'Using curly braces for a default export (`import { add } from "./math.js"` when add is default).',
      'Trying to have two `export default` statements in a single file.'
    ],
    examQuestions: [
      {
        question: 'Compare named exports and default exports.',
        answer: 'A module can have many named exports (imported by exact name in { }, optionally renamed with as) and at most one default export (imported without braces under any chosen name).'
      }
    ],
    quickRevision: [
      'Named exports → import { exactName }.',
      'Default export (max 1/file) → import anyName.',
      'Use <script type="module"> in browsers.'
    ],
    comparison: {
      traditionalLabel: 'CommonJS / Global Scripts',
      traditionalCode: 'const { add } = require("./math");\nmodule.exports = { add };',
      modernLabel: 'ES6 Modules',
      modernCode: 'import { add } from "./math.js";\nexport const add = (a, b) => a + b;',
      takeaway: 'Standardized, statically analyzable syntax supported natively in browsers and modern Node.js.'
    },
    practiceQuiz: [
      {
        question: 'How many default exports may a single ES6 module file contain?',
        options: ['Unlimited', 'Two', 'At most one', 'Zero'],
        correctIndex: 2,
        explanation: 'Each ES6 module can declare at most one export default.'
      }
    ]
  },
  {
    id: 'm6-enhanced-object-literals',
    moduleId: 'mod-6',
    order: 5,
    title: 'Enhanced Object Literals',
    summary: 'Property shorthand, concise method definitions, and computed property names.',
    estimatedMinutes: 7,
    objectives: [
      'Use property shorthand `{ name }` when key and variable names match.',
      'Define concise methods and computed dynamic keys `[key]: value`.'
    ],
    explanation:
      'ES6 streamlined object literal syntax in three ways: (1) Property shorthand omits repeated key: key, (2) Method shorthand omits `: function`, and (3) Computed property names allow dynamic expressions inside `[ ]` right inside the object literal.',
    definitions: [
      { term: 'Computed Property Name', definition: 'Wrapping an expression in square brackets `[expr]: val` to compute an object key dynamically.' }
    ],
    syntax: `const key = "score";
const student = {
  name,
  [key]: 95,
  greet() { return \`Hi \${this.name}\`; }
};`,
    codeExample: `const name = "Zain";
const dynamicField = "course";

const student = {
  name,                   // shorthand
  [dynamicField]: "CSC-352", // computed key
  greet() {               // concise method
    return \`\${this.name} enrolled in \${this.course}\`;
  }
};

console.log(student);
console.log(student.greet());`,
    codeExplanation: [
      'name automatically creates name: "Zain".',
      '[dynamicField] evaluates to the key "course".',
      'greet() defines a full object method without the function keyword.'
    ],
    expectedOutput: `{ name: 'Zain', course: 'CSC-352', greet: [Function: greet] }
Zain enrolled in CSC-352`,
    realWorldExample:
      'Updating dynamic form fields cleanly in React: `setForm({ ...form, [e.target.name]: e.target.value })`.',
    commonMistakes: [
      'Forgetting square brackets around a variable key inside an object literal (`{ dynamicField: "x" }` creates literal key "dynamicField").'
    ],
    examQuestions: [
      {
        question: 'Name the three ES6 enhancements to object literals.',
        answer: '1) Property value shorthand. 2) Concise method syntax (omitting : function). 3) Computed property keys using [expression].'
      }
    ],
    quickRevision: [
      '{ x } === { x: x }.',
      '{ greet() {} } omits : function.',
      '{ [key]: val } creates dynamic key names.'
    ],
    comparison: {
      traditionalLabel: 'Traditional JS (ES5)',
      traditionalCode: 'var obj = { name: name, greet: function() {} };\nobj[key] = value;',
      modernLabel: 'ES6 Enhanced Object Literal',
      modernCode: 'const obj = { name, [key]: value, greet() {} };',
      takeaway: 'Eliminates repetitive key: key pairs and separate bracket assignments.'
    },
    practiceQuiz: [
      {
        question: 'What is the resulting object of const k = "id"; const o = { [k]: 42 };?',
        options: ['{ k: 42 }', '{ id: 42 }', '{ "[k]": 42 }', 'SyntaxError'],
        correctIndex: 1,
        explanation: 'Computed property brackets evaluate k to "id", producing { id: 42 }.'
      }
    ]
  },
  {
    id: 'm6-object-destructuring',
    moduleId: 'mod-6',
    order: 6,
    title: 'Object Destructuring',
    summary: 'Unpacking object properties into local variables with renaming and defaults.',
    estimatedMinutes: 8,
    objectives: [
      'Extract properties directly from objects by key name.',
      'Rename extracted variables and supply default values.'
    ],
    explanation:
      'Object destructuring unpacks properties from an object into individual variables in a single clean line. Matches happen by property NAME (order doesn’t matter). You can also rename variables (`name: fullName`), set defaults (`role = "student"`), and destructure directly in function parameters.',
    definitions: [
      { term: 'Default Value', definition: 'Fallback used only when the property is undefined (not null).' }
    ],
    syntax: `const { name: fullName, role = "student" } = user;`,
    codeExample: `const student = { name: "Hira", gpa: 3.85, dept: "CS" };

const { name, gpa, semester = 5 } = student;
const { name: studentName } = student;

console.log(name, gpa, "Sem:", semester);
console.log("Renamed:", studentName);

function display({ name, dept }) {
  console.log(\`\${name} - \${dept}\`);
}
display(student);`,
    codeExplanation: [
      'name and gpa match keys directly regardless of order.',
      'semester is absent (undefined), so it falls back to 5.',
      'name: studentName binds the value of student.name to variable studentName.'
    ],
    expectedOutput: `Hira 3.85 Sem: 5
Renamed: Hira
Hira - CS`,
    realWorldExample:
      'React component props (`function Card({ title, score })`) and extracting fields from API JSON responses.',
    commonMistakes: [
      'Confusing `const { name: fullName } = user` — `name` is the SOURCE key, `fullName` is the NEW variable name (referencing `name` afterward throws ReferenceError!).'
    ],
    examQuestions: [
      {
        question: 'Does order matter in object destructuring? How do you rename an extracted property?',
        answer: 'No, order does not matter because matching uses property names. Rename with `oldKey: newVarName`.'
      }
    ],
    quickRevision: [
      'Matches by KEY name (order irrelevant).',
      'Rename: { original: newName }.',
      'Defaults apply only when value is undefined.'
    ],
    comparison: {
      traditionalLabel: 'Traditional JS (ES5)',
      traditionalCode: 'var name = user.name;\nvar role = user.role || "student";',
      modernLabel: 'ES6 Object Destructuring',
      modernCode: 'const { name, role = "student" } = user;',
      takeaway: 'Extracts multiple properties concisely with safe undefined-only defaults.'
    },
    practiceQuiz: [
      {
        question: 'After const { a: x } = { a: 10 }; which variable holds 10?',
        options: ['a', 'x', 'both a and x', 'neither'],
        correctIndex: 1,
        explanation: 'a is the property key being read; x is the newly declared variable receiving 10.'
      }
    ]
  },
  {
    id: 'm6-array-destructuring',
    moduleId: 'mod-6',
    order: 7,
    title: 'Array Destructuring',
    summary: 'Unpacking array values by position, skipping items, swapping variables, and defaults.',
    estimatedMinutes: 7,
    objectives: [
      'Extract array values into variables by index position.',
      'Skip unwanted indices and swap two variables in one line without a temp variable.'
    ],
    explanation:
      'Array destructuring extracts values from an array based on their POSITION (index). You can skip items using empty commas, capture leftovers with rest (`...rest`), supply default values, and swap two variables effortlessly: `[a, b] = [b, a]`.',
    definitions: [
      { term: 'Positional Matching', definition: 'Variables receive array elements strictly in index order (0, 1, 2, ...).' }
    ],
    syntax: `const [first, , third, ...rest] = arr;
[a, b] = [b, a]; // Swap!`,
    codeExample: `const colors = ["navy", "blue", "purple", "slate"];
const [primary, , accent] = colors;
console.log("Primary:", primary, "| Accent:", accent);

let a = 10, b = 20;
[a, b] = [b, a];
console.log("Swapped:", a, b);`,
    codeExplanation: [
      'The empty slot between commas skips index 1 ("blue").',
      '[a, b] = [b, a] swaps values cleanly with no temporary variable.'
    ],
    expectedOutput: `Primary: navy | Accent: purple
Swapped: 20 10`,
    realWorldExample:
      'React hooks return a 2-element array destructured as `const [count, setCount] = useState(0)`.',
    commonMistakes: [
      'Using curly braces { } instead of square brackets [ ] for arrays.'
    ],
    examQuestions: [
      {
        question: 'How do you swap two variables a and b in ES6 without a temporary variable?',
        answer: 'Use array destructuring: [a, b] = [b, a];'
      }
    ],
    quickRevision: [
      'Matches by POSITION (index 0, 1, 2...).',
      'Skip items with commas: [first, , third].',
      'Swap easily: [a, b] = [b, a].'
    ],
    comparison: {
      traditionalLabel: 'Traditional Swap (ES5)',
      traditionalCode: 'var temp = a; a = b; b = temp;',
      modernLabel: 'ES6 Array Destructuring Swap',
      modernCode: '[a, b] = [b, a];',
      takeaway: 'Clean positional unpacking and one-line variable swapping.'
    },
    practiceQuiz: [
      {
        question: 'Given const [, second] = ["A", "B", "C"]; what is second?',
        options: ['"A"', '"B"', '"C"', 'undefined'],
        correctIndex: 1,
        explanation: 'The leading comma skips index 0 ("A"), assigning index 1 ("B") to second.'
      }
    ]
  },
  {
    id: 'm6-default-parameters',
    moduleId: 'mod-6',
    order: 8,
    title: 'Default Parameters',
    summary: 'Providing clean fallback parameter values when arguments are omitted or undefined.',
    estimatedMinutes: 6,
    objectives: [
      'Define fallback values directly inside function parameter lists.',
      'Explain why null does NOT trigger a default parameter.'
    ],
    explanation:
      'ES6 default parameters allow initializing function parameters right in the signature. A default is used ONLY when the argument is omitted or explicitly `undefined`. Unlike the old ES5 `x = x || 10` pattern, defaults do NOT accidentally overwrite valid falsy values like `0`, `""`, or `false`!',
    definitions: [
      { term: 'Default Trigger', definition: 'Applies strictly when an argument is omitted or equals undefined.' }
    ],
    syntax: `function greet(name = "Guest", count = 0) { ... }`,
    codeExample: `function calculateTotal(price, taxRate = 0.1) {
  return price + price * taxRate;
}

console.log("Default 10%:", calculateTotal(100));
console.log("Zero tax (kept!):", calculateTotal(100, 0));
console.log("Explicit undefined:", calculateTotal(100, undefined));`,
    codeExplanation: [
      'Passing 0 keeps taxRate = 0 (does NOT fall back to 0.1!).',
      'Passing undefined triggers the default 0.1.'
    ],
    expectedOutput: `Default 10%: 110
Zero tax (kept!): 100
Explicit undefined: 110`,
    realWorldExample:
      'Pagination helpers (`fetchPage(page = 1, limit = 20)`) and reusable formatting functions.',
    commonMistakes: [
      'Expecting `null` to trigger the default parameter — `null` is kept as `null`!'
    ],
    examQuestions: [
      {
        question: 'Why is function f(x = 10) better than x = x || 10 inside the function body?',
        answer: 'With x || 10, passing valid falsy values like 0, "", or false wrongly replaces them with 10. Default parameters only activate for undefined.'
      }
    ],
    quickRevision: [
      'Triggered ONLY by omitted args or undefined.',
      'Preserves 0, "", false, and null.'
    ],
    comparison: {
      traditionalLabel: 'Traditional JS (ES5)',
      traditionalCode: 'function f(tax) {\n  tax = (tax !== undefined) ? tax : 0.1;\n}',
      modernLabel: 'ES6 Default Parameters',
      modernCode: 'function f(tax = 0.1) {}',
      takeaway: 'Safer than `||` and eliminates verbose undefined checks.'
    },
    practiceQuiz: [
      {
        question: 'What does ((x = 5) => x)(0) return?',
        options: ['5', '0', 'undefined', 'null'],
        correctIndex: 1,
        explanation: 'Default parameters trigger ONLY on undefined, so 0 is preserved.'
      }
    ]
  },
  {
    id: 'm6-rest-parameters',
    moduleId: 'mod-6',
    order: 9,
    title: 'Rest Parameters',
    summary: 'Collecting an indefinite number of arguments into a real Array using ...args.',
    estimatedMinutes: 7,
    objectives: [
      'Use ...rest to gather trailing function arguments into a true Array.',
      'Differentiate rest parameters (gathering) from spread operator (expanding).'
    ],
    explanation:
      'Rest parameters (`...name`) collect any remaining arguments passed to a function into a real JavaScript Array — complete with map(), filter(), and reduce(). Rest MUST always be the LAST parameter in a function signature.',
    definitions: [
      { term: 'Rest vs Spread', definition: 'Rest GATHERS multiple items into an array (left side / parameter list); Spread EXPANDS an iterable into individual items (right side / call site).' }
    ],
    syntax: `function sum(first, ...others) {
  return others.reduce((acc, n) => acc + n, first);
}`,
    codeExample: `function average(label, ...scores) {
  const total = scores.reduce((sum, s) => sum + s, 0);
  console.log(label + ":", (total / scores.length).toFixed(1));
}

average("Midterm", 80, 90, 85);
average("Quiz", 10, 8, 9, 10);`,
    codeExplanation: [
      'label receives the first argument ("Midterm").',
      '...scores gathers all remaining numeric arguments into a true Array.'
    ],
    expectedOutput: `Midterm: 85.0
Quiz: 9.3`,
    realWorldExample:
      'Logger wrappers, variadic math helpers, and collecting remaining object/array properties during destructuring.',
    commonMistakes: [
      'Placing a rest parameter before another parameter (`function f(...a, b)`) — throws a SyntaxError!'
    ],
    examQuestions: [
      {
        question: 'Compare the ES6 rest parameter with the old ES5 arguments object.',
        answer: 'Rest produces a real Array (supports map/reduce/filter), works inside arrow functions, and collects only unnamed trailing arguments. arguments is array-like (not a true Array) and does not exist in arrow functions.'
      }
    ],
    quickRevision: [
      'Rest GATHERS into a true Array.',
      'Must be the LAST parameter.',
      'Works inside arrow functions (unlike arguments).'
    ],
    comparison: {
      traditionalLabel: 'Traditional JS (ES5)',
      traditionalCode: 'function sum() {\n  var arr = Array.prototype.slice.call(arguments);\n}',
      modernLabel: 'ES6 Rest Parameters',
      modernCode: 'const sum = (...nums) => nums.reduce((a, b) => a + b, 0);',
      takeaway: 'Cleanly gathers unlimited arguments directly into a real Array.'
    },
    practiceQuiz: [
      {
        question: 'Where must a rest parameter be placed in a function parameter list?',
        options: ['First', 'Middle', 'Last', 'Anywhere'],
        correctIndex: 2,
        explanation: 'A rest parameter collects all remaining arguments and must always be last.'
      }
    ]
  },
  {
    id: 'm6-spread-operator',
    moduleId: 'mod-6',
    order: 10,
    title: 'Spread Operator',
    summary: 'Expanding arrays and objects for clean shallow copies, merges, and function calls.',
    estimatedMinutes: 8,
    objectives: [
      'Clone and merge arrays and objects non-mutatingly with ...',
      'Pass array elements as individual arguments using Math.max(...nums).'
    ],
    explanation:
      'The spread operator (`...`) expands an array, string, or object into individual elements or key-value pairs. It makes immutable updates (especially in React!) clean and expressive. Remember: spread performs a SHALLOW copy (top level only).',
    definitions: [
      { term: 'Shallow Copy', definition: 'Copies top-level elements/properties; nested objects still share the same memory references.' }
    ],
    syntax: `const merged = [...arr1, ...arr2];
const updated = { ...user, role: "admin" };
Math.max(...numbers);`,
    codeExample: `const base = [1, 2, 3];
const extended = [0, ...base, 4];
console.log("Extended:", extended, "| Original:", base);

const defaults = { theme: "light", fontSize: 14 };
const userPrefs = { ...defaults, theme: "dark" };
console.log("Prefs:", userPrefs);

console.log("Max:", Math.max(...[12, 45, 7, 89, 23]));`,
    codeExplanation: [
      'Creates a brand-new array containing 0, elements of base, and 4.',
      'Merges defaults and overrides theme with "dark" (later properties win).',
      'Spreads the array into separate arguments for Math.max().'
    ],
    expectedOutput: `Extended: [ 0, 1, 2, 3, 4 ] | Original: [ 1, 2, 3 ]
Prefs: { theme: 'dark', fontSize: 14 }
Max: 89`,
    realWorldExample:
      'Updating React state immutably (`setItems(prev => [...prev, newItem])`) without mutating existing arrays.',
    commonMistakes: [
      'Thinking `{ ...obj }` creates a deep clone — nested objects are STILL shared by reference! Use structuredClone(obj) for deep copies.'
    ],
    examQuestions: [
      {
        question: 'Explain the difference between shallow copy ({ ...obj }) and deep copy.',
        answer: 'A shallow copy duplicates only top-level properties; nested objects share references with the original. A deep copy (e.g., structuredClone) duplicates every nested level independently.'
      }
    ],
    quickRevision: [
      'Spread EXPANDS arrays, strings, or objects.',
      'Later object keys override earlier keys.',
      'Produces a SHALLOW copy only.'
    ],
    comparison: {
      traditionalLabel: 'Traditional JS (ES5)',
      traditionalCode: 'var copy = Object.assign({}, defaults, { theme: "dark" });\nvar merged = a.concat(b);',
      modernLabel: 'ES6 Spread Operator',
      modernCode: 'const copy = { ...defaults, theme: "dark" };\nconst merged = [...a, ...b];',
      takeaway: 'Concise, non-mutating syntax for copying, merging, and argument expansion.'
    },
    practiceQuiz: [
      {
        question: 'What does Math.max(...[3, 9, 2]) return?',
        options: ['NaN', '[3, 9, 2]', '9', 'undefined'],
        correctIndex: 2,
        explanation: 'Spread expands the array into Math.max(3, 9, 2), returning 9.'
      }
    ]
  },
  {
    id: 'm6-iterators',
    moduleId: 'mod-6',
    order: 11,
    title: 'Iterators (ES6)',
    summary: 'Building custom iterable objects using [Symbol.iterator] and next().',
    estimatedMinutes: 8,
    objectives: [
      'Implement a custom iterable object supporting for...of and spread.',
      'Connect ES6 Symbol.iterator with generator functions briefly.'
    ],
    explanation:
      'ES6 standardized the iteration protocol across JavaScript so arrays, strings, Sets, Maps, and your own custom objects can all work seamlessly with for...of loops, destructuring, and the spread operator via [Symbol.iterator]().',
    definitions: [
      { term: 'Symbol.iterator', definition: 'Well-known ES6 symbol key for the method returning an object’s iterator.' }
    ],
    syntax: `const range = {
  from: 1, to: 3,
  [Symbol.iterator]() { ... return { next() { ... } }; }
};`,
    codeExample: `const countdown = {
  start: 3,
  [Symbol.iterator]() {
    let current = this.start;
    return {
      next() {
        return current >= 1
          ? { value: current--, done: false }
          : { value: undefined, done: true };
      }
    };
  }
};

console.log("Spread:", [...countdown]);`,
    codeExplanation: [
      'Implementing [Symbol.iterator]() makes countdown compatible with spread and for...of.',
      'next() yields 3, 2, 1 and then signals done: true.'
    ],
    expectedOutput: `Spread: [ 3, 2, 1 ]`,
    realWorldExample:
      'Custom pagination sequences, tree traversals, and numeric ranges.',
    commonMistakes: [
      'Returning { done: true } with an extra value that gets ignored by for...of.'
    ],
    examQuestions: [
      {
        question: 'Which method name must a custom object implement to be usable inside a for...of loop?',
        answer: '[Symbol.iterator](), which must return an iterator object with a next() method.'
      }
    ],
    quickRevision: [
      'Iterable implements [Symbol.iterator]().',
      'Iterator implements next() -> { value, done }.',
      'Works with for...of, spread, and array destructuring.'
    ],
    comparison: {
      traditionalLabel: 'Manual Loop Tracking (ES5)',
      traditionalCode: 'for (var i = 3; i >= 1; i--) { result.push(i); }',
      modernLabel: 'ES6 Custom Iterable',
      modernCode: 'const result = [...countdown];',
      takeaway: 'Standardizes custom data traversal across all ES6 iteration syntax.'
    },
    practiceQuiz: [
      {
        question: 'Which well-known Symbol enables custom objects to work with for...of?',
        options: ['Symbol.loop', 'Symbol.iterator', 'Symbol.next', 'Symbol.for'],
        correctIndex: 1,
        explanation: 'Objects defining [Symbol.iterator]() adhere to the iterable protocol.'
      }
    ]
  },
  {
    id: 'm6-for-of',
    moduleId: 'mod-6',
    order: 12,
    title: 'For...of (ES6)',
    summary: 'Clean value-based iteration across arrays, strings, Maps, and Sets with break/continue support.',
    estimatedMinutes: 7,
    objectives: [
      'Iterate over arrays and strings cleanly without manual index variables.',
      'Use break and continue inside for...of (unlike forEach()).'
    ],
    explanation:
      'ES6 introduced for...of as the clean, readable way to loop over VALUES of any iterable (arrays, strings, Maps, Sets, NodeLists). Unlike forEach(), it natively supports break, continue, return, and await inside loops.',
    definitions: [
      { term: 'for...of', definition: 'ES6 loop pulling sequential values directly from any iterable object.' }
    ],
    syntax: `for (const [index, value] of arr.entries()) {
  if (value === "stop") break;
}`,
    codeExample: `const modules = ["JS", "DOM", "Events", "ES6"];

for (const [idx, mod] of modules.entries()) {
  if (mod === "Events") continue;
  console.log(\`\${idx + 1}. \${mod}\`);
}`,
    codeExplanation: [
      'modules.entries() pairs each index with its value.',
      'continue skips "Events" smoothly — something impossible inside forEach().'
    ],
    expectedOutput: `1. JS
2. DOM
4. ES6`,
    realWorldExample:
      'Reading characters in a string, scanning lines sequentially, or running async tasks one after another.',
    commonMistakes: [
      'Running for...of directly on a plain object `{ a: 1 }` (throws TypeError: object is not iterable). Use `Object.entries(obj)`!'
    ],
    examQuestions: [
      {
        question: 'Give two advantages of for...of over Array.prototype.forEach().',
        answer: '1) Supports break, continue, and early return. 2) Works on ALL iterables (strings, Sets, Maps, NodeLists), not just arrays.'
      }
    ],
    quickRevision: [
      'for...of → VALUES; supports break & continue.',
      'For plain objects, wrap with Object.keys/values/entries.'
    ],
    comparison: {
      traditionalLabel: 'Traditional JS (ES5)',
      traditionalCode: 'for (var i = 0; i < arr.length; i++) {\n  console.log(arr[i]);\n}',
      modernLabel: 'ES6 for...of',
      modernCode: 'for (const item of arr) {\n  console.log(item);\n}',
      takeaway: 'Removes index boilerplate while preserving full break/continue control.'
    },
    practiceQuiz: [
      {
        question: 'How do you safely iterate key-value pairs of a plain object with for...of?',
        options: ['for (const x of obj)', 'for (const [k, v] of Object.entries(obj))', 'for (const [k, v] of obj.entries())', 'Plain objects cannot be looped'],
        correctIndex: 1,
        explanation: 'Object.entries(obj) returns an iterable array of [key, value] pairs.'
      }
    ]
  },
  {
    id: 'm6-promises-callbacks',
    moduleId: 'mod-6',
    order: 13,
    title: 'Promises and Callbacks',
    summary: 'Escaping callback hell with ES6 Promises, .then/.catch/.finally, Promise.all, and async/await.',
    estimatedMinutes: 12,
    objectives: [
      'Explain the 3 Promise states: Pending, Fulfilled, Rejected.',
      'Convert nested callbacks into clean flat Promise chains.',
      'Understand Promise.all() and async/await syntactic sugar.'
    ],
    explanation:
      'Before ES6, asynchronous tasks relied on nested callbacks — deeply indented "callback hell" that was hard to read and error-prone. A Promise represents the eventual completion (or failure) of an async operation in one of 3 states: Pending, Fulfilled, or Rejected. Promises chain cleanly with .then() / .catch() / .finally(), and async/await lets you write Promise code that reads synchronously.',
    definitions: [
      { term: 'Callback Hell', definition: 'Deeply nested callbacks ("pyramid of doom") making asynchronous code hard to follow and debug.' },
      { term: 'Promise States', definition: 'Pending (in progress), Fulfilled (resolved with value), Rejected (failed with reason). Once settled, state never changes.' },
      { term: 'Promise.all()', definition: 'Runs multiple Promises concurrently and resolves with an array of all results (rejects immediately if any one fails).' }
    ],
    syntax: `const p = new Promise((resolve, reject) => {
  // async work
});

p.then(val => ...).catch(err => ...).finally(() => ...);`,
    codeExample: `function fetchGrade(course) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (course === "CSC-352") resolve({ course, grade: "A" });
      else reject(new Error("Course not found"));
    }, 50);
  });
}

fetchGrade("CSC-352")
  .then(res => console.log("Success:", res.course, "Grade:", res.grade))
  .catch(err => console.log("Error:", err.message))
  .finally(() => console.log("Done checking."));`,
    codeExplanation: [
      'fetchGrade returns a Promise initially in the Pending state.',
      'After 50ms it resolves to { course: "CSC-352", grade: "A" }.',
      '.then handles fulfillment, .catch handles rejection, .finally always runs.'
    ],
    expectedOutput: `Success: CSC-352 Grade: A
Done checking.`,
    realWorldExample:
      'Fetching multiple API endpoints simultaneously with `await Promise.all([fetchUser(), fetchCourses()])`.',
    commonMistakes: [
      'Forgetting to return the inner Promise inside `.then()`, breaking the chain.',
      'Using `async/await` without wrapping in `try...catch` for error handling.'
    ],
    examQuestions: [
      {
        question: 'List the three states of a Promise and explain why a Promise is immutable once settled.',
        answer: 'Pending, Fulfilled, and Rejected. Once a Promise transitions to Fulfilled or Rejected (settled), its state and value/reason can never change again.'
      }
    ],
    quickRevision: [
      '3 states: Pending → Fulfilled | Rejected.',
      'Callbacks nest; Promises chain flatly with .then().',
      'Promise.all fails fast if any Promise rejects.'
    ],
    comparison: {
      traditionalLabel: 'Nested Callbacks (Callback Hell)',
      traditionalCode: 'getUser(id, function(u) {\n  getScores(u.id, function(s) {\n    render(s);\n  });\n});',
      modernLabel: 'ES6 Promise Chain / async-await',
      modernCode: 'const user = await getUser(id);\nconst scores = await getScores(user.id);\nrender(scores);',
      takeaway: 'Flat, readable control flow with centralized error handling via .catch() or try/catch.'
    },
    practiceQuiz: [
      {
        question: 'Once a Promise resolves or rejects, can its state change again?',
        options: ['Yes, via retry()', 'No, settled Promises are immutable', 'Only from Rejected to Fulfilled', 'Only after 1 second'],
        correctIndex: 1,
        explanation: 'A Promise can only transition once from Pending to either Fulfilled or Rejected.'
      }
    ]
  }
];
