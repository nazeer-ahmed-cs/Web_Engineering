import { SimilarPractice } from '../types/course';

export interface SirActualAnswerEntry {
  correctIndex?: number;
  correctIndices?: number[];
  orderedLines?: string[];
  expectedOutput?: string;
  acceptedOutputs?: string[];
  correctAnswerLabel: string;
  whyCorrect: string;
  whyOthersWrong: string;
  detailedExplanation: string;
  similarQuestion: SimilarPractice;
}

/**
 * Separated verified answer key for Sir's Actual Quiz (20 questions, Pages 1–13).
 * Never displayed before the student submits an attempt.
 */
export const sirActualAnswerKey: Record<string, SirActualAnswerEntry> = {
  'actual-q1': {
    orderedLines: [
      'const msg = document.createElement("p");',
      'msg.textContent = "Saved";',
      'notifications.appendChild(msg);'
    ],
    correctAnswerLabel: '1. createElement("p") → 2. msg.textContent = "Saved" → 3. appendChild(msg)',
    whyCorrect: 'You must create the node first, configure its text content before insertion (avoiding unnecessary extra reflows), and then append it to the parent container.',
    whyOthersWrong: 'Calling appendChild(msg) before createElement("p") causes a ReferenceError, and notifications.remove() deletes the entire notification container instead of adding a message.',
    detailedExplanation: 'Building detached elements completely before attaching them to the live DOM is the standard, clean, and performant DOM insertion workflow.',
    similarQuestion: {
      prompt: 'Put in order: append li to ul, create li, set li.className = "item".',
      answer: '1. createElement("li") → 2. li.className = "item" → 3. ul.appendChild(li)'
    }
  },
  'actual-q2': {
    correctIndex: 0,
    correctAnswerLabel: 'A. console.warn("Deprecated feature");',
    whyCorrect: 'console.warn() outputs a dedicated warning-level log (typically yellow in DevTools) without stopping execution or appearing as an error.',
    whyOthersWrong: 'console.clear() erases logs, console.log() is just informational, and console.error() logs an error-level failure.',
    detailedExplanation: 'Modern DevTools lets developers filter logs by level (info, warning, error). Using console.warn() properly signals deprecation notices.',
    similarQuestion: {
      prompt: 'Which console method prints a stack trace without throwing an exception?',
      answer: 'console.trace()'
    }
  },
  'actual-q3': {
    correctIndex: 1,
    correctAnswerLabel: 'B. document.querySelector("#settings .save")',
    whyCorrect: 'The space in "#settings .save" is the CSS descendant combinator—matching an element with class "save" inside the element with ID "settings".',
    whyOthersWrong: 'querySelector(".save") picks the FIRST Save button (inside #profile). getElementById(".save") wrongly includes a dot (it expects a raw ID). "#settings.save" (no space) looks for a single element having BOTH id="settings" AND class="save".',
    detailedExplanation: 'Understanding CSS combinators is essential for accurate querySelector() and querySelectorAll() targeting.',
    similarQuestion: {
      prompt: 'Select all <li> elements strictly inside <ul id="nav">.',
      answer: 'document.querySelectorAll("#nav li")'
    }
  },
  'actual-q4': {
    correctIndex: 2,
    correctAnswerLabel: 'C. JavaScript modified the in-memory DOM representation of the page.',
    whyCorrect: 'Browsers parse HTML into a live in-memory tree of JavaScript objects called the DOM. Changes happen only in RAM until the page is refreshed.',
    whyOthersWrong: 'The console does not edit disk files or CSS source files, and the DOM represents the HTML structure—not JavaScript source code.',
    detailedExplanation: 'Refreshing the browser discards the in-memory DOM and rebuilds a fresh tree from the original HTML file.',
    similarQuestion: {
      prompt: 'What happens to console DOM edits after pressing F5 (Reload)?',
      answer: 'They disappear because the browser re-parses the original HTML from disk/server.'
    }
  },
  'actual-q5': {
    expectedOutput: 'Karachi Sukkur',
    acceptedOutputs: ['karachi sukkur', 'karachi, sukkur'],
    correctAnswerLabel: 'B. Karachi Sukkur',
    whyCorrect: 'input.value reads the live DOM property (updated to "Karachi"), while input.getAttribute("value") reads the original HTML attribute in markup ("Sukkur").',
    whyOthersWrong: 'Setting input.value updates the element’s current property state without rewriting the initial value="..." HTML attribute.',
    detailedExplanation: 'DOM properties reflect current state; HTML attributes reflect the initial markup values. Exam questions love testing this distinction on <input>, <input type="checkbox">, and href.',
    similarQuestion: {
      prompt: 'If <input id="x" value="10">, then x.value = "99", what does x.getAttribute("value") return?',
      answer: '"10"'
    }
  },
  'actual-q6': {
    orderedLines: [
      'const tasks = document.querySelectorAll(".task");',
      'tasks.forEach(task => { task.classList.add("done"); });'
    ],
    correctAnswerLabel: '1. const tasks = document.querySelectorAll(".task"); → 2. tasks.forEach(task => { task.classList.add("done"); });',
    whyCorrect: 'querySelectorAll() returns a NodeList collection, and calling classList.add("done") inside forEach() updates each individual Element.',
    whyOthersWrong: 'tasks.classList.add("done") throws a TypeError because a NodeList itself does not have a classList property.',
    detailedExplanation: 'Always iterate over collections when mutating DOM properties or classes.',
    similarQuestion: {
      prompt: 'Why does document.querySelectorAll("p").style.color = "red" fail?',
      answer: 'Because querySelectorAll returns a NodeList, not a single Element with a style property.'
    }
  },
  'actual-q7': {
    correctIndices: [2, 3],
    correctAnswerLabel: 'C. console.clear(); and D. console.error("Request failed");',
    whyCorrect: 'console.clear() wipes the console output, and console.error() prints the failure message at error severity.',
    whyOthersWrong: 'console.log("Console cleared") only prints text without clearing anything, and console.warn() logs a warning rather than an error.',
    detailedExplanation: 'Distinguishing log, warn, error, and clear is a common introductory DevTools question.',
    similarQuestion: {
      prompt: 'Which console method prints an array of objects as a formatted grid?',
      answer: 'console.table(items)'
    }
  },
  'actual-q8': {
    correctIndices: [0, 2],
    correctAnswerLabel: 'A. document.querySelectorAll(".product") and C. document.getElementsByClassName("product")',
    whyCorrect: 'Both filter strictly by the .product class, returning a collection of the exact two product card elements.',
    whyOthersWrong: 'getElementsByTagName("div") returns 3 elements (it includes <div class="banner">), while querySelector(".product") returns only the first matching Element.',
    detailedExplanation: 'Remember: querySelectorAll returns a static NodeList; getElementsByClassName returns a live HTMLCollection.',
    similarQuestion: {
      prompt: 'Which of the two expressions updates automatically when a new .product div is added later?',
      answer: 'document.getElementsByClassName("product") (live HTMLCollection).'
    }
  },
  'actual-q9': {
    correctAnswerLabel: 'Menu container → current.parentElement | Home item → current.previousElementSibling | Contact item → current.nextElementSibling',
    whyCorrect: 'Starting from <li id="about">: its parent is <ul id="menu">, its preceding sibling is <li id="home">, and its following sibling is <li id="contact">.',
    whyOthersWrong: 'firstElementChild would look INSIDE the <li> for a child element (returning null), rather than traversing upward or sideways.',
    detailedExplanation: 'Use parentElement, previousElementSibling, and nextElementSibling to avoid accidentally selecting whitespace text nodes.',
    similarQuestion: {
      prompt: 'From #home, how do you reach #contact using sibling properties?',
      answer: 'home.nextElementSibling.nextElementSibling'
    }
  },
  'actual-q10': {
    correctIndex: 3,
    correctAnswerLabel: 'D. while (items.length > 0) { items[0].classList.remove("pending"); }',
    whyCorrect: 'getElementsByClassName returns a live HTMLCollection. Removing "pending" from items[0] shrinks the collection immediately, shifting the next element into index 0 until length hits 0.',
    whyOthersWrong: 'Option A increments i while length shrinks (skipping items). Option B throws because HTMLCollection lacks .forEach(). Option C accesses items[items.length], which is always undefined.',
    detailedExplanation: 'Live collection mutation bugs are a classic exam trap. Either loop while(length > 0) removing index 0, loop backwards, or convert with Array.from(items).',
    similarQuestion: {
      prompt: 'Does querySelectorAll(".pending") suffer from the same live mutation bug?',
      answer: 'No, because querySelectorAll returns a static snapshot NodeList.'
    }
  },
  'actual-q11': {
    correctIndices: [0, 2],
    correctAnswerLabel: 'A. link.setAttribute("href", "help.html"); and C. link.href = "help.html";',
    whyCorrect: 'Both setAttribute("href", ...) and assigning the href DOM property update where the anchor navigates.',
    whyOthersWrong: 'textContent changes only the visible clickable text inside <a>, and <a> elements do not use a value property for destinations.',
    detailedExplanation: 'setAttribute updates the HTML attribute string directly; link.href updates the reflected DOM property URL.',
    similarQuestion: {
      prompt: 'What property changes the image source of an <img> element?',
      answer: 'img.src = "..." or img.setAttribute("src", "...")'
    }
  },
  'actual-q12': {
    correctAnswerLabel: 'prepend → start | createElement → detached node | appendChild → end | removeChild → detach child',
    whyCorrect: 'Each DOM manipulation method maps directly to creating, prepending, appending, or detaching a child node.',
    whyOthersWrong: 'Confusing prepend (beginning) with appendChild (end), or assuming createElement inserts immediately into the DOM, are frequent errors.',
    detailedExplanation: 'createElement creates a node only in memory. You must attach it via appendChild, append, or prepend to display it.',
    similarQuestion: {
      prompt: 'Which modern method removes oldItem without referencing its parent?',
      answer: 'oldItem.remove()'
    }
  },
  'actual-q13': {
    correctIndex: 1,
    correctAnswerLabel: 'B. message.remove();',
    whyCorrect: 'remove() detaches message directly from its real parent (<div id="inner">) without needing a reference to inner.',
    whyOthersWrong: 'outer.firstElementChild.remove() deletes all of #inner, outer.remove() deletes everything including #outer, and message.removeChild(outer) throws because outer is not a child of message.',
    detailedExplanation: 'parent.removeChild(child) only works on DIRECT children—never grandchildren. Modern child.remove() avoids that pitfall completely.',
    similarQuestion: {
      prompt: 'If using removeChild(), which element must call removeChild(message)?',
      answer: 'document.getElementById("inner").removeChild(message)'
    }
  },
  'actual-q14': {
    correctIndex: 1,
    correctAnswerLabel: 'FALSE',
    whyCorrect: 'element.children returns ONLY Element nodes (HTMLCollection). Comments and whitespace text nodes are excluded.',
    whyOthersWrong: 'It is element.childNodes (not children) that includes text nodes and HTML comment nodes.',
    detailedExplanation: 'Exam rule: *Element* / children properties ignore comments and whitespace; Node / childNodes properties include them.',
    similarQuestion: {
      prompt: 'Which property returns element nodes, text nodes, AND comment nodes?',
      answer: 'element.childNodes'
    }
  },
  'actual-q15': {
    correctIndex: 0,
    correctAnswerLabel: 'TRUE',
    whyCorrect: 'nextElementSibling skips non-element nodes such as whitespace and HTML comments, returning <p id="b"> directly.',
    whyOthersWrong: 'Saying FALSE confuses nextElementSibling with nextSibling (which would return the comment node).',
    detailedExplanation: 'Always check whether the code uses *Sibling (includes text/comments) or *ElementSibling (elements only).',
    similarQuestion: {
      prompt: 'What would document.getElementById("a").nextSibling return in the same HTML?',
      answer: 'A whitespace text node (or the comment node if there is no newline).'
    }
  },
  'actual-q16': {
    correctIndex: 3,
    correctAnswerLabel: 'D. document.getElementById("box").firstChild',
    whyCorrect: 'firstChild inspects all child nodes including text nodes, returning the #text node containing "Hello".',
    whyOthersWrong: 'firstElementChild, children[0], and querySelector("span") all ignore text nodes and return the <span> element instead.',
    detailedExplanation: 'Understanding Node vs Element is one of the highest-frequency concepts in DOM exams.',
    similarQuestion: {
      prompt: 'What is the nodeType value of a text node vs an element node?',
      answer: 'Text node = 3; Element node = 1.'
    }
  },
  'actual-q17': {
    expectedOutput: 'Two',
    acceptedOutputs: ['two'],
    correctAnswerLabel: 'Two',
    whyCorrect: '#first h2 → parentElement (#first) → nextElementSibling (#second) → lastElementChild (<p>Two</p>) → textContent ("Two").',
    whyOthersWrong: 'Stopping at firstElementChild of #second would print "B" instead of "Two", and omitting .textContent logs the DOM element object.',
    detailedExplanation: 'When tracing chained DOM properties, resolve one property at a time from left to right.',
    similarQuestion: {
      prompt: 'What does heading.parentElement.nextElementSibling.firstElementChild.textContent print?',
      answer: 'B'
    }
  },
  'actual-q18': {
    correctIndex: 0,
    correctAnswerLabel: 'button.textContent = "Send";',
    whyCorrect: 'A <button> element displays its inner text node, so textContent updates the visible label cleanly and safely.',
    whyOthersWrong: 'button.value only changes the form submission value—not the visible text between <button> and </button>. className changes CSS classes.',
    detailedExplanation: 'For <input type="submit">, use .value. For <button>Submit</button>, use .textContent.',
    similarQuestion: {
      prompt: 'How do you change the label on <input type="submit" value="Submit">?',
      answer: 'input.value = "Send";'
    }
  },
  'actual-q19': {
    correctAnswerLabel: 'querySelectorAll → Static NodeList | querySelector → First element | getElementById → Element by ID | getElementsByClassName → Live HTMLCollection by class | getElementsByTagName → Live HTMLCollection by tag',
    whyCorrect: 'Each DOM selector returns a distinct type: single Element, static NodeList, or live HTMLCollection.',
    whyOthersWrong: 'Mixing up static NodeList (querySelectorAll) with live HTMLCollection (getElementsBy*) leads to bugs during dynamic DOM updates.',
    detailedExplanation: 'Know both the return type (Element vs NodeList vs HTMLCollection) and liveness (static vs live) for every selector.',
    similarQuestion: {
      prompt: 'Which selection method does NOT accept a leading # or . symbol?',
      answer: 'getElementById("main") and getElementsByClassName("card")'
    }
  },
  'actual-q20': {
    expectedOutput: '2 3',
    acceptedOutputs: ['2, 3'],
    correctAnswerLabel: '2 3',
    whyCorrect: 'a (querySelectorAll) is a static NodeList snapshot taken before appendChild, so a.length stays 2. b (getElementsByTagName) is a live HTMLCollection, so b.length updates to 3.',
    whyOthersWrong: 'Thinking both are 3 ignores static snapshots; thinking both are 2 ignores live HTMLCollections.',
    detailedExplanation: 'This single question combines DOM selection, element creation, insertion, and static vs live collection behavior.',
    similarQuestion: {
      prompt: 'If one <li> is removed right after appending, what would (a.length, b.length) be?',
      answer: '2 2 (a never changed; b updated from 3 back to 2).'
    }
  }
};
