import { SirQuestion } from '../types/course';

export const sirQuizPart1: SirQuestion[] = [
  // MODULE 1: JAVASCRIPT FUNDAMENTALS (9 questions)
  {
    id: 'sq-1', moduleId: 'mod-1', topicId: 'm1-variables-const', type: 'mcq', difficulty: 'Easy', marks: 2,
    concept: 'const binding vs object mutation',
    prompt: 'A student declares a course configuration object with const. Which statement will throw a runtime TypeError?',
    code: 'const cfg = { code: "CSC-352", topics: ["JS"] };',
    options: ['cfg.code = "CSC-353";', 'cfg.topics.push("DOM");', 'cfg = { code: "CSC-353" };', 'delete cfg.code;'],
    correctIndex: 2,
    correctAnswerLabel: 'cfg = { code: "CSC-353" };',
    whyCorrect: 'Reassigning a const variable binding directly throws TypeError: Assignment to constant variable.',
    whyOthersWrong: 'Updating a property, pushing to an array property, and deleting a key mutate the object contents without changing the binding reference.',
    detailedExplanation: 'const locks the memory reference stored in the identifier cfg. The object itself remains mutable unless passed to Object.freeze().',
    similarQuestion: { prompt: 'Does const arr = [1, 2]; arr[0] = 99; throw an error?', answer: 'No — element mutation keeps the same array reference.' }
  },
  {
    id: 'sq-2', moduleId: 'mod-1', topicId: 'm1-booleans', type: 'multi-select', difficulty: 'Medium', marks: 3,
    concept: 'Truthy vs falsy evaluation',
    prompt: 'Select ALL values that evaluate to TRUE inside an if (...) condition:',
    options: ['"false"', '[]', '0', '{}', 'NaN', '"0"'],
    correctIndices: [0, 1, 3, 5],
    correctAnswerLabel: '"false", [], {}, and "0"',
    whyCorrect: 'Non-empty strings ("false", "0") and all objects ([], {}) are always truthy in JavaScript.',
    whyOthersWrong: '0 and NaN are both included in JavaScript’s 8 falsy values.',
    detailedExplanation: 'The complete list of falsy values is false, 0, -0, 0n, "", null, undefined, and NaN. Everything else converts to true.',
    similarQuestion: { prompt: 'What does if (" ") log when checked?', answer: 'Truthy — a string containing a space has length 1.' }
  },
  {
    id: 'sq-3', moduleId: 'mod-1', topicId: 'm1-type-conversion', type: 'output', difficulty: 'Medium', marks: 3,
    concept: 'Implicit coercion order with + and -',
    prompt: 'Trace left-to-right operator precedence and predict the exact output:',
    code: 'console.log(1 + "2" + 3 - 4);',
    expectedOutput: '119',
    correctAnswerLabel: '119',
    whyCorrect: '1 + "2" -> "12", "12" + 3 -> "123", then "123" - 4 -> 119.',
    whyOthersWrong: 'Students often compute 1 + 2 + 3 - 4 = 2, forgetting that + becomes string concatenation once a string operand appears.',
    detailedExplanation: 'The + operator concatenates whenever either side is a string. The - operator always converts both sides to numbers.',
    similarQuestion: { prompt: 'Predict console.log("10" - "4" + "2").', answer: '"62" (6 then concatenated with "2").' }
  },
  {
    id: 'sq-4', moduleId: 'mod-1', topicId: 'm1-scope', type: 'true-false', difficulty: 'Easy', marks: 1,
    concept: 'Block scope of var vs let',
    prompt: 'True or False: A variable declared with var inside an if (...) block is inaccessible outside that if block.',
    options: ['True', 'False'],
    correctIndex: 1,
    correctAnswerLabel: 'False',
    whyCorrect: 'var ignores block braces { } and is scoped to the nearest enclosing function (or global scope).',
    whyOthersWrong: 'True applies only to let and const, which are strictly block-scoped.',
    detailedExplanation: 'Using var inside conditionals or loops frequently causes accidental variable leakage and closure bugs.',
    similarQuestion: { prompt: 'Is a let variable declared inside a for loop accessible after the loop?', answer: 'No — let is scoped strictly to the loop block.' }
  },
  {
    id: 'sq-5', moduleId: 'mod-1', topicId: 'm1-switch', type: 'debug', difficulty: 'Medium', marks: 3,
    concept: 'Strict equality in switch statements',
    prompt: 'A student reads an input value and checks it in a switch statement, yet "Pass" never prints. Why?',
    code: 'const grade = "1";\nswitch (grade) {\n  case 1: console.log("Pass"); break;\n  default: console.log("Other");\n}',
    options: ['Missing return statement', 'switch uses ===, so string "1" never matches number 1', 'case values cannot be numbers', 'default must come first'],
    correctIndex: 1,
    correctAnswerLabel: 'switch uses ===, so string "1" never matches number 1',
    whyCorrect: 'JavaScript’s switch compares the expression against each case using strict equality (===).',
    whyOthersWrong: 'Returns are not required in switch, numeric cases are completely valid, and default can be placed anywhere.',
    detailedExplanation: 'HTML input values are always strings. Convert with Number(grade) or use case "1": to match strictly.',
    similarQuestion: { prompt: 'How do you fix if (input.value === 5) when input is <input type="number">?', answer: 'Use Number(input.value) === 5.' }
  },
  {
    id: 'sq-6', moduleId: 'mod-1', topicId: 'm1-loops', type: 'matching', difficulty: 'Medium', marks: 4,
    concept: 'Choosing the right loop construct',
    prompt: 'Match each JavaScript loop construct with its exact behavior:',
    pairs: [
      { expression: 'do...while', description: 'Guarantees body runs at least once before checking condition' },
      { expression: 'for...of', description: 'Iterates directly over values of iterables like arrays and strings' },
      { expression: 'for...in', description: 'Iterates over enumerable property keys of an object' },
      { expression: 'while', description: 'Entry-controlled loop that may execute zero times' }
    ],
    correctAnswerLabel: 'do...while -> >=1 run; for...of -> values; for...in -> keys; while -> entry-controlled',
    whyCorrect: 'Each loop has a distinct contract for condition timing and what each iteration yields.',
    whyOthersWrong: 'Swapping for...in and for...of is one of the most common exam mistakes.',
    detailedExplanation: 'Prefer for...of for arrays/strings and Object.entries() or for...in for plain object keys.',
    similarQuestion: { prompt: 'Which loop fails with TypeError on a plain object { a: 1 }?', answer: 'for...of (plain objects are not iterable).' }
  },
  {
    id: 'sq-7', moduleId: 'mod-1', topicId: 'm1-inc-dec', type: 'output', difficulty: 'Hard', marks: 3,
    concept: 'Prefix vs postfix evaluation',
    prompt: 'Predict the exact two values logged separated by a single space:',
    code: 'let a = 5;\nlet b = a++ * 2 + --a;\nconsole.log(a, b);',
    expectedOutput: '5 15',
    correctAnswerLabel: '5 15',
    whyCorrect: 'a++ returns 5 (a becomes 6). --a decrements a back to 5 and returns 5. b = 5 * 2 + 5 = 15. Final a is 5.',
    whyOthersWrong: 'Ignoring multiplication precedence or mis-tracking a after a++ leads to 16 or 17.',
    detailedExplanation: 'Evaluation order: left operand (5, a=6) -> multiply by 2 (10) -> right operand (--a makes a=5, yields 5) -> 10 + 5 = 15.',
    similarQuestion: { prompt: 'Trace let x = 3; console.log(++x + x++);', answer: '8 (4 + 4; x ends at 5).' }
  },
  {
    id: 'sq-8', moduleId: 'mod-1', topicId: 'm1-functions', type: 'drag-order', difficulty: 'Easy', marks: 3,
    concept: 'Building a reusable validation function',
    prompt: 'Arrange the lines in the correct order to define and call a function that returns true for passing marks (>= 50):',
    orderedLines: [
      'function isPassing(marks) {',
      '  if (marks >= 50) return true;',
      '  return false;',
      '}',
      'console.log(isPassing(72));'
    ],
    correctAnswerLabel: 'function header -> if check -> fallback return -> closing brace -> call',
    whyCorrect: 'The condition must sit inside the function body and the invocation follows the closing brace (or relies on hoisting).',
    whyOthersWrong: 'Putting return outside { } causes a SyntaxError.',
    detailedExplanation: 'Explicit boolean returns keep helper functions easy to read and reuse across quizzes and forms.',
    similarQuestion: { prompt: 'Rewrite isPassing(marks) as a one-line arrow function.', answer: 'const isPassing = marks => marks >= 50;' }
  },
  {
    id: 'sq-9', moduleId: 'mod-1', topicId: 'm1-arrays', type: 'scenario', difficulty: 'Medium', marks: 3,
    concept: 'slice() vs splice() in state updates',
    prompt: 'You want to grab the first 3 leaderboard entries for a preview WITHOUT removing them from the main rankings array. Which call should you use?',
    options: ['rankings.splice(0, 3)', 'rankings.slice(0, 3)', 'rankings.shift(3)', 'rankings.pop(3)'],
    correctIndex: 1,
    correctAnswerLabel: 'rankings.slice(0, 3)',
    whyCorrect: 'slice(start, end) creates a shallow copy of indices 0, 1, 2 without modifying rankings.',
    whyOthersWrong: 'splice(0, 3) mutates and deletes the top 3 items from rankings; shift/pop take no count argument and mutate the array.',
    detailedExplanation: 'Whenever preserving original data matters (dashboards, previews, React state), choose non-mutating methods.',
    similarQuestion: { prompt: 'Which method returns removed items while shrinking the original array?', answer: 'splice()' }
  },

  // MODULE 2: ADVANCED JAVASCRIPT (9 questions)
  {
    id: 'sq-10', moduleId: 'mod-2', topicId: 'm2-errors-types', type: 'matching', difficulty: 'Easy', marks: 4,
    concept: 'JavaScript built-in Error types',
    prompt: 'Match each failing snippet with the exact Error type it raises:',
    pairs: [
      { expression: 'console.log(undeclaredVar);', description: 'ReferenceError' },
      { expression: 'const n = 5; n();', description: 'TypeError' },
      { expression: 'new Array(-2);', description: 'RangeError' },
      { expression: 'const x = ;', description: 'SyntaxError' }
    ],
    correctAnswerLabel: 'undeclared -> ReferenceError; n() -> TypeError; new Array(-2) -> RangeError; malformed -> SyntaxError',
    whyCorrect: 'JS categorizes failures by parse grammar, missing scope lookup, wrong value type, or invalid numeric bound.',
    whyOthersWrong: 'Confusing ReferenceError (name missing) with TypeError (name exists, wrong operation) is a common trap.',
    detailedExplanation: 'Reading the error name first immediately narrows down where to debug.',
    similarQuestion: { prompt: 'What error does null.toUpperCase() throw?', answer: 'TypeError (cannot read properties of null).' }
  },
  {
    id: 'sq-11', moduleId: 'mod-2', topicId: 'm2-closures', type: 'output', difficulty: 'Hard', marks: 4,
    concept: 'Closures inside loops (var vs let)',
    prompt: 'Predict the three numbers printed separated by spaces:',
    code: 'const fns = [];\nfor (var i = 0; i < 3; i++) {\n  fns.push(() => i);\n}\nconsole.log(fns[0](), fns[1](), fns[2]());',
    expectedOutput: '3 3 3',
    correctAnswerLabel: '3 3 3',
    whyCorrect: 'var shares a single function-scoped i across all three closures. When called after the loop ends, i equals 3.',
    whyOthersWrong: '0 1 2 only occurs when let is used, creating a separate binding per loop iteration.',
    detailedExplanation: 'Closures capture variable BINDINGS (references), not value snapshots at creation time.',
    similarQuestion: { prompt: 'What prints if you change var i to let i?', answer: '0 1 2' }
  },
  {
    id: 'sq-12', moduleId: 'mod-2', topicId: 'm2-exception-handling', type: 'true-false', difficulty: 'Medium', marks: 1,
    concept: 'try...catch...finally execution guarantee',
    prompt: 'True or False: If a try block executes a return statement, the finally block is skipped.',
    options: ['True', 'False'],
    correctIndex: 1,
    correctAnswerLabel: 'False',
    whyCorrect: 'The finally block ALWAYS executes before the function finishes returning its value.',
    whyOthersWrong: 'Only an abrupt process crash skips finally; normal returns and thrown exceptions still trigger it.',
    detailedExplanation: 'This makes finally ideal for cleanup such as hiding loading spinners or releasing locks.',
    similarQuestion: { prompt: 'What prints in try { return 1; } finally { console.log("cleanup"); }?', answer: 'Logs "cleanup" first, then returns 1.' }
  },
  {
    id: 'sq-13', moduleId: 'mod-2', topicId: 'm2-map', type: 'debug', difficulty: 'Medium', marks: 3,
    concept: 'Block body arrow function inside map()',
    prompt: 'This code prints [undefined, undefined, undefined]. Identify the exact bug:',
    code: 'const prices = [10, 20, 30];\nconst doubled = prices.map(p => { p * 2; });\nconsole.log(doubled);',
    options: ['map() does not accept arrow functions', 'Missing return keyword inside curly braces', 'Should use forEach() instead', 'const prevents mapping'],
    correctIndex: 1,
    correctAnswerLabel: 'Missing return keyword inside curly braces',
    whyCorrect: 'Adding { } switches the arrow function from implicit return to a block body, requiring an explicit return.',
    whyOthersWrong: 'map() loves arrow functions, forEach() always returns undefined, and const allows reading prices.',
    detailedExplanation: 'Fix either by removing braces (`p => p * 2`) or writing `p => { return p * 2; }`.',
    similarQuestion: { prompt: 'How do you implicitly return an object literal from map()?', answer: 'Wrap it in parentheses: x => ({ value: x })' }
  },
  {
    id: 'sq-14', moduleId: 'mod-2', topicId: 'm2-reduce', type: 'drag-order', difficulty: 'Hard', marks: 4,
    concept: 'Building a frequency map with reduce()',
    prompt: 'Order these lines to count occurrences of each tag using reduce():',
    orderedLines: [
      'const tags = ["js", "dom", "js"];',
      'const counts = tags.reduce((acc, tag) => {',
      '  acc[tag] = (acc[tag] || 0) + 1;',
      '  return acc;',
      '}, {});'
    ],
    correctAnswerLabel: 'array -> reduce header -> increment key -> return acc -> initial {}',
    whyCorrect: 'Each iteration reads or defaults acc[tag], increments it, and returns acc into the next pass starting from {}.',
    whyOthersWrong: 'Omitting return acc causes TypeError: Cannot read properties of undefined on pass 2.',
    detailedExplanation: 'Always pass an explicit initial value matching your desired output type ({} for frequency objects, 0 for sums).',
    similarQuestion: { prompt: 'What happens if [].reduce((a, b) => a + b) runs with no initial value?', answer: 'Throws TypeError: Reduce of empty array with no initial value.' }
  },
  {
    id: 'sq-15', moduleId: 'mod-2', topicId: 'm2-choosing-iterator', type: 'multi-select', difficulty: 'Medium', marks: 3,
    concept: 'Mutating vs non-mutating array methods',
    prompt: 'Select ALL array methods that DO NOT mutate the original array:',
    options: ['map()', 'sort()', 'filter()', 'splice()', 'find()', 'slice()'],
    correctIndices: [0, 2, 4, 5],
    correctAnswerLabel: 'map(), filter(), find(), and slice()',
    whyCorrect: 'map(), filter(), and slice() return brand-new arrays, and find() only reads and returns a match.',
    whyOthersWrong: 'sort() reorders the array in place, and splice() removes/inserts elements directly in the original array.',
    detailedExplanation: 'Clone first with [...arr].sort(...) whenever you need sorting without mutating source state.',
    similarQuestion: { prompt: 'Which ES2023 sibling of sort() does not mutate?', answer: 'toSorted()' }
  },
  {
    id: 'sq-16', moduleId: 'mod-2', topicId: 'm2-sort', type: 'output', difficulty: 'Hard', marks: 3,
    concept: 'Default lexicographic sorting trap',
    prompt: 'What exact string is logged?',
    code: 'console.log([100, 25, 3, 10].sort().join(","));',
    expectedOutput: '10,100,25,3',
    correctAnswerLabel: '10,100,25,3',
    whyCorrect: 'Without a comparator, sort() converts numbers to strings and sorts alphabetically: "10" < "100" < "25" < "3".',
    whyOthersWrong: '3,10,25,100 requires a numeric comparator: (a, b) => a - b.',
    detailedExplanation: 'Always pass (a, b) => a - b for ascending numbers and (a, b) => b - a for descending numbers.',
    similarQuestion: { prompt: 'How do you sort strings ignoring case/locale?', answer: 'arr.sort((a, b) => a.localeCompare(b))' }
  },
  {
    id: 'sq-17', moduleId: 'mod-2', topicId: 'm2-every', type: 'scenario', difficulty: 'Medium', marks: 3,
    concept: 'Choosing some() vs every() vs filter()',
    prompt: 'Before submitting a quiz, you need a boolean telling whether ALL questions have been answered — stopping at the very first blank question for performance. Pick the best method:',
    options: ['filter()', 'every()', 'some()', 'forEach()'],
    correctIndex: 1,
    correctAnswerLabel: 'every()',
    whyCorrect: 'every() returns true only if every item passes and short-circuits immediately on the first false.',
    whyOthersWrong: 'some() checks if ANY item matches; filter() scans everything and allocates a new array; forEach() returns undefined.',
    detailedExplanation: 'Remember: guard against empty arrays if an empty list should NOT count as valid ([].every(...) is true).',
    similarQuestion: { prompt: 'Which method stops early to check if ANY item is out of stock?', answer: 'some()' }
  },
  {
    id: 'sq-18', moduleId: 'mod-2', topicId: 'm2-findindex', type: 'debug', difficulty: 'Medium', marks: 3,
    concept: 'Sentinel -1 vs falsy index 0',
    prompt: 'Why does this code print "Not found" even though "Ali" IS the very first student in the array?',
    code: 'const students = ["Ali", "Sara", "Omar"];\nconst idx = students.findIndex(s => s === "Ali");\nif (idx) console.log("Found");\nelse console.log("Not found");',
    options: ['findIndex starts at 1', 'idx is 0 which is falsy inside if (idx)', 'Strings cannot match ===', 'findIndex mutates the array'],
    correctIndex: 1,
    correctAnswerLabel: 'idx is 0 which is falsy inside if (idx)',
    whyCorrect: 'Ali is at index 0. Because 0 is falsy, if (idx) enters the else branch!',
    whyOthersWrong: 'JS arrays are zero-indexed, === works on identical strings, and findIndex never mutates.',
    detailedExplanation: 'Always check `if (idx !== -1)` when evaluating findIndex() or indexOf() results.',
    similarQuestion: { prompt: 'What does findIndex() return when nothing matches?', answer: '-1' }
  },

  // MODULE 3: DOCUMENT OBJECT MODEL (DOM) (9 questions)
  {
    id: 'sq-19', moduleId: 'mod-3', topicId: 'm3-get-element-by-id', type: 'debug', difficulty: 'Easy', marks: 2,
    concept: 'getElementById vs querySelector syntax',
    prompt: 'Given <h1 id="exam-title">Final</h1>, why does this code throw a TypeError?',
    code: 'const h = document.getElementById("#exam-title");\nh.textContent = "Updated";',
    options: ['h1 tags cannot be selected', 'getElementById must NOT include the # symbol', 'textContent is read-only', 'Should use innerHTML'],
    correctIndex: 1,
    correctAnswerLabel: 'getElementById must NOT include the # symbol',
    whyCorrect: 'getElementById("#exam-title") searches for an id literally containing "#", returns null, and setting null.textContent throws TypeError.',
    whyOthersWrong: 'Any tag with an id can be selected, and textContent is writable.',
    detailedExplanation: 'Use getElementById("exam-title") (no #) OR querySelector("#exam-title") (with #).',
    similarQuestion: { prompt: 'What about getElementsByClassName(".card")?', answer: 'Also omit the dot: getElementsByClassName("card").' }
  },
  {
    id: 'sq-20', moduleId: 'mod-3', topicId: 'm3-query-selector-all', type: 'matching', difficulty: 'Medium', marks: 4,
    concept: 'DOM Selector return types',
    prompt: 'Match each DOM selector method with what it returns:',
    pairs: [
      { expression: 'querySelector(".btn")', description: 'First matching Element, or null' },
      { expression: 'querySelectorAll(".btn")', description: 'Static NodeList (supports forEach)' },
      { expression: 'getElementsByClassName("btn")', description: 'Live HTMLCollection (updates automatically)' },
      { expression: 'getElementById("hero")', description: 'Single Element matching bare id, or null' }
    ],
    correctAnswerLabel: 'querySelector -> first Element; querySelectorAll -> static NodeList; getElementsByClassName -> live HTMLCollection; getElementById -> single Element',
    whyCorrect: 'Understanding live vs static collections prevents subtle bugs when inserting/removing nodes inside loops.',
    whyOthersWrong: 'HTMLCollection does NOT implement .forEach(), whereas NodeList does.',
    detailedExplanation: 'When you need map()/filter() on any DOM collection, convert it with [...collection] or Array.from(collection).',
    similarQuestion: { prompt: 'Does querySelectorAll() ever return null?', answer: 'No — it returns an empty NodeList (length 0).' }
  },
  {
    id: 'sq-21', moduleId: 'mod-3', topicId: 'm3-node-vs-element', type: 'true-false', difficulty: 'Easy', marks: 1,
    concept: 'Node vs Element hierarchy',
    prompt: 'True or False: Every HTML Element is a Node, and element.childNodes includes whitespace text nodes and comments.',
    options: ['True', 'False'],
    correctIndex: 0,
    correctAnswerLabel: 'True',
    whyCorrect: 'Element inherits from Node (nodeType 1). childNodes returns all child node types including #text (3) and #comment (8).',
    whyOthersWrong: 'False would confuse childNodes with children (which contains Elements only).',
    detailedExplanation: 'Use children, firstElementChild, and nextElementSibling when you only want HTML tags.',
    similarQuestion: { prompt: 'What is nodeType for a Text node?', answer: '3' }
  },
  {
    id: 'sq-22', moduleId: 'mod-3', topicId: 'm3-changing-values', type: 'scenario', difficulty: 'Medium', marks: 3,
    concept: 'XSS protection: textContent vs innerHTML',
    prompt: 'Your website renders user-submitted comments into a <p> element. Which property prevents malicious <script> tags from executing?',
    options: ['commentEl.innerHTML = userText', 'commentEl.outerHTML = userText', 'commentEl.textContent = userText', 'document.write(userText)'],
    correctIndex: 2,
    correctAnswerLabel: 'commentEl.textContent = userText',
    whyCorrect: 'textContent escapes HTML characters and treats the input strictly as plain text.',
    whyOthersWrong: 'innerHTML, outerHTML, and document.write parse raw HTML markup, creating Cross-Site Scripting (XSS) risks.',
    detailedExplanation: 'Never insert untrusted user input into innerHTML without sanitizing it first.',
    similarQuestion: { prompt: 'How do you read the text typed inside an <input> box?', answer: 'input.value (not textContent).' }
  },
  {
    id: 'sq-23', moduleId: 'mod-3', topicId: 'm3-changing-multiple', type: 'debug', difficulty: 'Medium', marks: 3,
    concept: 'Batch styling a NodeList',
    prompt: 'What is wrong with this attempt to turn all paragraphs navy blue?',
    code: 'document.querySelectorAll("p").style.color = "navy";',
    options: ['Color "navy" is invalid', 'querySelectorAll returns a NodeList, which has no .style property', 'Must use getElementById', 'style must be uppercase'],
    correctIndex: 1,
    correctAnswerLabel: 'querySelectorAll returns a NodeList, which has no .style property',
    whyCorrect: 'You must iterate over each Element inside the NodeList to modify its .style property.',
    whyOthersWrong: '"navy" is valid CSS, getElementById only selects one id, and style is lowercase.',
    detailedExplanation: 'Correct fix: document.querySelectorAll("p").forEach(p => { p.style.color = "navy"; });',
    similarQuestion: { prompt: 'Can you call .classList.add("active") directly on a NodeList?', answer: 'No — loop over each element first.' }
  },
  {
    id: 'sq-24', moduleId: 'mod-3', topicId: 'm3-creating-elements', type: 'drag-order', difficulty: 'Medium', marks: 3,
    concept: 'Safe DOM element creation & insertion',
    prompt: 'Arrange these lines in the most efficient order to create and append a new list item:',
    orderedLines: [
      'const li = document.createElement("li");',
      'li.classList.add("topic-item");',
      'li.textContent = "ES6 Classes";',
      'document.querySelector("#list").append(li);'
    ],
    correctAnswerLabel: 'createElement -> add class -> set textContent -> append to DOM',
    whyCorrect: 'Configure detached elements in memory BEFORE attaching them to minimize browser layout recalculations.',
    whyOthersWrong: 'Attempting to set li.textContent before li exists throws a ReferenceError.',
    detailedExplanation: 'append() accepts multiple Nodes or plain strings; appendChild() accepts strictly one Node.',
    similarQuestion: { prompt: 'What is li.isConnected immediately after document.createElement("li")?', answer: 'false until inserted into the document.' }
  },
  {
    id: 'sq-25', moduleId: 'mod-3', topicId: 'm3-changing-attributes', type: 'multi-select', difficulty: 'Hard', marks: 3,
    concept: 'Boolean HTML attributes & dataset',
    prompt: 'Select ALL correct ways to re-enable a disabled <button id="save">:',
    options: ['saveBtn.disabled = false;', 'saveBtn.removeAttribute("disabled");', 'saveBtn.setAttribute("disabled", "false");', 'saveBtn.toggleAttribute("disabled", false);'],
    correctIndices: [0, 1, 3],
    correctAnswerLabel: 'disabled = false, removeAttribute("disabled"), and toggleAttribute("disabled", false)',
    whyCorrect: 'Boolean attributes activate by presence alone; removing the attribute or setting the JS property to false re-enables the button.',
    whyOthersWrong: 'setAttribute("disabled", "false") STILL keeps the disabled attribute present in HTML, leaving the button disabled!',
    detailedExplanation: 'The same rule applies to checked, readonly, and hidden boolean attributes.',
    similarQuestion: { prompt: 'Which property reads data-course-id on an element?', answer: 'el.dataset.courseId' }
  },
  {
    id: 'sq-26', moduleId: 'mod-3', topicId: 'm3-traversing-dom', type: 'mcq', difficulty: 'Medium', marks: 2,
    concept: 'closest() vs parentElement',
    prompt: 'A user clicks a trash icon <span> inside a <button> inside a <tr> table row. Which traversal call reliably finds that row?',
    options: ['e.target.parentElement', 'e.target.closest("tr")', 'e.target.nextElementSibling', 'e.target.children[0]'],
    correctIndex: 1,
    correctAnswerLabel: 'e.target.closest("tr")',
    whyCorrect: 'closest("tr") walks up through all ancestors regardless of how deeply nested the icon is.',
    whyOthersWrong: 'parentElement only moves up one level (to <button>, not <tr>).',
    detailedExplanation: 'closest() also checks the starting element itself before climbing ancestors.',
    similarQuestion: { prompt: 'What does closest(".missing") return if no ancestor matches?', answer: 'null' }
  },
  {
    id: 'sq-27', moduleId: 'mod-3', topicId: 'm3-adding-elements', type: 'output', difficulty: 'Hard', marks: 3,
    concept: 'Moving an existing node with append()',
    prompt: 'Predict the text order of the two <li> elements inside #b after running:',
    code: 'const a = document.createElement("ul");\nconst b = document.createElement("ul");\nconst li1 = document.createElement("li"); li1.textContent = "1";\nconst li2 = document.createElement("li"); li2.textContent = "2";\na.append(li1);\nb.append(li2, li1);\nconsole.log(a.children.length, b.children.length);',
    expectedOutput: '0 2',
    correctAnswerLabel: '0 2',
    whyCorrect: 'A DOM node can live in only ONE place at a time. Appending li1 to b MOVES it out of a!',
    whyOthersWrong: 'Students often expect 1 2 thinking append() copies the node.',
    detailedExplanation: 'To duplicate an element instead of moving it, call li1.cloneNode(true) first.',
    similarQuestion: { prompt: 'How do you copy an element along with all its child nodes?', answer: 'element.cloneNode(true)' }
  }
];
