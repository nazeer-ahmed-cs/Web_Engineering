import { Topic } from '../types/course';

export const module4Topics: Topic[] = [
  {
    id: 'm4-browser-events',
    moduleId: 'mod-4',
    order: 1,
    title: 'Browser Events',
    summary: 'Understanding mouse, keyboard, form, focus, window, and document events.',
    estimatedMinutes: 8,
    objectives: [
      'Categorize common browser events (mouse, keyboard, form, window).',
      'Understand the event-driven programming model.'
    ],
    explanation:
      'Browser events are signals emitted by the browser whenever something noteworthy happens — a user clicks a button, moves the mouse, presses a key, submits a form, resizes the window, or finishes loading the page. JavaScript reacts to these signals using event handlers.',
    definitions: [
      { term: 'Event-Driven Programming', definition: 'A paradigm where program flow is driven by user actions, messages, and browser lifecycle signals.' },
      { term: 'Event Categories', definition: 'Mouse (click, mouseenter, mousemove), Keyboard (keydown, keyup), Form (submit, input, change), Focus (focus, blur), Window (resize, scroll, load).' }
    ],
    syntax: `// Event name examples
"click", "dblclick", "mouseenter", "mouseleave"
"keydown", "keyup"
"input", "change", "submit"`,
    codeExample: `const eventCategories = {
  mouse: ["click", "dblclick", "mouseenter", "mouseleave", "mousemove"],
  keyboard: ["keydown", "keyup"],
  form: ["submit", "input", "change", "focus", "blur"],
  document: ["DOMContentLoaded", "load", "resize", "scroll"]
};

for (const [group, names] of Object.entries(eventCategories)) {
  console.log(group.toUpperCase() + ":", names.join(", "));
}`,
    codeExplanation: [
      'Groups the most frequently tested browser event names by category.',
      'input fires on every keystroke; change fires when focus leaves after a change.'
    ],
    expectedOutput: `MOUSE: click, dblclick, mouseenter, mouseleave, mousemove
KEYBOARD: keydown, keyup
FORM: submit, input, change, focus, blur
DOCUMENT: DOMContentLoaded, load, resize, scroll`,
    realWorldExample:
      'Live search uses input events, keyboard shortcuts use keydown, and checkout forms listen for submit.',
    commonMistakes: [
      'Using deprecated keypress instead of modern keydown.',
      'Confusing input (fires immediately on every change) with change (fires on blur or select change).'
    ],
    examQuestions: [
      {
        question: 'Differentiate between the input and change events on a text field.',
        answer: 'input fires synchronously on every single character edit. change fires only after the user modifies the value AND moves focus away (or presses Enter).'
      }
    ],
    quickRevision: [
      'JS is event-driven.',
      'input = live typing; change = committed value.',
      'Use keydown instead of deprecated keypress.'
    ],
    interactiveWidget: 'events-link',
    practiceQuiz: [
      {
        question: 'Which event fires on every single keystroke inside a text <input>?',
        options: ['change', 'submit', 'input', 'blur'],
        correctIndex: 2,
        explanation: 'The input event triggers immediately every time the value changes.'
      }
    ]
  },
  {
    id: 'm4-add-event-listener',
    moduleId: 'mod-4',
    order: 2,
    title: 'Adding Event Listeners',
    summary: 'Registering multiple handlers cleanly using element.addEventListener().',
    estimatedMinutes: 8,
    objectives: [
      'Attach event listeners with addEventListener(type, handler, options).',
      'Explain why addEventListener() is superior to inline HTML onclick or element.onclick.'
    ],
    explanation:
      'addEventListener() attaches a callback function to run whenever a specified event fires on an element. Unlike inline HTML handlers or element.onclick (which allows only ONE handler and overwrites previous ones), addEventListener() lets you register multiple handlers, keep JS separated from HTML, and configure options like { once: true } or { capture: true }.',
    definitions: [
      { term: 'Event Listener', definition: 'A callback function registered to execute when a specific event occurs on a target.' },
      { term: 'Options Object', definition: 'Third parameter allowing { once: true }, { capture: true }, or { passive: true }.' }
    ],
    syntax: `element.addEventListener("click", handleClick, { once: false });`,
    codeExample: `const btn = document.createElement("button");

function firstHandler() {
  console.log("Handler 1 ran");
}
function secondHandler() {
  console.log("Handler 2 ran");
}

btn.addEventListener("click", firstHandler);
btn.addEventListener("click", secondHandler);
btn.click(); // Simulate click`,
    codeExplanation: [
      'Both firstHandler and secondHandler are attached to the exact same "click" event.',
      'When btn.click() triggers, BOTH run in the order they were attached.'
    ],
    expectedOutput: `Handler 1 ran
Handler 2 ran`,
    realWorldExample:
      'Attaching analytics logging AND UI toggle logic independently to the same button.',
    commonMistakes: [
      'Including "on" prefix (`addEventListener("onclick", ...)` instead of `"click"`).',
      'Passing `handleClick()` with parentheses, which executes it immediately instead of on click.'
    ],
    examQuestions: [
      {
        question: 'Give three advantages of addEventListener() over element.onclick.',
        answer: '1) Supports multiple listeners for the same event without overwriting. 2) Allows capture/once/passive options. 3) Supports clean removal via removeEventListener().'
      }
    ],
    quickRevision: [
      'Event names have NO "on" prefix ("click", not "onclick").',
      'Pass the function reference without ().',
      'Multiple listeners can coexist on the same element.'
    ],
    interactiveWidget: 'events-link',
    practiceQuiz: [
      {
        question: 'Which option makes an event listener automatically run only once and then detach?',
        options: ['{ single: true }', '{ once: true }', '{ limit: 1 }', '{ autoRemove: true }'],
        correctIndex: 1,
        explanation: 'Passing { once: true } automatically removes the listener after its first invocation.'
      }
    ]
  },
  {
    id: 'm4-remove-event-listener',
    moduleId: 'mod-4',
    order: 3,
    title: 'Removing Event Listeners',
    summary: 'Cleaning up listeners with removeEventListener() to prevent memory leaks and duplicate calls.',
    estimatedMinutes: 7,
    objectives: [
      'Remove a registered event listener using the exact same function reference.',
      'Explain why anonymous functions cannot be removed.'
    ],
    explanation:
      'element.removeEventListener(type, listener, options) detaches a previously added listener. Critically, you MUST pass the exact same function reference (named function or variable), exact event type, and matching capture flag that were used when adding it.',
    definitions: [
      { term: 'Memory Leak', definition: 'Unwanted memory retention caused by forgotten event listeners referencing detached DOM elements.' }
    ],
    syntax: `function onClick() { console.log("Hi"); }
btn.addEventListener("click", onClick);
btn.removeEventListener("click", onClick);`,
    codeExample: `const btn = document.createElement("button");
let count = 0;

function onClick() {
  count++;
  console.log("Clicked count:", count);
  if (count === 2) {
    btn.removeEventListener("click", onClick);
    console.log("Listener removed!");
  }
}

btn.addEventListener("click", onClick);
btn.click();
btn.click();
btn.click(); // Ignored!`,
    codeExplanation: [
      'Named function onClick is saved as a single stable reference.',
      'On the 2nd click, removeEventListener detaches onClick.',
      'The 3rd simulated click produces no output.'
    ],
    expectedOutput: `Clicked count: 1
Clicked count: 2
Listener removed!`,
    realWorldExample:
      'Removing window resize/scroll listeners when closing a modal or unmounting a component.',
    commonMistakes: [
      'Writing btn.removeEventListener("click", () => {}) — that creates a brand-new function reference and fails silently!'
    ],
    examQuestions: [
      {
        question: 'Why does removeEventListener("click", () => doWork()) fail to remove a listener added with addEventListener("click", () => doWork())?',
        answer: 'Two separate arrow function literals occupy different memory references, so removeEventListener cannot match them.'
      }
    ],
    quickRevision: [
      'Must match: exact event type, exact function reference, exact capture option.',
      'Anonymous inline functions cannot be removed.'
    ],
    interactiveWidget: 'events-link',
    practiceQuiz: [
      {
        question: 'What is required for removeEventListener() to succeed?',
        options: ['The element ID', 'The exact same function reference passed to addEventListener', 'Returning false', 'Calling stopPropagation()'],
        correctIndex: 1,
        explanation: 'JavaScript matches listeners by identity (reference equality) plus event type and capture flag.'
      }
    ]
  },
  {
    id: 'm4-dom-content-loaded',
    moduleId: 'mod-4',
    order: 4,
    title: 'DOMContentLoaded Event',
    summary: 'Running initialization scripts right after HTML parsing completes — before images finish loading.',
    estimatedMinutes: 7,
    objectives: [
      'Use document.addEventListener("DOMContentLoaded", ...).',
      'Compare DOMContentLoaded with the window load event.'
    ],
    explanation:
      'DOMContentLoaded fires on document as soon as the initial HTML document has been completely parsed and the DOM tree is ready — WITHOUT waiting for large images, stylesheets, or iframes to finish downloading. The window load event fires later, only after every single external resource finishes loading.',
    definitions: [
      { term: 'DOMContentLoaded', definition: 'Fires on document when HTML parsing finishes and DOM nodes are safe to query.' },
      { term: 'load Event', definition: 'Fires on window after HTML, CSS, images, and subframes have all fully loaded.' }
    ],
    syntax: `document.addEventListener("DOMContentLoaded", () => {
  // Safe to query DOM elements here
});`,
    codeExample: `console.log("1. Script parsed");

document.addEventListener("DOMContentLoaded", () => {
  console.log("2. DOM ready — safe to select elements");
});

window.addEventListener("load", () => {
  console.log("3. Full page + images + CSS loaded");
});`,
    codeExplanation: [
      'DOMContentLoaded always fires before window.load.',
      'Modern scripts loaded with <script defer> execute right before DOMContentLoaded.'
    ],
    expectedOutput: `1. Script parsed
2. DOM ready — safe to select elements
3. Full page + images + CSS loaded`,
    realWorldExample:
      'Initializing navigation menus, search bars, and event listeners immediately without making users wait for hero banners to download.',
    commonMistakes: [
      'Attaching DOMContentLoaded to window when you mean document (standard best practice is document.addEventListener).'
    ],
    examQuestions: [
      {
        question: 'Which fires first: DOMContentLoaded or window load? Why?',
        answer: 'DOMContentLoaded fires first because it triggers as soon as the HTML is parsed into the DOM tree. window load waits for images, CSS, and all subresources to finish downloading.'
      }
    ],
    quickRevision: [
      'DOMContentLoaded = HTML parsed & DOM ready (faster).',
      'load = ALL assets including images ready (later).'
    ],
    practiceQuiz: [
      {
        question: 'Which event fires immediately after HTML parsing finishes without waiting for images?',
        options: ['load', 'DOMContentLoaded', 'resize', 'readyState'],
        correctIndex: 1,
        explanation: 'DOMContentLoaded fires as soon as the DOM tree is built, before images/stylesheets finish.'
      }
    ]
  },
  {
    id: 'm4-event-object',
    moduleId: 'mod-4',
    order: 5,
    title: 'Event Object',
    summary: 'Inspecting the automatic Event object passed into every listener callback.',
    estimatedMinutes: 7,
    objectives: [
      'Receive the event object parameter (e / event) in handlers.',
      'Inspect event metadata such as type, timestamp, and coordinates.'
    ],
    explanation:
      'Whenever an event fires, the browser automatically creates an Event object packed with details about what just happened (which key was pressed, where the mouse clicked, which element triggered it) and passes it as the first argument to your listener function.',
    definitions: [
      { term: 'Event Object (e)', definition: 'An instance of Event (or subclasses like MouseEvent, KeyboardEvent) describing the triggered event.' }
    ],
    syntax: `element.addEventListener("click", (event) => {
  console.log(event.type, event.clientX, event.clientY);
});`,
    codeExample: `const btn = document.createElement("button");
btn.textContent = "Inspect Event";

btn.addEventListener("click", (e) => {
  console.log("Event type:", e.type);
  console.log("Bubbles:", e.bubbles);
  console.log("Cancelable:", e.cancelable);
  console.log("Timestamp:", Math.round(e.timeStamp));
});

btn.click();`,
    codeExplanation: [
      'The browser passes the MouseEvent/PointerEvent object as e.',
      'e.type identifies the event name ("click"), e.bubbles shows whether it bubbles up the DOM.'
    ],
    expectedOutput: `Event type: click
Bubbles: true
Cancelable: true
Timestamp: 12`,
    realWorldExample:
      'Detecting Ctrl+S / Escape shortcuts with e.key and e.ctrlKey, or positioning a context menu at (e.clientX, e.clientY).',
    commonMistakes: [
      'Relying on deprecated global window.event instead of declaring the (event) parameter.'
    ],
    examQuestions: [
      {
        question: 'How does an event listener receive the Event object?',
        answer: 'The browser automatically passes it as the first argument to the registered callback function.'
      }
    ],
    quickRevision: [
      'Always name the parameter e or event explicitly.',
      'Subclasses include MouseEvent, KeyboardEvent, SubmitEvent.'
    ],
    interactiveWidget: 'events-link',
    practiceQuiz: [
      {
        question: 'How is the Event object made available inside an addEventListener callback?',
        options: ['Via document.lastEvent', 'Automatically as the first parameter', 'By calling new Event()', 'Via return value'],
        correctIndex: 1,
        explanation: 'The browser passes the event object automatically as the first argument to the handler.'
      }
    ]
  },
  {
    id: 'm4-event-properties',
    moduleId: 'mod-4',
    order: 6,
    title: 'Properties and Methods of Event Object',
    summary: 'Key properties (type, key, code, clientX/Y, target, currentTarget) and methods.',
    estimatedMinutes: 8,
    objectives: [
      'Use essential properties for mouse, keyboard, and general events.',
      'Know the three core Event methods: preventDefault(), stopPropagation(), stopImmediatePropagation().'
    ],
    explanation:
      'Key Event Properties:\n• type: Event name ("click", "keydown").\n• target: Element where the event originated.\n• currentTarget: Element whose listener is currently running.\n• key / code: Keyboard character vs physical key.\n• clientX / clientY: Cursor position relative to viewport.\n• shiftKey / ctrlKey / altKey: Modifier key booleans.\n\nKey Event Methods:\n• preventDefault(): Cancels default browser action.\n• stopPropagation(): Stops bubbling/capturing further.\n• stopImmediatePropagation(): Stops other listeners on the same element too.',
    definitions: [
      { term: 'target vs currentTarget', definition: 'target is the clicked child; currentTarget is the element to which the listener is attached.' },
      { term: 'key vs code', definition: 'e.key gives the logical character ("a"/"A"); e.code gives the physical key ("KeyA").' }
    ],
    syntax: `e.type; e.target; e.currentTarget;
e.key; e.clientX; e.clientY;
e.preventDefault();
e.stopPropagation();`,
    codeExample: `const parent = document.createElement("div");
const child = document.createElement("button");
child.textContent = "Child Button";
parent.appendChild(child);

parent.addEventListener("click", (e) => {
  console.log("target:", e.target.tagName);
  console.log("currentTarget:", e.currentTarget.tagName);
  console.log("Same element?", e.target === e.currentTarget);
});

child.click();`,
    codeExplanation: [
      'The click originates on <button> (target).',
      'It bubbles up to <div> where the listener lives (currentTarget).',
      'Because they differ, e.target === e.currentTarget is false.'
    ],
    expectedOutput: `target: BUTTON
currentTarget: DIV
Same element? false`,
    realWorldExample:
      'Keyboard shortcuts checking if (e.key === "Escape") to close modals, or e.ctrlKey && e.key === "k" to open search.',
    commonMistakes: [
      'Mixing up e.target and e.currentTarget during event delegation.'
    ],
    examQuestions: [
      {
        question: 'Explain the difference between e.target and e.currentTarget.',
        answer: 'e.target is the deepest element that actually triggered the event. e.currentTarget is the element on which the currently executing event listener is attached.'
      }
    ],
    quickRevision: [
      'target = origin; currentTarget = listener owner.',
      'key = character; code = physical key.',
      'Methods: preventDefault(), stopPropagation(), stopImmediatePropagation().'
    ],
    interactiveWidget: 'events-link',
    practiceQuiz: [
      {
        question: 'Which property ALWAYS refers to the element that has the event listener attached?',
        options: ['event.target', 'event.currentTarget', 'event.srcElement', 'event.origin'],
        correctIndex: 1,
        explanation: 'currentTarget always points to the element handling the event.'
      }
    ]
  },
  {
    id: 'm4-event-target',
    moduleId: 'mod-4',
    order: 7,
    title: 'Event Target Property',
    summary: 'Powering event delegation cleanly using event.target and closest().',
    estimatedMinutes: 8,
    objectives: [
      'Identify which child element was clicked inside a shared parent listener.',
      'Implement event delegation using event.target.closest().'
    ],
    explanation:
      'The event.target property lets a single parent listener manage hundreds of child elements — a pattern called Event Delegation. Even newly added child elements automatically work without attaching new listeners to each one!',
    definitions: [
      { term: 'Event Delegation', definition: 'Attaching one listener on a common ancestor and inspecting event.target to handle events from dynamic child elements.' }
    ],
    syntax: `list.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-action]");
  if (!btn) return;
  console.log(btn.dataset.action);
});`,
    codeExample: `const list = document.createElement("ul");
list.innerHTML = '<li><button data-id="1">Item 1</button></li><li><button data-id="2">Item 2</button></li>';

// Single listener handles ALL buttons (even future ones!)
list.addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;
  console.log("Clicked item id:", btn.dataset.id);
});

list.querySelector('[data-id="2"]').click();`,
    codeExplanation: [
      'One listener sits on <ul> instead of attaching separate listeners per button.',
      'e.target.closest("button") handles clicks even if a button contains nested icons or spans.'
    ],
    expectedOutput: `Clicked item id: 2`,
    realWorldExample:
      'Dynamic todo lists, data tables with Edit/Delete rows, and large interactive grids.',
    commonMistakes: [
      'Checking e.target.tagName === "BUTTON" directly — fails if a user clicks an icon <span> inside the button! Always use closest("button").'
    ],
    examQuestions: [
      {
        question: 'What are two major benefits of event delegation?',
        answer: '1) Lower memory usage (one listener instead of hundreds). 2) Automatically works for dynamically added child elements without re-binding listeners.'
      }
    ],
    quickRevision: [
      'Event delegation relies on event bubbling + e.target.',
      'Use e.target.closest(selector) to handle nested icons safely.'
    ],
    interactiveWidget: 'events-link',
    practiceQuiz: [
      {
        question: 'Which DOM mechanism makes Event Delegation possible?',
        options: ['Event capturing only', 'Event bubbling', 'Cookies', 'LocalStorage'],
        correctIndex: 1,
        explanation: 'Events bubble up from the clicked child to the ancestor holding the single delegated listener.'
      }
    ]
  },
  {
    id: 'm4-localstorage',
    moduleId: 'mod-4',
    order: 8,
    title: 'LocalStorage',
    summary: 'Persisting client-side key-value data across browser refreshes with JSON serialization.',
    estimatedMinutes: 8,
    objectives: [
      'Use setItem(), getItem(), removeItem(), and clear().',
      'Serialize objects/arrays using JSON.stringify() and JSON.parse().'
    ],
    explanation:
      'localStorage is a browser Web Storage API that saves key-value pairs persistently with no expiration date — data survives page refreshes and browser restarts. Both keys and values are stored strictly as STRINGS (~5 MB capacity per origin). To store objects or arrays, convert them with JSON.stringify() and restore them with JSON.parse().',
    definitions: [
      { term: 'Origin-Scoped', definition: 'localStorage data is isolated per protocol + domain + port.' },
      { term: 'Serialization', definition: 'Converting JS objects into JSON strings so localStorage can store them.' }
    ],
    syntax: `localStorage.setItem("theme", "dark");
const theme = localStorage.getItem("theme");
localStorage.removeItem("theme");
localStorage.clear();`,
    codeExample: `const progress = { completed: 12, theme: "dark" };

// Save object as JSON string
localStorage.setItem("csc352_demo", JSON.stringify(progress));

// Read and parse back to JS object
const raw = localStorage.getItem("csc352_demo");
const loaded = JSON.parse(raw);

console.log("Raw string:", raw);
console.log("Parsed object:", loaded.completed, loaded.theme);

// Clean up demo key
localStorage.removeItem("csc352_demo");`,
    codeExplanation: [
      'JSON.stringify converts the object into a string before setItem.',
      'getItem returns the string (or null if missing).',
      'JSON.parse restores the real JavaScript object.'
    ],
    expectedOutput: `Raw string: {"completed":12,"theme":"dark"}
Parsed object: 12 dark`,
    realWorldExample:
      'This very platform saves your completed topics, quiz scores, mock exam history, flashcards, and theme inside localStorage!',
    commonMistakes: [
      'Passing an object straight to setItem without JSON.stringify — it stores "[object Object]"!',
      'Storing sensitive passwords or private tokens in localStorage (readable by any JS script on the page).'
    ],
    examQuestions: [
      {
        question: 'Compare localStorage, sessionStorage, and cookies.',
        answer: 'localStorage (~5MB) persists until cleared and is never sent to the server. sessionStorage (~5MB) clears when the tab closes. Cookies (~4KB) support expiration dates, HTTP-only flags, and are automatically sent with every HTTP request to the matching server.'
      }
    ],
    quickRevision: [
      'Strings only — wrap objects with JSON.stringify / JSON.parse.',
      'Capacity ~5 MB; persists across restarts.',
      'Methods: setItem, getItem, removeItem, clear.'
    ],
    practiceQuiz: [
      {
        question: 'What happens if you call localStorage.setItem("user", { name: "Ali" }) without JSON.stringify()?',
        options: ['Saves properly', 'Saves "[object Object]"', 'Throws SyntaxError', 'Saves null'],
        correctIndex: 1,
        explanation: 'localStorage coerces non-string values with String(), turning plain objects into "[object Object]".'
      }
    ]
  },
  {
    id: 'm4-cookies',
    moduleId: 'mod-4',
    order: 9,
    title: 'Cookies',
    summary: 'Small browser-stored key-value records sent automatically with HTTP requests.',
    estimatedMinutes: 8,
    objectives: [
      'Read and write cookies via document.cookie.',
      'Understand key cookie attributes: expires/max-age, path, SameSite, Secure, HttpOnly.'
    ],
    explanation:
      'Cookies are small text entries (~4 KB max per cookie) stored by the browser and automatically attached to HTTP requests sent to the server. They are primarily used for authentication sessions, user preferences, and CSRF protection. Server-set HttpOnly cookies cannot be read by JavaScript, protecting session tokens against XSS.',
    definitions: [
      { term: 'HttpOnly', definition: 'Cookie attribute preventing client-side JavaScript from reading the cookie via document.cookie.' },
      { term: 'SameSite', definition: 'Controls whether cookies are sent on cross-site requests (mitigates CSRF attacks).' },
      { term: 'Secure', definition: 'Ensures the cookie is only transmitted over HTTPS connections.' }
    ],
    syntax: `// Set cookie (name=value; attributes)
document.cookie = "course=CSC352; max-age=3600; path=/; SameSite=Lax";

// Delete cookie by setting past expiry / max-age=0
document.cookie = "course=; max-age=0; path=/";`,
    codeExample: `// Safe cookie formatting helper
function formatCookie(name, value, maxAgeSeconds = 3600) {
  return encodeURIComponent(name) + "=" + encodeURIComponent(value)
    + "; max-age=" + maxAgeSeconds
    + "; path=/; SameSite=Lax";
}

console.log(formatCookie("theme", "navy dark", 86400));
console.log("Delete:", formatCookie("theme", "", 0));`,
    codeExplanation: [
      'encodeURIComponent safely encodes spaces or special characters.',
      'max-age defines lifetime in seconds; setting max-age=0 expires and deletes the cookie.'
    ],
    expectedOutput: `theme=navy%20dark; max-age=86400; path=/; SameSite=Lax
Delete: theme=; max-age=0; path=/; SameSite=Lax`,
    realWorldExample:
      'Server-side login sessions use HttpOnly + Secure + SameSite cookies so browsers authenticate API requests automatically without exposing tokens to JS.',
    commonMistakes: [
      'Thinking document.cookie = "a=1" wipes existing cookies — it actually appends/updates only the named cookie!',
      'Using cookies to store large JSON blobs (limit is ~4 KB and they add overhead to every HTTP request).'
    ],
    examQuestions: [
      {
        question: 'Why are HttpOnly cookies preferred over localStorage for storing session tokens?',
        answer: 'HttpOnly cookies cannot be read by JavaScript, reducing exposure if an XSS attack occurs, and they are sent automatically with server requests.'
      }
    ],
    quickRevision: [
      'Max size ~4 KB; sent with HTTP requests.',
      'Set max-age=0 to delete a cookie.',
      'Security flags: HttpOnly, Secure, SameSite.'
    ],
    practiceQuiz: [
      {
        question: 'Which attribute prevents JavaScript from reading a cookie via document.cookie?',
        options: ['Private', 'Secure', 'HttpOnly', 'NoScript'],
        correctIndex: 2,
        explanation: 'HttpOnly blocks client-side JS access while still allowing the browser to send the cookie on HTTP requests.'
      }
    ]
  },
  {
    id: 'm4-prevent-default',
    moduleId: 'mod-4',
    order: 10,
    title: 'preventDefault()',
    summary: 'Canceling built-in browser actions like form page reloads and anchor navigation.',
    estimatedMinutes: 7,
    objectives: [
      'Stop default form submission reloads using e.preventDefault().',
      'Distinguish preventDefault() from stopPropagation().'
    ],
    explanation:
      'Many HTML elements come with default browser behaviors: clicking an <a> link navigates away, submitting a <form> reloads the page, right-clicking opens a context menu. Calling event.preventDefault() cancels that built-in browser action so your JavaScript can handle it smoothly instead.',
    definitions: [
      { term: 'Default Action', definition: 'Built-in browser behavior triggered by an event (navigation, form submit reload, checkbox toggle).' }
    ],
    syntax: `form.addEventListener("submit", (event) => {
  event.preventDefault();
  // Validate and submit with fetch()
});`,
    codeExample: `const form = document.createElement("form");
form.addEventListener("submit", (e) => {
  e.preventDefault(); // Prevent page reload!
  console.log("defaultPrevented:", e.defaultPrevented);
  console.log("Form handled via JavaScript without reloading.");
});

// Dispatch a cancelable submit event
const submitEvent = new Event("submit", { cancelable: true, bubbles: true });
form.dispatchEvent(submitEvent);`,
    codeExplanation: [
      'e.preventDefault() cancels the native reload and sets e.defaultPrevented to true.',
      'Notice the event STILL bubbles unless stopPropagation() is also called.'
    ],
    expectedOutput: `defaultPrevented: true
Form handled via JavaScript without reloading.`,
    realWorldExample:
      'Single-page applications intercept form submissions with preventDefault() to validate inputs and submit data asynchronously via fetch().',
    commonMistakes: [
      'Assuming preventDefault() stops event bubbling — it does NOT! Only stopPropagation() stops bubbling.'
    ],
    examQuestions: [
      {
        question: 'Compare event.preventDefault() and event.stopPropagation().',
        answer: 'preventDefault() cancels the browser’s native action (e.g., reloading on form submit or following a link). stopPropagation() stops the event from continuing to bubble up or capture down the DOM tree.'
      }
    ],
    quickRevision: [
      'preventDefault() cancels browser default behavior.',
      'Does NOT stop bubbling/capturing.',
      'Essential on <form> submit handlers in SPAs.'
    ],
    interactiveWidget: 'events-link',
    practiceQuiz: [
      {
        question: 'Which method prevents a <form> submission from reloading the page?',
        options: ['e.stopPropagation()', 'e.stopReload()', 'e.preventDefault()', 'e.cancelBubble()'],
        correctIndex: 2,
        explanation: 'event.preventDefault() cancels the browser’s default form navigation/reload.'
      }
    ]
  },
  {
    id: 'm4-stop-propagation',
    moduleId: 'mod-4',
    order: 11,
    title: 'stopPropagation()',
    summary: 'Controlling event bubbling and capturing phases across nested DOM elements.',
    estimatedMinutes: 8,
    objectives: [
      'Explain the three event flow phases: Capturing, Target, Bubbling.',
      'Use stopPropagation() to halt event travel across ancestors or descendants.'
    ],
    explanation:
      'When you click a nested element, the event travels in 3 phases:\n1. Capturing Phase: From window → document → ancestors down toward target (listen with { capture: true }).\n2. Target Phase: Event hits the clicked element.\n3. Bubbling Phase: Event travels back UP from target → ancestors → window (default).\n\nCalling event.stopPropagation() halts further travel along the DOM tree.',
    definitions: [
      { term: 'Event Bubbling', definition: 'Default upward propagation from target element through parent elements to document/window.' },
      { term: 'Event Capturing', definition: 'Downward propagation from window to target before bubbling begins (enabled via { capture: true }).' }
    ],
    syntax: `child.addEventListener("click", (e) => {
  e.stopPropagation();
});`,
    codeExample: `const outer = document.createElement("div");
const inner = document.createElement("button");
outer.appendChild(inner);

outer.addEventListener("click", () => console.log("Outer (bubble)"));
outer.addEventListener("click", () => console.log("Outer (capture)"), { capture: true });
inner.addEventListener("click", (e) => {
  console.log("Inner (target) — stopping propagation!");
  e.stopPropagation();
});

inner.click();`,
    codeExplanation: [
      'Capture listener on outer runs FIRST (downward phase).',
      'Inner target listener runs SECOND and calls e.stopPropagation().',
      'Outer bubble listener NEVER runs because propagation stopped!'
    ],
    expectedOutput: `Outer (capture)
Inner (target) — stopping propagation!`,
    realWorldExample:
      'Clicking a button inside a modal card shouldn’t trigger the backdrop’s "close modal" click handler.',
    commonMistakes: [
      'Using stopPropagation() everywhere by default, which can accidentally break event delegation or analytics listeners higher in the tree.'
    ],
    examQuestions: [
      {
        question: 'List the three phases of DOM event propagation in order.',
        answer: '1. Capturing phase (window down to target). 2. Target phase (at the target element). 3. Bubbling phase (target back up to window).'
      }
    ],
    quickRevision: [
      'Phase order: Capture ↓ → Target → Bubble ↑.',
      'Default addEventListener runs during Bubbling.',
      'stopPropagation() halts further travel; does NOT cancel default action.'
    ],
    interactiveWidget: 'events-link',
    practiceQuiz: [
      {
        question: 'In which phase do event listeners execute by default?',
        options: ['Capturing phase', 'Bubbling phase', 'Polling phase', 'Compile phase'],
        correctIndex: 1,
        explanation: 'Listeners registered with addEventListener(type, fn) run during the bubbling phase unless { capture: true } is specified.'
      }
    ]
  }
];
