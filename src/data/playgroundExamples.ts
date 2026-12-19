export interface PlaygroundExample {
  id: string;
  category: string;
  title: string;
  code: string;
}

export const playgroundExamples: PlaygroundExample[] = [
  {
    id: 'ex-variables',
    category: 'Variables',
    title: 'let, const & Mutability',
    code: `let score = 75;
score = 90;
console.log("Updated let:", score);

const student = { name: "Ayesha", course: "CSC-352" };
student.grade = "A"; // mutating properties is allowed
console.log("const object:", student);

const topics = ["JS", "DOM"];
topics.push("ES6");
console.log("const array:", topics);`
  },
  {
    id: 'ex-conditions',
    category: 'Conditions',
    title: 'If / Else-if & Short-Circuiting',
    code: `const marks = 84;
let grade;

if (marks >= 90) grade = "A";
else if (marks >= 80) grade = "B";
else if (marks >= 70) grade = "C";
else if (marks >= 50) grade = "D";
else grade = "F";

console.log(\`Marks: \${marks} -> Grade: \${grade}\`);
console.log("Short-circuit ||:", "" || "Guest");
console.log("Short-circuit &&:", true && "Access Granted");`
  },
  {
    id: 'ex-loops',
    category: 'Loops',
    title: 'for, while, do-while, for...of, for...in',
    code: `// for...of (values)
const languages = ["HTML", "CSS", "JavaScript"];
for (const lang of languages) {
  console.log("for...of:", lang);
}

// for...in (object keys)
const course = { code: "CSC-352", credits: 3 };
for (const key in course) {
  console.log(\`for...in: \${key} = \${course[key]}\`);
}

// do...while runs at least once
let n = 10;
do {
  console.log("do...while ran once with n =", n);
} while (n < 5);`
  },
  {
    id: 'ex-functions',
    category: 'Functions',
    title: 'Closures & Higher-Order Functions',
    code: `function createCounter(start = 0) {
  let count = start;
  return {
    inc: () => ++count,
    dec: () => --count,
    value: () => count
  };
}

const counter = createCounter(10);
console.log("inc:", counter.inc());
console.log("inc:", counter.inc());
console.log("dec:", counter.dec());
console.log("private count:", counter.count);`
  },
  {
    id: 'ex-arrays',
    category: 'Arrays',
    title: 'slice vs splice & Array.isArray',
    code: `const items = ["a", "b", "c", "d", "e"];
console.log("slice(1, 4):", items.slice(1, 4));
console.log("After slice (unchanged):", items);

const removed = items.splice(2, 2, "X");
console.log("splice removed:", removed);
console.log("After splice (mutated):", items);
console.log("Is Array:", Array.isArray(items));`
  },
  {
    id: 'ex-objects',
    category: 'Objects',
    title: 'Methods, Keys & Dynamic Properties',
    code: `const key = "semester";
const student = {
  name: "Bilal",
  [key]: 5,
  scores: { js: 92, dom: 87 },
  summary() {
    return \`\${this.name} (Sem \${this.semester})\`;
  }
};

console.log(student.summary());
console.log("Object.keys:", Object.keys(student));
console.log("Object.entries:", Object.entries(student.scores));`
  },
  {
    id: 'ex-array-methods',
    category: 'Array Methods',
    title: 'map / filter / reduce / sort Pipeline',
    code: `const students = [
  { name: "Ali", score: 45 },
  { name: "Hira", score: 92 },
  { name: "Omar", score: 78 },
  { name: "Zara", score: 85 }
];

const passed = students.filter(s => s.score >= 50);
const topNames = [...passed]
  .sort((a, b) => b.score - a.score)
  .map(s => \`\${s.name} (\${s.score})\`);

const average = passed.reduce((sum, s) => sum + s.score, 0) / passed.length;

console.log("Ranked passed:", topNames);
console.log("Passed average:", average.toFixed(1));
console.log("Any failed?", students.some(s => s.score < 50));
console.log("All passed?", students.every(s => s.score >= 50));`
  },
  {
    id: 'ex-dom-events',
    category: 'DOM Events',
    title: 'Simulated DOM & Event Delegation',
    code: `const ul = document.createElement("ul");
ul.innerHTML = '<li><button data-id="101"><span>Open 101</span></button></li><li><button data-id="102"><span>Open 102</span></button></li>';

ul.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-id]");
  if (!btn) return;
  console.log("target:", e.target.tagName);
  console.log("currentTarget:", e.currentTarget.tagName);
  console.log("Delegated click for ID:", btn.dataset.id);
});

// Trigger click on nested <span>
ul.querySelector('[data-id="102"] span').click();`
  },
  {
    id: 'ex-es6',
    category: 'ES6 Features',
    title: 'Destructuring, Spread, Classes & Promises',
    code: `class Course {
  constructor(code, title) {
    this.code = code;
    this.title = title;
  }
  describe() {
    return \`\${this.code}: \${this.title}\`;
  }
}

const c = new Course("CSC-352", "Web Engineering");
const { code, title } = c;
console.log(c.describe());

const base = [1, 2, 3];
console.log("Spread:", [0, ...base, 4]);

Promise.resolve({ code, title, ready: true })
  .then(res => console.log("Promise resolved:", res));`
  }
];
