import { SirQuestion } from '../types/course';
import { sirActualAnswerKey } from './sirActualAnswers';

/**
 * Original 20 questions from Teacher's 13-page CSC-352 Quiz ("Sir's Actual Quiz").
 * Verified answer keys are stored separately in `./sirActualAnswers.ts` and merged
 * strictly for post-submission evaluation—never revealed before submission.
 */
type RawActualQuestion = Omit<
  SirQuestion,
  'correctIndex' | 'correctIndices' | 'orderedLines' | 'expectedOutput' | 'acceptedOutputs' | 'correctAnswerLabel' | 'whyCorrect' | 'whyOthersWrong' | 'detailedExplanation' | 'similarQuestion'
>;

const rawActualQuestions: RawActualQuestion[] = [
  {
    id: 'actual-q1',
    moduleId: 'mod-3',
    topicId: 'm3-create-element',
    type: 'drag-order',
    difficulty: 'Easy',
    marks: 2,
    sourcePage: 'Page 1',
    concept: 'Creating & Appending Elements',
    prompt:
      'A notification must be prepared completely before it is inserted into the document. The container is already available as notifications. Arrange the three required statements into the correct execution order. One statement is unused.',
    requiredOrderCount: 3,
    unusedItemNote: 'Unused distractor: notifications.remove();',
    // Displayed in scrambled order to student; answer key holds exact correct 3-step sequence.
    pairs: undefined,
    options: [
      'const msg = document.createElement("p");',
      'notifications.appendChild(msg);',
      'msg.textContent = "Saved";',
      'notifications.remove();'
    ]
  },
  {
    id: 'actual-q2',
    moduleId: 'mod-1',
    topicId: 'm1-intro-js',
    type: 'mcq',
    difficulty: 'Easy',
    marks: 1,
    sourcePage: 'Page 1',
    concept: 'Console Methods',
    prompt:
      'A registration form has detected a deprecated feature. The developer wants a warning in the console, not an exception or an error-level log. Which statement is appropriate?',
    options: [
      'console.warn("Deprecated feature");',
      'console.clear();',
      'console.log("Deprecated feature");',
      'console.error("Deprecated feature");'
    ]
  },
  {
    id: 'actual-q3',
    moduleId: 'mod-3',
    topicId: 'm3-query-selector',
    type: 'mcq',
    difficulty: 'Easy',
    marks: 1,
    sourcePage: 'Page 2',
    concept: 'CSS Descendant Selector',
    prompt: 'A page contains two Save buttons. Which expression selects only the Save button inside the settings section?',
    htmlCode: `<section id="profile">\n    <button class="save">Save</button>\n</section>\n\n<section id="settings">\n    <button class="save">Save</button>\n</section>`,
    options: [
      'document.querySelector(".save")',
      'document.querySelector("#settings .save")',
      'document.getElementById(".save")',
      'document.querySelector("#settings.save")'
    ]
  },
  {
    id: 'actual-q4',
    moduleId: 'mod-3',
    topicId: 'm3-dom-intro',
    type: 'mcq',
    difficulty: 'Easy',
    marks: 1,
    sourcePage: 'Page 2',
    concept: 'In-Memory DOM',
    prompt:
      'A student changes a heading using the browser developer console. The heading changes on screen, but the original file on disk is unchanged. What best explains this?',
    options: [
      'The console edited the CSS file rather than the document.',
      'The browser permanently rewrote the HTML file on disk.',
      'JavaScript modified the in-memory DOM representation of the page.',
      'The DOM is a copy of the JavaScript source code only.'
    ]
  },
  {
    id: 'actual-q5',
    moduleId: 'mod-3',
    topicId: 'm3-attributes',
    type: 'output',
    difficulty: 'Medium',
    marks: 2,
    sourcePage: 'Page 3',
    concept: 'Attribute vs DOM Property',
    prompt:
      'The following code runs after the page loads, before any user interaction. What does it print? (Original options: A. Sukkur Sukkur, B. Karachi Sukkur, C. Sukkur Karachi, D. Karachi Karachi)',
    htmlCode: `<input id="city" value="Sukkur">`,
    code: `const input = document.getElementById("city");\n\ninput.value = "Karachi";\n\nconsole.log(input.value, input.getAttribute("value"));`
  },
  {
    id: 'actual-q6',
    moduleId: 'mod-3',
    topicId: 'm3-classlist',
    type: 'drag-order',
    difficulty: 'Easy',
    marks: 2,
    sourcePage: 'Page 3',
    concept: 'Adding a Class to Multiple Elements',
    prompt:
      'A dashboard must mark every existing .task element as complete by adding the CSS class done. Arrange the required fragments into a valid solution. One fragment is unused.',
    requiredOrderCount: 2,
    unusedItemNote: 'Unused distractor: tasks.classList.add("done");',
    options: [
      'const tasks = document.querySelectorAll(".task");',
      'tasks.forEach(task => { task.classList.add("done"); });',
      'tasks.classList.add("done");'
    ]
  },
  {
    id: 'actual-q7',
    moduleId: 'mod-1',
    topicId: 'm1-intro-js',
    type: 'multi-select',
    difficulty: 'Easy',
    marks: 2,
    sourcePage: 'Page 4',
    concept: 'Console Methods',
    prompt:
      'While debugging a dashboard, a developer needs to clear the console and separately log a failed request at error level. Select the TWO statements that perform these operations.',
    options: [
      'console.log("Console cleared");',
      'console.warn("Request failed");',
      'console.clear();',
      'console.error("Request failed");'
    ]
  },
  {
    id: 'actual-q8',
    moduleId: 'mod-3',
    topicId: 'm3-query-selector-all',
    type: 'multi-select',
    difficulty: 'Medium',
    marks: 2,
    sourcePage: 'Page 4',
    concept: 'Selecting a Collection',
    prompt:
      'The markup below is the complete body. Which TWO expressions return a collection containing exactly the two product cards and no other elements?',
    htmlCode: `<div class="product">Laptop</div>\n<div class="product">Mouse</div>\n<div class="banner">Sale</div>`,
    options: [
      'document.querySelectorAll(".product")',
      'document.getElementsByTagName("div")',
      'document.getElementsByClassName("product")',
      'document.querySelector(".product")'
    ]
  },
  {
    id: 'actual-q9',
    moduleId: 'mod-3',
    topicId: 'm3-dom-traversal',
    type: 'matching',
    difficulty: 'Medium',
    marks: 3,
    sourcePage: 'Page 5',
    concept: 'DOM Traversal',
    unusedItemNote: 'Unused expression: firstElementChild',
    prompt: 'In the menu below, current refers to the <li> element with ID about. Match each target with its correct expression.',
    htmlCode: `<ul id="menu">\n    <li id="home">Home</li>\n    <li id="about">About</li>\n    <li id="contact">Contact</li>\n</ul>`,
    pairs: [
      { expression: 'Menu container', description: 'current.parentElement' },
      { expression: 'Home item', description: 'current.previousElementSibling' },
      { expression: 'Contact item', description: 'current.nextElementSibling' }
    ]
  },
  {
    id: 'actual-q10',
    moduleId: 'mod-3',
    topicId: 'm3-htmlcollection-nodelist',
    type: 'mcq',
    difficulty: 'Hard',
    marks: 2,
    sourcePage: 'Page 6',
    concept: 'Live Collection Mutation',
    prompt:
      'The following loop is intended to remove the class pending from all three list items. Because the collection is live, some items are skipped. Which replacement loop reliably removes the class from every item?',
    htmlCode: `<ul>\n    <li class="pending">A</li>\n    <li class="pending">B</li>\n    <li class="pending">C</li>\n</ul>`,
    code: `const items = document.getElementsByClassName("pending");\n\nfor (let i = 0; i < items.length; i++) {\n    items[i].classList.remove("pending");\n}`,
    options: [
      'for (let i = 0; i < items.length; i++) { items[0].classList.remove("pending"); }',
      'items.forEach(item => item.classList.remove("pending"));',
      'while (items.length > 0) { items[items.length].classList.remove("pending"); }',
      'while (items.length > 0) { items[0].classList.remove("pending"); }'
    ]
  },
  {
    id: 'actual-q11',
    moduleId: 'mod-3',
    topicId: 'm3-attributes',
    type: 'multi-select',
    difficulty: 'Easy',
    marks: 2,
    sourcePage: 'Page 7',
    concept: 'Attributes & Properties',
    prompt: 'A link has been selected as link. Select TWO independent statements that can change its destination to help.html.',
    options: [
      'link.setAttribute("href", "help.html");',
      'link.textContent = "help.html";',
      'link.href = "help.html";',
      'link.value = "help.html";'
    ]
  },
  {
    id: 'actual-q12',
    moduleId: 'mod-3',
    topicId: 'm3-create-element',
    type: 'matching',
    difficulty: 'Easy',
    marks: 4,
    sourcePage: 'Page 7',
    concept: 'DOM Manipulation Methods',
    prompt:
      'A developer is building a dynamic playlist. Match each expression with its purpose. Assume list, item, and oldItem are elements, and oldItem is a child of list.',
    pairs: [
      { expression: 'list.prepend(item)', description: 'Insert item at the beginning of list' },
      { expression: 'document.createElement("li")', description: 'Create a detached list item' },
      { expression: 'list.appendChild(item)', description: 'Insert item at the end of list' },
      { expression: 'list.removeChild(oldItem)', description: 'Detach the specified child from list' }
    ]
  },
  {
    id: 'actual-q13',
    moduleId: 'mod-3',
    topicId: 'm3-remove-element',
    type: 'mcq',
    difficulty: 'Medium',
    marks: 2,
    sourcePage: 'Page 8',
    concept: 'Removing Elements',
    prompt:
      'The code throws an exception because removeChild() is called on the wrong parent. Which statement correctly removes the message paragraph?',
    htmlCode: `<div id="outer">\n    <div id="inner">\n        <p id="message">Old message</p>\n    </div>\n</div>`,
    code: `const outer = document.getElementById("outer");\nconst message = document.getElementById("message");\n\nouter.removeChild(message);`,
    options: [
      'outer.firstElementChild.remove();',
      'message.remove();',
      'message.removeChild(outer);',
      'outer.remove();'
    ]
  },
  {
    id: 'actual-q14',
    moduleId: 'mod-3',
    topicId: 'm3-dom-traversal',
    type: 'true-false',
    difficulty: 'Easy',
    marks: 1,
    sourcePage: 'Page 8',
    concept: 'children Property',
    prompt: 'The children property of an element includes HTML comment nodes whenever those comments appear between its elements.',
    options: ['True', 'False']
  },
  {
    id: 'actual-q15',
    moduleId: 'mod-3',
    topicId: 'm3-dom-traversal',
    type: 'true-false',
    difficulty: 'Easy',
    marks: 1,
    sourcePage: 'Page 9',
    concept: 'nextElementSibling',
    prompt: 'The expression below evaluates to "b", even though an HTML comment separates the two paragraphs.',
    htmlCode: `<p id="a">First</p>\n<!-- separator -->\n<p id="b">Second</p>`,
    code: `document.getElementById("a").nextElementSibling.id`,
    options: ['True', 'False']
  },
  {
    id: 'actual-q16',
    moduleId: 'mod-3',
    topicId: 'm3-dom-traversal',
    type: 'mcq',
    difficulty: 'Medium',
    marks: 2,
    sourcePage: 'Page 9',
    concept: 'firstChild vs firstElementChild',
    prompt: 'Consider the following HTML. Which expression returns the text node containing Hello, rather than the span element?',
    htmlCode: `<div id="box">Hello<span>World</span></div>`,
    options: [
      'document.getElementById("box").firstElementChild',
      'document.getElementById("box").children[0]',
      'document.getElementById("box").querySelector("span")',
      'document.getElementById("box").firstChild'
    ]
  },
  {
    id: 'actual-q17',
    moduleId: 'mod-3',
    topicId: 'm3-dom-traversal',
    type: 'output',
    difficulty: 'Hard',
    marks: 2,
    sourcePage: 'Page 10',
    croppedNote: 'The original screenshot was cropped; visible HTML and JavaScript were reconstructed as shown.',
    concept: 'Chained DOM Traversal',
    prompt: 'Predict the console output produced by the following HTML and JavaScript:',
    htmlCode: `<div id="panel">\n    <article id="first">\n        <h2>A</h2>\n        <p>One</p>\n    </article>\n\n    <article id="second">\n        <h2>B</h2>\n        <p>Two</p>\n    </article>\n</div>`,
    code: `const heading = document.querySelector("#first h2");\nconst card = heading.parentElement.nextElementSibling;\n\nconsole.log(card.lastElementChild.textContent);`
  },
  {
    id: 'actual-q18',
    moduleId: 'mod-3',
    topicId: 'm3-textcontent-innerhtml',
    type: 'debug',
    difficulty: 'Easy',
    marks: 2,
    sourcePage: 'Page 11',
    croppedNote: 'The original option wording was partially cropped in the uploaded image; the core code correction is preserved.',
    concept: 'Changing Button Text',
    prompt: 'A developer wants to change the visible text inside the button below from "Submit" to "Send". Which JavaScript statement works correctly?',
    htmlCode: `<button id="submit">Submit</button>`,
    code: `const button = document.getElementById("submit");\n// Replace broken assignment to change visible button text`,
    options: [
      'button.textContent = "Send";',
      'button.value = "Send";',
      'button.setAttribute("value", "Send");',
      'button.className = "Send";'
    ]
  },
  {
    id: 'actual-q19',
    moduleId: 'mod-3',
    topicId: 'm3-htmlcollection-nodelist',
    type: 'matching',
    difficulty: 'Medium',
    marks: 5,
    sourcePage: 'Page 12',
    concept: 'DOM Selection Return Types',
    prompt: 'Match each selection expression with the most precise description of its return value. Assume matching elements exist.',
    pairs: [
      { expression: 'document.querySelectorAll(".card")', description: 'Static NodeList of matches' },
      { expression: 'document.querySelector(".card")', description: 'First matching element' },
      { expression: 'document.getElementById("main")', description: 'Element with the specified ID' },
      { expression: 'document.getElementsByClassName("card")', description: 'Live HTMLCollection by class' },
      { expression: 'document.getElementsByTagName("li")', description: 'Live HTMLCollection by tag' }
    ]
  },
  {
    id: 'actual-q20',
    moduleId: 'mod-3',
    topicId: 'm3-htmlcollection-nodelist',
    type: 'output',
    difficulty: 'Hard',
    marks: 2,
    sourcePage: 'Page 13',
    croppedNote: 'The original screenshot was cropped; visible HTML and JavaScript were reconstructed as shown.',
    concept: 'Static vs Live Collections',
    prompt: 'Predict the console output after the new <li> element is appended:',
    htmlCode: `<ul id="list">\n    <li>A</li>\n    <li>B</li>\n</ul>`,
    code: `const a = document.querySelectorAll("#list li");\n\nconst b = document\n    .getElementById("list")\n    .getElementsByTagName("li");\n\nconst item = document.createElement("li");\n\ndocument.getElementById("list").appendChild(item);\n\nconsole.log(a.length, b.length);`
  }
];

