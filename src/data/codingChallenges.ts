import { CodingChallenge } from '../types/course';

export const codingChallenges: CodingChallenge[] = [
  // EASY (5)
  {
    id: 'ch-even-odd', title: 'Find Even or Odd', moduleId: 'mod-1', difficulty: 'Easy',
    problemStatement: 'Write a function checkEvenOdd(num) that returns "Even" if the number is divisible by 2, and "Odd" otherwise.',
    requirements: ['Use the modulus (%) operator.', 'Return exact string "Even" or "Odd".'],
    exampleInput: 'checkEvenOdd(8), checkEvenOdd(7)',
    expectedOutput: 'Even\nOdd',
    starterCode: `function checkEvenOdd(num) {\n  // Write your code here\n}\n\nconsole.log(checkEvenOdd(8));\nconsole.log(checkEvenOdd(7));`,
    testScript: `if (checkEvenOdd(8) !== "Even" || checkEvenOdd(7) !== "Odd") throw new Error("Expected Even for 8 and Odd for 7"); console.log("PASS: All checks passed!");`,
    hints: ['Check num % 2 === 0.', 'A ternary operator makes this one clean line.'],
    solution: `function checkEvenOdd(num) {\n  return num % 2 === 0 ? "Even" : "Odd";\n}\nconsole.log(checkEvenOdd(8));\nconsole.log(checkEvenOdd(7));`,
    explanation: 'Even numbers always leave remainder 0 when divided by 2.'
  },
  {
    id: 'ch-largest-num', title: 'Find the Largest Number', moduleId: 'mod-1', difficulty: 'Easy',
    problemStatement: 'Write a function findLargest(nums) that returns the largest number from a non-empty array of numbers.',
    requirements: ['Handle negative numbers too.', 'Do not mutate the input array.'],
    exampleInput: 'findLargest([-10, 42, 7, 19])',
    expectedOutput: '42',
    starterCode: `function findLargest(nums) {\n  // Write your code here\n}\n\nconsole.log(findLargest([-10, 42, 7, 19]));`,
    testScript: `if (findLargest([-10, 42, 7, 19]) !== 42 || findLargest([-5, -2, -9]) !== -2) throw new Error("Failed largest number check"); console.log("PASS: All checks passed!");`,
    hints: ['Initialize max to nums[0], NOT 0, so negative arrays work.', 'Or spread into Math.max(...nums).'],
    solution: `function findLargest(nums) {\n  let max = nums[0];\n  for (const n of nums) {\n    if (n > max) max = n;\n  }\n  return max;\n}\nconsole.log(findLargest([-10, 42, 7, 19]));`,
    explanation: 'Starting max at nums[0] guarantees negative-only arrays return the true maximum.'
  },
  {
    id: 'ch-reverse-str', title: 'Reverse a String', moduleId: 'mod-1', difficulty: 'Easy',
    problemStatement: 'Write a function reverseString(str) that returns the input string reversed.',
    requirements: ['Return a new reversed string.', 'Works for empty and multi-word strings.'],
    exampleInput: 'reverseString("CSC-352")',
    expectedOutput: '253-CSC',
    starterCode: `function reverseString(str) {\n  // Write your code here\n}\n\nconsole.log(reverseString("CSC-352"));`,
    testScript: `if (reverseString("CSC-352") !== "253-CSC" || reverseString("js") !== "sj") throw new Error("Failed string reverse check"); console.log("PASS: All checks passed!");`,
    hints: ['Split into characters with split(""), reverse with reverse(), and join with join("").'],
    solution: `function reverseString(str) {\n  return str.split("").reverse().join("");\n}\nconsole.log(reverseString("CSC-352"));`,
    explanation: 'Strings are immutable in JS, so converting to an array lets us reverse and rejoin cleanly.'
  },
  {
    id: 'ch-factorial', title: 'Calculate Factorial', moduleId: 'mod-1', difficulty: 'Easy',
    problemStatement: 'Write a function factorial(n) that computes n! (the product of integers from 1 to n). Note: 0! === 1.',
    requirements: ['Return 1 when n is 0 or 1.', 'Use a loop or recursion.'],
    exampleInput: 'factorial(5)',
    expectedOutput: '120',
    starterCode: `function factorial(n) {\n  // Write your code here\n}\n\nconsole.log(factorial(5));\nconsole.log(factorial(0));`,
    testScript: `if (factorial(5) !== 120 || factorial(0) !== 1) throw new Error("Expected 120 for 5! and 1 for 0!"); console.log("PASS: All checks passed!");`,
    hints: ['Start result = 1 and multiply from i = 2 up to n.'],
    solution: `function factorial(n) {\n  let result = 1;\n  for (let i = 2; i <= n; i++) result *= i;\n  return result;\n}\nconsole.log(factorial(5));\nconsole.log(factorial(0));`,
    explanation: 'Initializing result to 1 naturally handles both 0! and 1! without special-case branches.'
  },
  {
    id: 'ch-sum-array', title: 'Sum Array Elements', moduleId: 'mod-1', difficulty: 'Easy',
    problemStatement: 'Write a function sumArray(nums) that returns the sum of all numbers in the array (0 for an empty array).',
    requirements: ['Return 0 when array is empty.', 'Work with positive and negative values.'],
    exampleInput: 'sumArray([10, 20, -5, 15])',
    expectedOutput: '40',
    starterCode: `function sumArray(nums) {\n  // Write your code here\n}\n\nconsole.log(sumArray([10, 20, -5, 15]));`,
    testScript: `if (sumArray([10, 20, -5, 15]) !== 40 || sumArray([]) !== 0) throw new Error("Sum check failed"); console.log("PASS: All checks passed!");`,
    hints: ['Use reduce((acc, n) => acc + n, 0) or a simple for...of loop.'],
    solution: `function sumArray(nums) {\n  return nums.reduce((acc, n) => acc + n, 0);\n}\nconsole.log(sumArray([10, 20, -5, 15]));`,
    explanation: 'Providing initialValue 0 makes reduce return 0 cleanly on empty arrays.'
  },

  // MEDIUM (5)
  {
    id: 'ch-filter-array', title: 'Filter Passing Students', moduleId: 'mod-2', difficulty: 'Medium',
    problemStatement: 'Write filterPassed(students) returning names of students whose score is >= 50.',
    requirements: ['Use filter() and map().', 'Do not mutate the input array.'],
    exampleInput: '[{name:"Ali",score:40},{name:"Hira",score:82},{name:"Omar",score:50}]',
    expectedOutput: '["Hira", "Omar"]',
    starterCode: `function filterPassed(students) {\n  // Chain filter() and map()\n}\n\nconst data = [\n  { name: "Ali", score: 40 },\n  { name: "Hira", score: 82 },\n  { name: "Omar", score: 50 }\n];\nconsole.log(filterPassed(data));`,
    testScript: `const res = filterPassed([{name:"A",score:49},{name:"B",score:50},{name:"C",score:90}]); if (res.join(",") !== "B,C") throw new Error("Expected B,C"); console.log("PASS: All checks passed!");`,
    hints: ['First filter with s => s.score >= 50.', 'Then map to s => s.name.'],
    solution: `function filterPassed(students) {\n  return students.filter(s => s.score >= 50).map(s => s.name);\n}\nconst data = [{ name: "Ali", score: 40 }, { name: "Hira", score: 82 }, { name: "Omar", score: 50 }];\nconsole.log(filterPassed(data));`,
    explanation: 'Chaining filter() then map() keeps the transformation immutable and readable.'
  },
  {
    id: 'ch-find-duplicates', title: 'Find Duplicate Elements', moduleId: 'mod-2', difficulty: 'Medium',
    problemStatement: 'Write findDuplicates(arr) that returns an array of unique values appearing more than once in arr.',
    requirements: ['Each duplicate should appear only once in the output.', 'Preserve first duplicate detection order.'],
    exampleInput: '[1, 2, 3, 2, 4, 3, 2]',
    expectedOutput: '[2, 3]',
    starterCode: `function findDuplicates(arr) {\n  // Track seen items and duplicates using Set\n}\n\nconsole.log(findDuplicates([1, 2, 3, 2, 4, 3, 2]));`,
    testScript: `const d = findDuplicates([1, 2, 3, 2, 4, 3, 2]); if (d.join(",") !== "2,3") throw new Error("Expected 2,3"); console.log("PASS: All checks passed!");`,
    hints: ['Use two Sets: seen and duplicates.'],
    solution: `function findDuplicates(arr) {\n  const seen = new Set();\n  const dups = new Set();\n  for (const item of arr) {\n    if (seen.has(item)) dups.add(item);\n    else seen.add(item);\n  }\n  return [...dups];\n}\nconsole.log(findDuplicates([1, 2, 3, 2, 4, 3, 2]));`,
    explanation: 'Using Set gives O(n) lookup time and automatically prevents duplicate entries in the result.'
  },
  {
    id: 'ch-sort-array', title: 'Sort Numbers Without Mutation', moduleId: 'mod-2', difficulty: 'Medium',
    problemStatement: 'Write sortNumbersAsc(nums) returning a NEW array sorted numerically in ascending order without mutating the original array.',
    requirements: ['Original array must remain unchanged.', 'Use a proper numeric comparator.'],
    exampleInput: '[40, 5, 100, 12]',
    expectedOutput: '[5, 12, 40, 100]',
    starterCode: `function sortNumbersAsc(nums) {\n  // Write your code here\n}\n\nconst orig = [40, 5, 100, 12];\nconsole.log("Sorted:", sortNumbersAsc(orig));\nconsole.log("Original:", orig);`,
    testScript: `const o = [40, 5, 100, 12]; const s = sortNumbersAsc(o); if (s.join(",") !== "5,12,40,100" || o[0] !== 40) throw new Error("Must sort numerically without mutating original"); console.log("PASS: All checks passed!");`,
    hints: ['Clone with [...nums] first.', 'Pass comparator (a, b) => a - b.'],
    solution: `function sortNumbersAsc(nums) {\n  return [...nums].sort((a, b) => a - b);\n}\nconst orig = [40, 5, 100, 12];\nconsole.log("Sorted:", sortNumbersAsc(orig));\nconsole.log("Original:", orig);`,
    explanation: 'Spreading avoids mutating the input array, and (a, b) => a - b avoids string-order sorting.'
  },
  {
    id: 'ch-map-reduce', title: 'Total Order Value with map() & reduce()', moduleId: 'mod-2', difficulty: 'Medium',
    problemStatement: 'Given cart items { name, price, qty }, write calculateCartTotal(items) using map() to compute line subtotals and reduce() to sum them.',
    requirements: ['Use both map() and reduce().', 'Return 0 for an empty cart.'],
    exampleInput: '[{name:"Book",price:20,qty:2},{name:"Pen",price:5,qty:3}]',
    expectedOutput: '55',
    starterCode: `function calculateCartTotal(items) {\n  // Use map() then reduce()\n}\n\nconst cart = [\n  { name: "Book", price: 20, qty: 2 },\n  { name: "Pen", price: 5, qty: 3 }\n];\nconsole.log("Total:", calculateCartTotal(cart));`,
    testScript: `if (calculateCartTotal([{price:20,qty:2},{price:5,qty:3}]) !== 55 || calculateCartTotal([]) !== 0) throw new Error("Expected 55 and 0"); console.log("PASS: All checks passed!");`,
    hints: ['Map each item to item.price * item.qty.', 'Reduce with initial value 0.'],
    solution: `function calculateCartTotal(items) {\n  return items\n    .map(item => item.price * item.qty)\n    .reduce((sum, sub) => sum + sub, 0);\n}\nconsole.log("Total:", calculateCartTotal([{ name: "Book", price: 20, qty: 2 }, { name: "Pen", price: 5, qty: 3 }]));`,
    explanation: 'Separating line-item calculation (map) from aggregation (reduce) makes pricing logic crystal clear.'
  },
  {
    id: 'ch-dom-create', title: 'Create and Manipulate DOM Elements', moduleId: 'mod-3', difficulty: 'Medium',
    problemStatement: 'Write buildCourseList(items) that creates a <ul> element, appends one <li> per item string with class "topic-item", and returns the <ul>.',
    requirements: ['Use document.createElement().', 'Use textContent (not innerHTML) for safety.'],
    exampleInput: '["HTML", "CSS", "JavaScript"]',
    expectedOutput: '<ul...><li class="topic-item">HTML</li>...</ul>',
    starterCode: `function buildCourseList(items) {\n  const ul = document.createElement("ul");\n  // Create and append each <li>\n  return ul;\n}\n\nconst list = buildCourseList(["HTML", "CSS", "JavaScript"]);\nconsole.log(list.outerHTML);`,
    testScript: `const u = buildCourseList(["A", "B"]); if (u.tagName !== "UL" || u.children.length !== 2 || u.children[0].className !== "topic-item") throw new Error("Check UL/LI creation and className"); console.log("PASS: All checks passed!");`,
    hints: ['Loop with for...of, create <li>, set li.className = "topic-item", li.textContent = item, ul.append(li).'],
    solution: `function buildCourseList(items) {\n  const ul = document.createElement("ul");\n  for (const item of items) {\n    const li = document.createElement("li");\n    li.className = "topic-item";\n    li.textContent = item;\n    ul.append(li);\n  }\n  return ul;\n}\nconsole.log(buildCourseList(["HTML", "CSS", "JavaScript"]).outerHTML);`,
    explanation: 'Building elements with createElement + textContent avoids XSS vulnerabilities and preserves clean DOM structure.'
  },

  // HARD (5)
  {
    id: 'ch-event-delegation', title: 'Implement Event Delegation', moduleId: 'mod-4', difficulty: 'Hard',
    problemStatement: 'Write setupDelegation(listEl, onSelect) that attaches ONE click listener to listEl. When any descendant button with data-id is clicked, call onSelect(btn.dataset.id).',
    requirements: ['Attach only ONE listener to listEl.', 'Use event.target.closest("button[data-id]").'],
    exampleInput: 'Click nested button <button data-id="42"><span>Open</span></button>',
    expectedOutput: 'Selected ID: 42',
    starterCode: `function setupDelegation(listEl, onSelect) {\n  // Add a single delegated click listener\n}\n\nconst ul = document.createElement("ul");\nul.innerHTML = '<li><button data-id="42"><span>Open</span></button></li>';\nsetupDelegation(ul, id => console.log("Selected ID:", id));\nul.querySelector("span").click();`,
    testScript: `let got = null; const t = document.createElement("ul"); t.innerHTML = '<li><button data-id="99"><span>X</span></button></li>'; setupDelegation(t, id => got = id); t.querySelector("span").click(); if (got !== "99") throw new Error("Delegation failed on nested span click"); console.log("PASS: All checks passed!");`,
    hints: ['e.target might be the inner <span>, so use e.target.closest("button[data-id]").', 'Guard with if (!btn) return;'],
    solution: `function setupDelegation(listEl, onSelect) {\n  listEl.addEventListener("click", (e) => {\n    const btn = e.target.closest("button[data-id]");\n    if (!btn || !listEl.contains(btn)) return;\n    onSelect(btn.dataset.id);\n  });\n}\nconst ul = document.createElement("ul");\nul.innerHTML = '<li><button data-id="42"><span>Open</span></button></li>';\nsetupDelegation(ul, id => console.log("Selected ID:", id));\nul.querySelector("span").click();`,
    explanation: 'Using closest() handles clicks on nested icons/spans cleanly with just one parent listener.'
  },
  {
    id: 'ch-dynamic-todo', title: 'Dynamic Todo State Manager', moduleId: 'mod-4', difficulty: 'Hard',
    problemStatement: 'Create createTodoManager() using closure returning add(text), toggle(id), remove(id), and getAll(). Each todo has { id, text, done }.',
    requirements: ['Private todos array inside closure.', 'Methods must update cleanly and return data.'],
    exampleInput: 'add("Study DOM"), toggle(1), remove(1)',
    expectedOutput: '[{ id: 1, text: "Study DOM", done: true }]',
    starterCode: `function createTodoManager() {\n  let todos = [];\n  let nextId = 1;\n  return {\n    add(text) { /* TODO */ },\n    toggle(id) { /* TODO */ },\n    remove(id) { /* TODO */ },\n    getAll() { return [...todos]; }\n  };\n}\n\nconst tm = createTodoManager();\nconst item = tm.add("Study DOM");\ntm.toggle(item.id);\nconsole.log(tm.getAll());`,
    testScript: `const m = createTodoManager(); const t1 = m.add("A"); m.toggle(t1.id); if (!m.getAll()[0].done) throw new Error("toggle failed"); m.remove(t1.id); if (m.getAll().length !== 0) throw new Error("remove failed"); console.log("PASS: All checks passed!");`,
    hints: ['toggle can use map() returning { ...t, done: !t.done }.', 'remove can use filter() keeping t.id !== id.'],
    solution: `function createTodoManager() {\n  let todos = [];\n  let nextId = 1;\n  return {\n    add(text) {\n      const todo = { id: nextId++, text, done: false };\n      todos = [...todos, todo];\n      return todo;\n    },\n    toggle(id) {\n      todos = todos.map(t => t.id === id ? { ...t, done: !t.done } : t);\n    },\n    remove(id) {\n      todos = todos.filter(t => t.id !== id);\n    },\n    getAll() { return [...todos]; }\n  };\n}\nconst tm = createTodoManager();\nconst item = tm.add("Study DOM");\ntm.toggle(item.id);\nconsole.log(tm.getAll());`,
    explanation: 'Combines closures (private state) with immutable ES6 spread, map, and filter updates.'
  },
  {
    id: 'ch-localstorage', title: 'LocalStorage JSON Helper', moduleId: 'mod-4', difficulty: 'Hard',
    problemStatement: 'Implement saveJSON(storage, key, value) and loadJSON(storage, key, fallback) that safely serialize/deserialize objects and handle invalid JSON gracefully.',
    requirements: ['Use JSON.stringify and JSON.parse.', 'Wrap JSON.parse in try...catch returning fallback on missing or corrupt data.'],
    exampleInput: 'saveJSON(store, "prefs", { dark: true })',
    expectedOutput: '{ dark: true }',
    starterCode: `function saveJSON(storage, key, value) {\n  // Serialize and save\n}\n\nfunction loadJSON(storage, key, fallback) {\n  // Safely read and parse\n}\n\nconst mem = {};\nconst mockStorage = {\n  setItem: (k, v) => mem[k] = String(v),\n  getItem: (k) => k in mem ? mem[k] : null\n};\nsaveJSON(mockStorage, "prefs", { dark: true });\nconsole.log(loadJSON(mockStorage, "prefs", {}));`,
    testScript: `const b={}; const st={setItem:(k,v)=>b[k]=String(v),getItem:k=>k in b?b[k]:null}; saveJSON(st,"p",{a:1}); if (loadJSON(st,"p",null)?.a!==1) throw new Error("Save/load failed"); st.setItem("bad","{oops"); if (loadJSON(st,"bad","FB")!=="FB") throw new Error("Must catch corrupt JSON"); console.log("PASS: All checks passed!");`,
    hints: ['Check if raw === null and return fallback before calling JSON.parse(raw).'],
    solution: `function saveJSON(storage, key, value) {\n  storage.setItem(key, JSON.stringify(value));\n}\nfunction loadJSON(storage, key, fallback) {\n  try {\n    const raw = storage.getItem(key);\n    return raw === null ? fallback : JSON.parse(raw);\n  } catch {\n    return fallback;\n  }\n}\nconst mem = {};\nconst mockStorage = { setItem: (k, v) => mem[k] = String(v), getItem: (k) => k in mem ? mem[k] : null };\nsaveJSON(mockStorage, "prefs", { dark: true });\nconsole.log(loadJSON(mockStorage, "prefs", {}));`,
    explanation: 'Defensive JSON wrappers prevent app crashes when localStorage holds corrupted or cleared entries.'
  },
  {
    id: 'ch-async-promise', title: 'Asynchronous Operations with Promises', moduleId: 'mod-6', difficulty: 'Hard',
    problemStatement: 'Write checkPassAsync(score) returning a Promise that resolves to "Passed" if score >= 50 and rejects with Error("Below passing score") otherwise.',
    requirements: ['Return a new Promise((resolve, reject) => ...).', 'Reject with an Error instance for score < 50.'],
    exampleInput: 'checkPassAsync(78), checkPassAsync(32)',
    expectedOutput: 'Passed\nError: Below passing score',
    starterCode: `function checkPassAsync(score) {\n  // Return a Promise\n}\n\ncheckPassAsync(78)\n  .then(res => console.log(res))\n  .catch(err => console.log(err.message));\n\ncheckPassAsync(32)\n  .then(res => console.log(res))\n  .catch(err => console.log("Error:", err.message));`,
    testScript: `checkPassAsync(80).then(r => { if (r !== "Passed") throw new Error("Should resolve Passed"); }); checkPassAsync(20).catch(e => { console.log("PASS: Promise resolved & rejected properly!"); });`,
    hints: ['Inside the Promise executor, use if (score >= 50) resolve("Passed"); else reject(new Error(...));'],
    solution: `function checkPassAsync(score) {\n  return new Promise((resolve, reject) => {\n    if (score >= 50) resolve("Passed");\n    else reject(new Error("Below passing score"));\n  });\n}\ncheckPassAsync(78).then(res => console.log(res));\ncheckPassAsync(32).catch(err => console.log("Error:", err.message));`,
    explanation: 'Returning Promises integrates cleanly with .then/.catch chains and async/await.'
  },
  {
    id: 'ch-fetch-display', title: 'Fetch and Process API Data', moduleId: 'mod-5', difficulty: 'Hard',
    problemStatement: 'Write async function fetchCourseTitle(fetchFn, url) that calls fetchFn(url), checks response.ok (throwing HTTP status error if false), parses JSON, and returns data.title.',
    requirements: ['Must check response.ok explicitly.', 'Handle errors with try/catch or throw cleanly.'],
    exampleInput: 'fetchCourseTitle(mockFetch, "/api/course/352")',
    expectedOutput: 'Web Engineering',
    starterCode: `async function fetchCourseTitle(fetchFn, url) {\n  // Check response.ok and return parsed title\n}\n\nconst mockFetch = async (url) => ({\n  ok: url.includes("352"),\n  status: url.includes("352") ? 200 : 404,\n  json: async () => ({ title: "Web Engineering" })\n});\n\nfetchCourseTitle(mockFetch, "/api/course/352").then(t => console.log("Title:", t));\nfetchCourseTitle(mockFetch, "/api/course/999").catch(e => console.log("Caught:", e.message));`,
    testScript: `const okF = async()=>({ok:true,status:200,json:async()=>({title:"CS"})}); const badF = async()=>({ok:false,status:404,json:async()=>({})}); Promise.all([fetchCourseTitle(okF,"/ok"), fetchCourseTitle(badF,"/bad").catch(()=>"ERR")]).then(([a,b])=>{ if(a!=="CS"||b!=="ERR") throw new Error("Must check ok and return title"); console.log("PASS: All checks passed!"); });`,
    hints: ['const res = await fetchFn(url);', 'if (!res.ok) throw new Error(`HTTP ${res.status}`);'],
    solution: `async function fetchCourseTitle(fetchFn, url) {\n  const res = await fetchFn(url);\n  if (!res.ok) {\n    throw new Error(\`HTTP error \${res.status}\`);\n  }\n  const data = await res.json();\n  return data.title;\n}\nconst mockFetch = async (url) => ({ ok: url.includes("352"), status: url.includes("352") ? 200 : 404, json: async () => ({ title: "Web Engineering" }) });\nfetchCourseTitle(mockFetch, "/api/course/352").then(t => console.log("Title:", t));\nfetchCourseTitle(mockFetch, "/api/course/999").catch(e => console.log("Caught:", e.message));`,
    explanation: 'Checking res.ok catches 404/500 responses that fetch() does not reject automatically.'
  }
];
