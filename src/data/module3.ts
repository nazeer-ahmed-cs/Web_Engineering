import { Topic } from '../types/course';

export const module3Topics: Topic[] = [
  {
    id: 'm3-intro-dom',
    moduleId: 'mod-3',
    order: 1,
    title: 'Introduction to DOM',
    summary: 'How browsers parse HTML into a live tree of objects accessible via JavaScript.',
    estimatedMinutes: 8,
    objectives: [
      'Explain what the Document Object Model (DOM) is.',
      'Understand the parent, child, and sibling tree structure.',
      'Distinguish between window and document.'
    ],
    explanation:
      'The Document Object Model (DOM) is a programming interface representing an HTML webpage as a live tree of nodes and objects. When a browser loads HTML, it constructs the DOM tree so JavaScript can dynamically read, modify, add, or remove elements, attributes, and styles without reloading the page.',
    definitions: [
      { term: 'DOM Tree', definition: 'Hierarchical representation of HTML elements starting from document → html → head & body.' },
      { term: 'document', definition: 'Entry-point object inside window representing the loaded web page.' }
    ],
    syntax: `console.log(document.title);
console.log(document.body);
console.log(document.documentElement);`,
    codeExample: `// Inspecting the document object
console.log("Page title:", document.title);
console.log("URL:", document.URL);
console.log("Root tag:", document.documentElement.tagName);
console.log("Body children:", document.body.children.length);`,
    codeExplanation: [
      'document.title reads the <title> tag value.',
      'document.documentElement points directly to the <html> root element.',
      'document.body.children returns an HTMLCollection of direct child elements inside <body>.'
    ],
    expectedOutput: `Page title: Web Engineering Mastery
URL: https://example.com
Root tag: HTML
Body children: 1`,
    realWorldExample:
      'Updating a live shopping cart badge, toggling dark mode, or adding new comments without refreshing the browser.',
    commonMistakes: [
      'Running DOM selection code in <head> before <body> has loaded, returning null. Always use defer or DOMContentLoaded.'
    ],
    examQuestions: [
      {
        question: 'Explain the relationship between the window object and the document object.',
        answer: 'window is the global browser object representing the tab/viewport (timers, localStorage, alert). document is a property of window (window.document) representing the loaded HTML page.'
      }
    ],
    quickRevision: [
      'DOM turns HTML into a live JavaScript object tree.',
      'window is the tab; document is the page inside it.',
      'Always wait for DOM parsing (defer / DOMContentLoaded).'
    ],
    interactiveWidget: 'dom-link',
    practiceQuiz: [
      {
        question: 'Which object is the root entry point for accessing HTML elements in JavaScript?',
        options: ['html', 'document', 'DOMTree', 'page'],
        correctIndex: 1,
        explanation: 'The document object exposes methods like querySelector() and getElementById() to access the page.'
      }
    ]
  },
  {
    id: 'm3-console-functions',
    moduleId: 'mod-3',
    order: 2,
    title: 'Console Object Functions',
    summary: 'Debugging effectively with console.log(), console.clear(), console.error(), and console.warn().',
    estimatedMinutes: 7,
    objectives: [
      'Use console.log(), console.warn(), console.error(), and console.clear() appropriately.',
      'Distinguish log severity levels during debugging.'
    ],
    explanation:
      'The browser’s console object provides built-in debugging utilities inside Developer Tools. Using the right severity function keeps logs readable:\n• console.log(): General informational output.\n• console.warn(): Non-fatal warnings (highlighted in amber).\n• console.error(): Errors and failure messages (highlighted in red with stack traces).\n• console.clear(): Clears previously printed console messages.',
    definitions: [
      { term: 'console.log()', definition: 'Prints standard debugging values or messages to the console.' },
      { term: 'console.warn()', definition: 'Prints a cautionary warning message.' },
      { term: 'console.error()', definition: 'Prints an error message, typically with a stack trace.' },
      { term: 'console.clear()', definition: 'Wipes the current console output buffer.' }
    ],
    syntax: `console.log("Info");
console.warn("Warning");
console.error("Error");
console.clear();`,
    codeExample: `console.log("Step 1: App initialized");
console.warn("Warning: Deprecated API parameter used");
console.error("Error: Failed to load user profile");
// console.clear(); // Uncomment to wipe console output`,
    codeExplanation: [
      'console.log prints a standard informational line.',
      'console.warn flags a potential issue without halting code.',
      'console.error reports failures clearly in red.',
      'console.clear erases earlier output when you want a clean slate.'
    ],
    expectedOutput: `Step 1: App initialized
[WARN] Warning: Deprecated API parameter used
[ERROR] Error: Failed to load user profile`,
    realWorldExample:
      'Developers inspect API payloads with console.log(), warn about missing optional config with console.warn(), and report caught exceptions with console.error().',
    commonMistakes: [
      'Leaving sensitive tokens or noisy console.log() statements inside production code.',
      'Confusing console.error() with throw — console.error() only logs text and does NOT stop execution.'
    ],
    examQuestions: [
      {
        question: 'Does console.error("Failure") stop program execution like throw new Error("Failure")?',
        answer: 'No. console.error() simply prints a styled error message to the console and execution continues normally.'
      }
    ],
    quickRevision: [
      'log = info, warn = caution, error = failure, clear = wipe.',
      'console.error() does NOT halt execution.'
    ],
    practiceQuiz: [
      {
        question: 'Which console function removes all previous messages from the console?',
        options: ['console.reset()', 'console.empty()', 'console.clear()', 'console.delete()'],
        correctIndex: 2,
        explanation: 'console.clear() clears the console output.'
      }
    ]
  },
  {
    id: 'm3-query-selector',
    moduleId: 'mod-3',
    order: 3,
    title: 'querySelector()',
    summary: 'Select the FIRST element matching any valid CSS selector.',
    estimatedMinutes: 7,
    objectives: [
      'Select elements by tag, class, ID, attribute, or descendant CSS selector.',
      'Handle null when no element matches.'
    ],
    explanation:
      'document.querySelector(selector) accepts any valid CSS selector string and returns the FIRST matching Element in document order, or null if no element matches. It is the most flexible single-element selector in modern JavaScript.',
    definitions: [
      { term: 'CSS Selector', definition: 'Pattern syntax used in CSS such as "#id", ".class", "ul > li", or "input[type=email]".' }
    ],
    syntax: `const el = document.querySelector(".card .title");`,
    codeExample: `// Example selectors
const mainTitle = document.querySelector("#hero-title");
const firstCard = document.querySelector(".card");
const emailInput = document.querySelector('input[type="email"]');

console.log("Matched title:", Boolean(mainTitle));
console.log("Matched first card:", Boolean(firstCard));
console.log("Returns null when missing:", document.querySelector(".nope"));`,
    codeExplanation: [
      'Uses # for ID, . for class, and bracket syntax for attributes.',
      'Always stops and returns only the FIRST matching element.',
      'Returns null when nothing matches.'
    ],
    expectedOutput: `Matched title: false
Matched first card: false
Returns null when missing: null`,
    realWorldExample:
      'Grabbing a specific form or submit button inside a page component (`document.querySelector("#login-form button")`).',
    commonMistakes: [
      'Forgetting the leading # for IDs or . for classes (passing "card" looks for a <card> tag!).',
      'Expecting querySelector() to return multiple elements — use querySelectorAll() for that.'
    ],
    examQuestions: [
      {
        question: 'What does querySelector(".item") return if there are 5 elements with class "item"?',
        answer: 'It returns only the FIRST matching element in document order.'
      }
    ],
    quickRevision: [
      'Accepts ANY CSS selector.',
      'Returns FIRST matching Element, or null.',
      'Include # for IDs and . for classes.'
    ],
    interactiveWidget: 'dom-link',
    practiceQuiz: [
      {
        question: 'What does document.querySelector(".missing") return?',
        options: ['[]', 'undefined', 'null', 'Throws error'],
        correctIndex: 2,
        explanation: 'querySelector() returns null when no element matches the selector.'
      }
    ]
  },
  {
    id: 'm3-query-selector-all',
    moduleId: 'mod-3',
    order: 4,
    title: 'querySelectorAll()',
    summary: 'Select ALL matching elements as a static NodeList supporting forEach().',
    estimatedMinutes: 7,
    objectives: [
      'Iterate over a static NodeList using forEach() or for...of.',
      'Convert a NodeList to a true Array with Array.from() or spread.'
    ],
    explanation:
      'document.querySelectorAll(selector) returns a static NodeList containing EVERY element matching the given CSS selector. If no elements match, it returns an empty NodeList (length 0). Unlike HTMLCollection, a NodeList directly supports .forEach().',
    definitions: [
      { term: 'Static NodeList', definition: 'A snapshot collection of nodes that does NOT automatically update when new matching elements are later added to the DOM.' }
    ],
    syntax: `const items = document.querySelectorAll(".item");
items.forEach(item => console.log(item.textContent));`,
    codeExample: `const list = document.querySelectorAll("li.active");
console.log("Count:", list.length);

// Convert NodeList to Array to use map/filter
const texts = [...list].map(el => el.textContent);
console.log("Texts:", texts);`,
    codeExplanation: [
      'querySelectorAll returns a static NodeList (never null; length is 0 if empty).',
      'Spreading [...list] converts it into a full array so map() and filter() work.'
    ],
    expectedOutput: `Count: 0
Texts: []`,
    realWorldExample:
      'Selecting all checkboxes inside a form, toggling classes on every menu link, or reading values from multiple quiz inputs.',
    commonMistakes: [
      'Calling .map() directly on a NodeList (NodeList has forEach(), not map/filter!).',
      'Expecting a querySelectorAll() NodeList to update automatically after appendChild().'
    ],
    examQuestions: [
      {
        question: 'Compare a static NodeList (querySelectorAll) and a live HTMLCollection (getElementsByClassName).',
        answer: 'A static NodeList does NOT reflect future DOM changes and supports forEach(). A live HTMLCollection updates automatically when the DOM changes, and lacks forEach().'
      }
    ],
    quickRevision: [
      'Returns a STATIC NodeList (never null).',
      'Supports forEach(), NOT map()/filter().',
      'Convert with [...list] or Array.from(list).'
    ],
    interactiveWidget: 'dom-link',
    practiceQuiz: [
      {
        question: 'Which array-like method works directly on a NodeList returned by querySelectorAll()?',
        options: ['map()', 'filter()', 'forEach()', 'reduce()'],
        correctIndex: 2,
        explanation: 'NodeList implements forEach(), whereas map(), filter(), and reduce() require converting to an Array first.'
      }
    ]
  },
  {
    id: 'm3-get-element-by-id',
    moduleId: 'mod-3',
    order: 5,
    title: 'getElementById()',
    summary: 'Direct, fast selection of a single unique element by its HTML id attribute.',
    estimatedMinutes: 6,
    objectives: [
      'Select an element by its exact ID without the # prefix.',
      'Explain why IDs should be unique within a document.'
    ],
    explanation:
      'document.getElementById(id) looks up an element whose id attribute matches the given string directly. Unlike querySelector(), do NOT include the # symbol! It is very fast because IDs are intended to be unique on each page. If no element matches, it returns null.',
    definitions: [
      { term: 'ID Attribute', definition: 'A unique identifier assigned to a single HTML element on a page.' }
    ],
    syntax: `const header = document.getElementById("main-header");`,
    codeExample: `// Do NOT pass "#main-header" — pass only the ID string
const title = document.getElementById("page-title");
if (title) {
  title.textContent = "Updated Title";
} else {
  console.log("Element #page-title not found (returned null)");
}`,
    codeExplanation: [
      'Line 2 searches strictly for id="page-title".',
      'Checking if (title) guards against TypeError when the element does not exist.'
    ],
    expectedOutput: `Element #page-title not found (returned null)`,
    realWorldExample:
      'Targeting the root mount node (`document.getElementById("root")`) in React apps or grabbing a specific modal dialog.',
    commonMistakes: [
      'Including "#" (`getElementById("#header")`) — that searches for an id literally containing a hash character and returns null!'
    ],
    examQuestions: [
      {
        question: 'Compare getElementById("box") and querySelector("#box").',
        answer: 'Both return the same matching Element or null. getElementById takes a bare ID name (no #) and is slightly faster; querySelector takes a full CSS selector and works for complex queries.'
      }
    ],
    quickRevision: [
      'NO # prefix allowed.',
      'Returns single Element or null.',
      'IDs should be unique per HTML page.'
    ],
    interactiveWidget: 'dom-link',
    practiceQuiz: [
      {
        question: 'Which call correctly selects <div id="banner">?',
        options: ['getElementById("#banner")', 'getElementById(".banner")', 'getElementById("banner")', 'getElementsById("banner")'],
        correctIndex: 2,
        explanation: 'getElementById (singular) takes the exact ID name without # or .'
      }
    ]
  },
  {
    id: 'm3-get-elements-by-tag',
    moduleId: 'mod-3',
    order: 6,
    title: 'getElementsByTagName()',
    summary: 'Retrieve a live HTMLCollection of all elements sharing a given HTML tag name.',
    estimatedMinutes: 6,
    objectives: [
      'Select elements by tag name (e.g., "p", "li", "button").',
      'Understand live HTMLCollection behavior.'
    ],
    explanation:
      'getElementsByTagName(tagName) returns a LIVE HTMLCollection of every element with that tag name (case-insensitive in HTML documents). Because it is live, adding or removing matching elements automatically changes the collection’s length.',
    definitions: [
      { term: 'Live HTMLCollection', definition: 'An array-like element list that automatically updates when elements are added or removed in the DOM.' }
    ],
    syntax: `const paragraphs = document.getElementsByTagName("p");`,
    codeExample: `const listItems = document.getElementsByTagName("li");
console.log("Initial <li> count:", listItems.length);

// Works with for...of or Array.from(), NOT .forEach()
for (const li of listItems) {
  console.log(li.textContent);
}`,
    codeExplanation: [
      'Notice the plural name getElementsByTagName.',
      'Iterating with for...of works cleanly; calling listItems.forEach() would throw a TypeError.'
    ],
    expectedOutput: `Initial <li> count: 0`,
    realWorldExample:
      'Counting all images (<img>) or links (<a>) inside an article container.',
    commonMistakes: [
      'Forgetting the plural "s" (getElementByTagName throws TypeError).',
      'Calling .forEach() directly on an HTMLCollection.'
    ],
    examQuestions: [
      {
        question: 'Can you safely loop and remove elements from a live HTMLCollection going forward from 0 to length?',
        answer: 'No — removing index 0 shrinks the live collection immediately and shifts items left, causing elements to be skipped. Loop backward or convert to an Array first.'
      }
    ],
    quickRevision: [
      'Plural: getElementsByTagName().',
      'Returns LIVE HTMLCollection.',
      'No .forEach() directly; use for...of or Array.from().'
    ],
    interactiveWidget: 'dom-link',
    practiceQuiz: [
      {
        question: 'What data structure does getElementsByTagName() return?',
        options: ['Standard Array', 'Static NodeList', 'Live HTMLCollection', 'Single Element'],
        correctIndex: 2,
        explanation: 'It returns a live HTMLCollection that stays synced with DOM changes.'
      }
    ]
  },
  {
    id: 'm3-get-elements-by-class',
    moduleId: 'mod-3',
    order: 7,
    title: 'getElementsByClassName()',
    summary: 'Select all elements having specified class name(s) as a live HTMLCollection.',
    estimatedMinutes: 6,
    objectives: [
      'Pass bare class names without the leading dot.',
      'Match elements containing multiple classes using space-separated names.'
    ],
    explanation:
      'getElementsByClassName(classNames) returns a LIVE HTMLCollection of elements having ALL specified class names. Pass class names WITHOUT a leading dot (.). Multiple space-separated classes match elements that contain every listed class.',
    definitions: [
      { term: 'Multi-Class Match', definition: 'Passing "btn primary" selects only elements carrying BOTH btn AND primary classes.' }
    ],
    syntax: `const cards = document.getElementsByClassName("card");
const activeCards = document.getElementsByClassName("card active");`,
    codeExample: `const cards = document.getElementsByClassName("demo-card");
console.log("Found cards:", cards.length);

// Safe array conversion for array methods
const cardArray = Array.from(cards);
console.log("Is Array:", Array.isArray(cardArray));`,
    codeExplanation: [
      'No leading dot is used with getElementsByClassName.',
      'Array.from(cards) converts the live HTMLCollection into a true static Array.'
    ],
    expectedOutput: `Found cards: 0
Is Array: true`,
    realWorldExample:
      'Updating themes or visibility on dynamically added notification banners sharing a class.',
    commonMistakes: [
      'Adding a dot prefix like getElementsByClassName(".card") — returns an empty collection!'
    ],
    examQuestions: [
      {
        question: 'How does getElementsByClassName("a b") match elements?',
        answer: 'It matches elements that have BOTH class "a" AND class "b" (order does not matter).'
      }
    ],
    quickRevision: [
      'NO leading dot (.) prefix.',
      'Returns LIVE HTMLCollection.',
      'Space-separated names require ALL classes to match.'
    ],
    interactiveWidget: 'dom-link',
    practiceQuiz: [
      {
        question: 'Which call selects elements with class="note important"?',
        options: ['getElementsByClassName(".note.important")', 'getElementsByClassName("note important")', 'getElementByClassName("note")', 'getElementsByClassName("note, important")'],
        correctIndex: 1,
        explanation: 'Space-separated class names without dots match elements containing all listed classes.'
      }
    ]
  },
  {
    id: 'm3-node-vs-element',
    moduleId: 'mod-3',
    order: 8,
    title: 'Node vs Element',
    summary: 'Understanding the core DOM hierarchy: every Element is a Node, not every Node is an Element.',
    estimatedMinutes: 8,
    objectives: [
      'Distinguish Element nodes, Text nodes, Comment nodes, and Document nodes.',
      'Compare childNodes vs children and parentNode vs parentElement.'
    ],
    explanation:
      'In the DOM, EVERYTHING is a Node: HTML tags (Element nodes, nodeType 1), plain text and whitespace (Text nodes, nodeType 3), comments (Comment nodes, nodeType 8), and the document itself (Document node, nodeType 9). An Element is simply a specific type of Node representing an HTML tag.',
    definitions: [
      { term: 'Node', definition: 'Base interface for every item inside the DOM tree (elements, text, whitespace, comments).' },
      { term: 'Element', definition: 'A specialized Node representing an actual HTML tag like <div>, <p>, or <a>.' }
    ],
    syntax: `el.childNodes  // NodeList: ALL nodes (includes text & comments)
el.children    // HTMLCollection: ONLY Element tags`,
    codeExample: `const div = document.createElement("div");
div.innerHTML = "Hello <!-- note --> <span>World</span>";

console.log("childNodes count:", div.childNodes.length); // text + comment + text + span
console.log("children count:", div.children.length);     // only <span>

for (const node of div.childNodes) {
  console.log("nodeType:", node.nodeType, "name:", node.nodeName);
}`,
    codeExplanation: [
      'div.childNodes counts 4 nodes: "Hello ", comment, " ", and <span>.',
      'div.children ignores text and comments, counting only the 1 <span> element.'
    ],
    expectedOutput: `childNodes count: 4
children count: 1
nodeType: 3 name: #text
nodeType: 8 name: #comment
nodeType: 3 name: #text
nodeType: 1 name: SPAN`,
    realWorldExample:
      'Debugging unexpected #text nodes caused by line breaks/indentation in HTML when traversing with firstChild instead of firstElementChild.',
    commonMistakes: [
      'Using firstChild / nextSibling when you meant firstElementChild / nextElementSibling.'
    ],
    examQuestions: [
      {
        question: 'Compare childNodes and children properties.',
        answer: 'childNodes returns all child nodes (Elements, Text including whitespace, and Comments) as a NodeList. children returns only child Element tags as an HTMLCollection.'
      }
    ],
    quickRevision: [
      'Every Element is a Node; not every Node is an Element.',
      'nodeType: 1 = Element, 3 = Text, 8 = Comment.',
      'Prefer children / firstElementChild / nextElementSibling to skip whitespace.'
    ],
    practiceQuiz: [
      {
        question: 'What is the nodeType value for an HTML Element?',
        options: ['0', '1', '3', '8'],
        correctIndex: 1,
        explanation: 'Element nodes have nodeType 1; Text nodes are 3; Comment nodes are 8.'
      }
    ]
  },
  {
    id: 'm3-changing-attributes',
    moduleId: 'mod-3',
    order: 9,
    title: 'Changing Attributes',
    summary: 'Reading, updating, toggling, and removing HTML attributes and data-* attributes.',
    estimatedMinutes: 8,
    objectives: [
      'Use getAttribute(), setAttribute(), removeAttribute(), and hasAttribute().',
      'Toggle CSS classes cleanly using classList.'
    ],
    explanation:
      'HTML attributes (like src, href, alt, disabled, data-id) control element behavior and metadata. JavaScript lets you inspect and change them via standard methods (getAttribute, setAttribute, removeAttribute) or direct DOM properties (img.src, input.disabled, el.dataset.id, and el.classList).',
    definitions: [
      { term: 'classList', definition: 'Convenient API with add(), remove(), toggle(), and contains() for managing CSS classes.' },
      { term: 'dataset', definition: 'Object exposing custom data-* attributes in camelCase (e.g., data-user-id → el.dataset.userId).' }
    ],
    syntax: `el.setAttribute("href", "https://example.com");
el.getAttribute("href");
el.removeAttribute("disabled");
el.classList.toggle("active");`,
    codeExample: `const link = document.createElement("a");
link.setAttribute("href", "https://example.com");
link.setAttribute("data-course", "CSC-352");
link.classList.add("nav-link", "primary");

console.log("href:", link.getAttribute("href"));
console.log("dataset.course:", link.dataset.course);
console.log("has primary:", link.classList.contains("primary"));
link.classList.remove("primary");
console.log("classes:", link.className);`,
    codeExplanation: [
      'setAttribute adds href and a custom data-course attribute.',
      'dataset.course reads data-course cleanly.',
      'classList safely adds/checks/removes individual classes without overwriting others.'
    ],
    expectedOutput: `href: https://example.com
dataset.course: CSC-352
has primary: true
classes: nav-link`,
    realWorldExample:
      'Enabling/disabling a Submit button while validating a form, swapping image sources in a gallery, or toggling dark mode class on <html>.',
    commonMistakes: [
      'Overwriting all existing classes via el.className = "active" instead of using el.classList.add("active").',
      'Setting setAttribute("disabled", "false") — the mere presence of disabled disables a button! Use removeAttribute("disabled") or btn.disabled = false.'
    ],
    examQuestions: [
      {
        question: 'Why does button.setAttribute("disabled", "false") still keep the button disabled?',
        answer: 'disabled is a boolean HTML attribute: its presence alone disables the button regardless of value. Use button.disabled = false or button.removeAttribute("disabled").'
      }
    ],
    quickRevision: [
      'getAttribute / setAttribute / hasAttribute / removeAttribute.',
      'Use classList (add, remove, toggle, contains).',
      'Use dataset for data-* attributes.'
    ],
    interactiveWidget: 'dom-link',
    practiceQuiz: [
      {
        question: 'Which property accesses a data-student-id attribute on an element?',
        options: ['el.data.studentId', 'el.dataset.studentId', 'el.attr.studentId', 'el.getData("student-id")'],
        correctIndex: 1,
        explanation: 'data-* attributes map automatically to camelCase keys on el.dataset.'
      }
    ]
  },
  {
    id: 'm3-changing-values',
    moduleId: 'mod-3',
    order: 10,
    title: 'Changing Element Values',
    summary: 'Updating textContent, innerText, innerHTML, style, and form input values safely.',
    estimatedMinutes: 8,
    objectives: [
      'Compare textContent, innerText, and innerHTML (including XSS safety).',
      'Update form fields using .value and checked.'
    ],
    explanation:
      'To change what users see inside an element, pick the right property:\n• textContent: Fast, safe plain text (ignores CSS visibility, never parses HTML tags).\n• innerText: CSS-aware rendered text (slower, skips display:none).\n• innerHTML: Parses HTML markup (powerful but risky with untrusted input due to XSS attacks!).\n• .value: Used specifically for form controls (<input>, <textarea>, <select>).',
    definitions: [
      { term: 'XSS (Cross-Site Scripting)', definition: 'Security vulnerability caused by inserting untrusted user strings directly into innerHTML.' }
    ],
    syntax: `heading.textContent = "Plain safe text";
box.innerHTML = "<strong>Formatted</strong>";
input.value = "New input value";`,
    codeExample: `const p = document.createElement("p");
p.textContent = "<b>Not bold</b>";
console.log("textContent result:", p.innerHTML);

p.innerHTML = "<b>Actually bold</b>";
console.log("innerHTML text:", p.textContent);

const input = document.createElement("input");
input.value = "CSC-352";
console.log("input.value:", input.value);`,
    codeExplanation: [
      'Assigning HTML tags to textContent escapes them safely into literal text.',
      'Assigning tags to innerHTML parses them into real child DOM elements.',
      'Form inputs always store their current text in .value, not textContent.'
    ],
    expectedOutput: `textContent result: &lt;b&gt;Not bold&lt;/b&gt;
innerHTML text: Actually bold
input.value: CSC-352`,
    realWorldExample:
      'Displaying live quiz scores with textContent while keeping user comments safe from injected <script> tags.',
    commonMistakes: [
      'Inserting unescaped user input with innerHTML (XSS security risk).',
      'Reading input.textContent instead of input.value.'
    ],
    examQuestions: [
      {
        question: 'Compare textContent, innerText, and innerHTML.',
        answer: 'textContent returns/sets raw text safely without HTML parsing or layout calculation. innerText respects CSS styling (skips hidden elements). innerHTML parses/serializes HTML markup and carries XSS risk if given untrusted input.'
      }
    ],
    quickRevision: [
      'Default to textContent for plain text (fast & XSS-safe).',
      'Use innerHTML only for trusted markup.',
      'Use .value for <input>, <textarea>, <select>.'
    ],
    interactiveWidget: 'dom-link',
    practiceQuiz: [
      {
        question: 'Which property is safest when displaying untrusted user input as text?',
        options: ['innerHTML', 'outerHTML', 'textContent', 'document.write'],
        correctIndex: 2,
        explanation: 'textContent treats input strictly as plain text and never executes injected HTML/scripts.'
      }
    ]
  },
  {
    id: 'm3-traversing-dom',
    moduleId: 'mod-3',
    order: 11,
    title: 'Traversing the DOM',
    summary: 'Moving upward, downward, and sideways across the DOM tree.',
    estimatedMinutes: 8,
    objectives: [
      'Move up with parentElement and closest().',
      'Move down with children, firstElementChild, lastElementChild.',
      'Move sideways with nextElementSibling and previousElementSibling.'
    ],
    explanation:
      'Once you hold a reference to one element, you can navigate to related elements without querying the entire document again. Upward traversal uses parentElement and closest(selector); downward uses children / firstElementChild / lastElementChild; sideways uses previousElementSibling and nextElementSibling.',
    definitions: [
      { term: 'closest(selector)', definition: 'Walks upward from the element through ancestors and returns the first matching element (or null).' }
    ],
    syntax: `el.parentElement
el.closest(".card")
el.children / el.firstElementChild / el.lastElementChild
el.previousElementSibling / el.nextElementSibling`,
    codeExample: `const ul = document.createElement("ul");
ul.innerHTML = "<li class='a'>One</li><li class='b'>Two</li><li class='c'>Three</li>";

const second = ul.children[1];
console.log("Parent:", second.parentElement.tagName);
console.log("Previous:", second.previousElementSibling.textContent);
console.log("Next:", second.nextElementSibling.textContent);
console.log("Closest ul:", second.closest("ul").tagName);`,
    codeExplanation: [
      'ul.children[1] picks the middle <li> ("Two").',
      'parentElement moves up to <ul>.',
      'previousElementSibling and nextElementSibling move left/right to "One" and "Three".'
    ],
    expectedOutput: `Parent: UL
Previous: One
Next: Three
Closest ul: UL`,
    realWorldExample:
      'When a Delete button inside a table row is clicked, event.target.closest("tr") locates that exact row to remove.',
    commonMistakes: [
      'Using nextSibling instead of nextElementSibling and accidentally getting a newline #text node.'
    ],
    examQuestions: [
      {
        question: 'How does closest() differ from parentElement?',
        answer: 'parentElement only moves up one level to the immediate parent. closest(selector) checks the element itself and walks up all ancestors until it finds the first match.'
      }
    ],
    quickRevision: [
      'Up: parentElement, closest(selector).',
      'Down: children, firstElementChild, lastElementChild.',
      'Sideways: previousElementSibling, nextElementSibling.'
    ],
    practiceQuiz: [
      {
        question: 'Which method finds the nearest ancestor element matching a CSS selector?',
        options: ['findParent()', 'closest()', 'queryParent()', 'parentNode()'],
        correctIndex: 1,
        explanation: 'closest(selector) searches upward through the element and its ancestors for the first match.'
      }
    ]
  },
  {
    id: 'm3-creating-elements',
    moduleId: 'mod-3',
    order: 12,
    title: 'Creating DOM Elements',
    summary: 'Constructing detached HTML elements in memory with document.createElement().',
    estimatedMinutes: 7,
    objectives: [
      'Create new elements with document.createElement().',
      'Configure text, classes, and attributes before inserting into the page.'
    ],
    explanation:
      'document.createElement(tagName) builds a brand-new element in memory. It is initially detached (invisible on the page) until you insert it into the live DOM tree. Configuring text, classes, and attributes BEFORE inserting avoids extra browser repaints.',
    definitions: [
      { term: 'Detached Element', definition: 'A DOM node created in JavaScript memory that has not yet been attached to the document tree.' }
    ],
    syntax: `const card = document.createElement("div");
card.className = "card";
card.textContent = "New Card";`,
    codeExample: `const badge = document.createElement("span");
badge.classList.add("topic-tag");
badge.textContent = "CSC-352";
badge.setAttribute("title", "Course Code");

console.log("Tag:", badge.tagName);
console.log("HTML:", badge.outerHTML);
console.log("Connected to page?", badge.isConnected);`,
    codeExplanation: [
      'Creates a <span> element in memory.',
      'Sets class, text, and title attribute cleanly.',
      'badge.isConnected is false until inserted into the document.'
    ],
    expectedOutput: `Tag: SPAN
HTML: <span class="topic-tag" title="Course Code">CSC-352</span>
Connected to page? false`,
    realWorldExample:
      'Building dynamic todo items, chat message bubbles, or table rows from server data.',
    commonMistakes: [
      'Creating an element and forgetting to append it to a parent container — nothing appears on screen!'
    ],
    examQuestions: [
      {
        question: 'Why should you prefer createElement() + textContent over string concatenation with innerHTML?',
        answer: 'createElement() + textContent prevents XSS injection, keeps existing sibling event listeners intact, and avoids reparsing the parent’s entire HTML.'
      }
    ],
    quickRevision: [
      'document.createElement("tag") creates a detached element.',
      'Configure attributes/text BEFORE appending for performance.',
      'Use DocumentFragment when creating many elements at once.'
    ],
    interactiveWidget: 'dom-link',
    practiceQuiz: [
      {
        question: 'Right after const p = document.createElement("p"); is p visible on the page?',
        options: ['Yes, at the end of body', 'No, it must be inserted into the DOM first', 'Yes, at the top', 'Only inside a form'],
        correctIndex: 1,
        explanation: 'Newly created elements stay detached in memory until added with append(), appendChild(), prepend(), etc.'
      }
    ]
  },
  {
    id: 'm3-adding-elements',
    moduleId: 'mod-3',
    order: 13,
    title: 'Adding DOM Elements',
    summary: 'Inserting nodes into the page with append(), prepend(), appendChild(), before(), and after().',
    estimatedMinutes: 7,
    objectives: [
      'Insert elements at the start, end, or adjacent to existing elements.',
      'Differentiate append() from appendChild().'
    ],
    explanation:
      'Once created, insert elements into the live DOM using modern insertion methods:\n• parent.append(nodeOrText...): Adds one or more nodes or strings at the END.\n• parent.prepend(nodeOrText...): Adds at the START.\n• parent.appendChild(node): Older method accepting ONLY a single Node.\n• target.before(el) / target.after(el): Inserts as a sibling before or after target.',
    definitions: [
      { term: 'append() vs appendChild()', definition: 'append() accepts multiple nodes and strings and returns undefined; appendChild() accepts only one Node and returns that node.' }
    ],
    syntax: `list.append(item1, item2);
list.prepend(firstItem);
target.after(note);`,
    codeExample: `const list = document.createElement("ul");
const a = document.createElement("li"); a.textContent = "Second";
const b = document.createElement("li"); b.textContent = "First";
const c = document.createElement("li"); c.textContent = "Third";

list.appendChild(a);
list.prepend(b);
a.after(c);

console.log("Final order:", [...list.children].map(li => li.textContent));`,
    codeExplanation: [
      'appendChild puts "Second" inside <ul>.',
      'prepend places "First" before "Second".',
      'a.after(c) inserts "Third" right after "Second".'
    ],
    expectedOutput: `Final order: [ 'First', 'Second', 'Third' ]`,
    realWorldExample:
      'Prepending the newest notification at the top of a feed or appending a new chat message at the bottom.',
    commonMistakes: [
      'Passing plain text to appendChild("Hi") — throws a TypeError! Use append("Hi") or createTextNode("Hi").'
    ],
    examQuestions: [
      {
        question: 'What happens if you append an element that is already inside the DOM to a different parent?',
        answer: 'It MOVES from its original parent to the new parent (no duplicate copy is created unless you call cloneNode(true)).'
      }
    ],
    quickRevision: [
      'append/prepend accept multiple nodes or strings.',
      'appendChild accepts strictly ONE Node.',
      'Appending an existing element MOVES it rather than cloning it.'
    ],
    interactiveWidget: 'dom-link',
    practiceQuiz: [
      {
        question: 'Which method inserts a new element as the FIRST child of a parent?',
        options: ['append()', 'prepend()', 'insertLast()', 'pushChild()'],
        correctIndex: 1,
        explanation: 'prepend() inserts nodes/text before the parent’s first child.'
      }
    ]
  },
  {
    id: 'm3-removing-elements',
    moduleId: 'mod-3',
    order: 14,
    title: 'Removing DOM Elements',
    summary: 'Removing elements cleanly using remove(), removeChild(), and clearing containers.',
    estimatedMinutes: 6,
    objectives: [
      'Remove a node directly using element.remove().',
      'Use legacy parent.removeChild(child) when needed.'
    ],
    explanation:
      'Modern JavaScript makes deleting an element simple: call element.remove(). Historically, you had to call parent.removeChild(child) from its parent element. To clear all children inside a container quickly, set container.replaceChildren() or container.innerHTML = "".',
    definitions: [
      { term: 'replaceChildren()', definition: 'Modern method that replaces all children of an element; calling it with no arguments empties the container.' }
    ],
    syntax: `item.remove();
parent.removeChild(item);
container.replaceChildren(); // clear all`,
    codeExample: `const list = document.createElement("ul");
list.innerHTML = "<li>HTML</li><li>CSS</li><li>JS</li>";

// Remove the middle item
list.children[1].remove();
console.log("Remaining:", [...list.children].map(el => el.textContent));

// Clear everything
list.replaceChildren();
console.log("After clear:", list.children.length);`,
    codeExplanation: [
      'list.children[1].remove() deletes "CSS" directly.',
      'list.replaceChildren() empties all remaining children safely.'
    ],
    expectedOutput: `Remaining: [ 'HTML', 'JS' ]
After clear: 0`,
    realWorldExample:
      'Deleting a todo item when clicking its remove button, or clearing search results before rendering fresh items.',
    commonMistakes: [
      'Calling remove() on null (e.g., if querySelector didn’t find the element) — use optional chaining: el?.remove().'
    ],
    examQuestions: [
      {
        question: 'Compare element.remove() and parent.removeChild(element).',
        answer: 'element.remove() deletes the element directly with no parent reference needed. parent.removeChild(element) requires the parent and returns the removed node.'
      }
    ],
    quickRevision: [
      'el?.remove() safely deletes an element.',
      'container.replaceChildren() empties all children cleanly.',
      'Legacy alternative: parent.removeChild(child).'
    ],
    interactiveWidget: 'dom-link',
    practiceQuiz: [
      {
        question: 'Which modern method removes an element directly without referencing its parent?',
        options: ['el.delete()', 'el.remove()', 'el.destroy()', 'el.drop()'],
        correctIndex: 1,
        explanation: 'Element.prototype.remove() detaches the element directly from the DOM.'
      }
    ]
  },
  {
    id: 'm3-changing-multiple',
    moduleId: 'mod-3',
    order: 15,
    title: 'Changing Multiple Elements',
    summary: 'Updating styles, text, and classes across collections of elements in one pass.',
    estimatedMinutes: 7,
    objectives: [
      'Iterate over querySelectorAll() results with forEach() to apply batch updates.',
      'Avoid applying single-element properties directly to a NodeList.'
    ],
    explanation:
      'Because querySelectorAll() returns a collection (NodeList), you cannot set items.style.color directly on the list itself. Instead, iterate over every element in the list (using forEach() or for...of) and apply the change to each element individually.',
    definitions: [
      { term: 'Batch DOM Update', definition: 'Looping across a matched collection to update classes, styles, attributes, or content consistently.' }
    ],
    syntax: `document.querySelectorAll(".item").forEach((el, index) => {
  el.textContent = "Item " + (index + 1);
  el.classList.add("updated");
});`,
    codeExample: `const container = document.createElement("div");
container.innerHTML = "<p class='note'>A</p><p class='note'>B</p><p class='note'>C</p>";

const notes = container.querySelectorAll(".note");
notes.forEach((el, i) => {
  el.textContent = "Updated #" + (i + 1);
  el.classList.add("highlighted");
});

console.log([...notes].map(n => n.textContent + " [" + n.className + "]"));`,
    codeExplanation: [
      'querySelectorAll(".note") gathers all 3 paragraphs.',
      'forEach updates both textContent and classList on each individual element.'
    ],
    expectedOutput: `[ 'Updated #1 [note highlighted]', 'Updated #2 [note highlighted]', 'Updated #3 [note highlighted]' ]`,
    realWorldExample:
      'Highlighting all search-matching table rows, resetting all validation errors before re-validating a form, or disabling every button during checkout.',
    commonMistakes: [
      'Writing document.querySelectorAll("p").style.color = "blue" — throws TypeError because a NodeList has no .style property!'
    ],
    examQuestions: [
      {
        question: 'Why does document.querySelectorAll("p").style.color = "red" fail?',
        answer: 'querySelectorAll() returns a NodeList collection, not a single Element. You must loop over each element (e.g., with .forEach()) to access .style.'
      }
    ],
    quickRevision: [
      'Never access .style or .textContent directly on a NodeList.',
      'Loop with .forEach() or for...of to modify each element.'
    ],
    interactiveWidget: 'dom-link',
    practiceQuiz: [
      {
        question: 'How do you correctly change the text color of all .box elements?',
        options: [
          'document.querySelectorAll(".box").style.color = "blue"',
          'document.querySelector(".box").style.color = "blue"',
          'document.querySelectorAll(".box").forEach(el => el.style.color = "blue")',
          'document.getElementsByClassName("box").color = "blue"'
        ],
        correctIndex: 2,
        explanation: 'You must iterate over the NodeList and update each individual element’s style property.'
      }
    ]
  }
];