/** Questions merged with the separated verified answer key strictly for grading and post-submission review. */
export const sirActualQuestions: SirQuestion[] = rawActualQuestions.map(q => {
  const key = sirActualAnswerKey[q.id];
  return {
    ...q,
    ...key
  };
});

export const sirQuestionPatterns = [
  'Code output prediction — trace HTML and JavaScript to find exact console output',
  'Correct code ordering — arrange statements in valid execution order (ignoring distractors)',
  'Multiple select — identify TWO correct DOM expressions simultaneously',
  'DOM traversal — trace parentElement, children, previousElementSibling, nextElementSibling',
  'Debugging — spot why removeChild() throws or a live loop skips elements',
  'Matching — pair DOM methods with their exact return type or purpose',
  'True/False — distinguish subtle DOM edge cases (comments, text nodes, element nodes)',
  'Static vs live collections — predict length changes after appending/removing nodes',
  'Scenario-based selection — pick the safest, cleanest DOM method for a real UI task'
];

export const sirExtraPracticeTopics = [
  'querySelector() vs querySelectorAll()',
  'getElementById()',
  'getElementsByClassName() vs getElementsByTagName()',
  'NodeList vs HTMLCollection',
  'Static vs live collections',
  'firstChild vs firstElementChild',
  'children vs childNodes',
  'parentElement, previousElementSibling, nextElementSibling',
  'createElement(), appendChild() vs prepend()',
  'remove() vs removeChild()',
  'textContent vs innerHTML',
  'HTML attributes vs DOM properties',
  'classList.add() and classList.remove()',
  'Console methods (log, warn, error, clear)',
  'forEach() and collection iteration'
];
