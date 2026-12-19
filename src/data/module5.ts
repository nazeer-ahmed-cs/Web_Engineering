import { Topic } from '../types/course';

export const module5Topics: Topic[] = [
  {
    id: 'm5-req-res-cycle',
    moduleId: 'mod-5',
    order: 1,
    title: 'Request and Response Cycle',
    summary: 'How browsers and servers communicate over HTTP with methods, headers, status codes, and bodies.',
    estimatedMinutes: 10,
    objectives: [
      'Trace the full HTTP Request → Server Processing → HTTP Response cycle.',
      'Identify standard HTTP methods (GET, POST, PUT, PATCH, DELETE) and status code families.'
    ],
    explanation:
      'Every time you visit a webpage or fetch data, your browser (the Client) sends a structured HTTP Request over the network to a Server. The server processes the request (checking auth, querying a database, executing business logic) and sends back an HTTP Response containing a status code, headers, and an optional response body (HTML, JSON, images, etc.).',
    definitions: [
      { term: 'HTTP Methods', definition: 'GET (read), POST (create), PUT (replace), PATCH (partial update), DELETE (remove).' },
      { term: 'Status Codes', definition: '2xx Success (200 OK, 201 Created), 3xx Redirect, 4xx Client Error (400, 401, 403, 404), 5xx Server Error (500, 503).' },
      { term: 'Headers', definition: 'Metadata key-value pairs describing the message (e.g., Content-Type: application/json, Authorization).' }
    ],
    syntax: `// HTTP Request
GET /api/students/102 HTTP/1.1
Host: api.university.edu
Accept: application/json

// HTTP Response
HTTP/1.1 200 OK
Content-Type: application/json

{ "id": 102, "name": "Hira" }`,
    codeExample: `const statusMeanings = {
  200: "OK — Request succeeded",
  201: "Created — New resource added",
  400: "Bad Request — Invalid input from client",
  401: "Unauthorized — Authentication required",
  403: "Forbidden — Authenticated, but no permission",
  404: "Not Found — Resource does not exist",
  500: "Internal Server Error — Bug or crash on server"
};

for (const [code, meaning] of Object.entries(statusMeanings)) {
  console.log(code + ": " + meaning);
}`,
    codeExplanation: [
      'Summarizes the most commonly tested HTTP response status codes.',
      '4xx indicates client-side issues; 5xx indicates server-side failures.'
    ],
    expectedOutput: `200: OK — Request succeeded
201: Created — New resource added
400: Bad Request — Invalid input from client
401: Unauthorized — Authentication required
403: Forbidden — Authenticated, but no permission
404: Not Found — Resource does not exist
500: Internal Server Error — Bug or crash on server`,
    realWorldExample:
      'Submitting a registration form sends POST /api/register with JSON body; server replies 201 Created on success or 400 Bad Request if validation fails.',
    commonMistakes: [
      'Confusing 401 Unauthorized (not logged in) with 403 Forbidden (logged in, lacking permission).',
      'Using GET requests to send passwords or mutate database records.'
    ],
    examQuestions: [
      {
        question: 'Describe the main parts of an HTTP request and an HTTP response.',
        answer: 'Request: Request line (method, URL path, HTTP version), headers, and optional body. Response: Status line (HTTP version, status code, reason phrase), headers, and optional body.'
      }
    ],
    quickRevision: [
      'Methods: GET, POST, PUT, PATCH, DELETE.',
      'Status groups: 2xx ok, 3xx redirect, 4xx client error, 5xx server error.',
      'HTTPS encrypts HTTP traffic with TLS.'
    ],
    interactiveWidget: 'request-response',
    practiceQuiz: [
      {
        question: 'Which HTTP status code means "resource not found"?',
        options: ['200', '401', '404', '500'],
        correctIndex: 2,
        explanation: '404 Not Found indicates the requested endpoint or resource does not exist.'
      },
      {
        question: 'Which HTTP method is normally used to create a new resource on a REST server?',
        options: ['GET', 'POST', 'HEAD', 'DELETE'],
        correctIndex: 1,
        explanation: 'POST submits a payload to create a new server-side resource.'
      }
    ]
  },
  {
    id: 'm5-rest',
    moduleId: 'mod-5',
    order: 2,
    title: 'REST',
    summary: 'Representational State Transfer principles, resource-based URLs, statelessness, and CRUD.',
    estimatedMinutes: 9,
    objectives: [
      'Define REST and list its key architectural constraints.',
      'Map CRUD operations cleanly to HTTP methods and noun-based endpoints.'
    ],
    explanation:
      'REST (Representational State Transfer) is a widely adopted architectural style for designing web APIs. In REST, everything is treated as a resource identified by a clean URL (e.g., /api/courses/352), manipulated using standard HTTP verbs (GET, POST, PUT, PATCH, DELETE). Every request is stateless — the server stores no client session context between requests, so each request carries all needed authentication and parameters.',
    definitions: [
      { term: 'Statelessness', definition: 'Each HTTP request is independent and contains all information needed to process it.' },
      { term: 'Resource', definition: 'Any named data entity exposed at a URL endpoint (e.g., /students, /courses).' },
      { term: 'Idempotent', definition: 'Making the same request multiple times leaves the server in the same state (GET, PUT, DELETE are idempotent; POST is not).' }
    ],
    syntax: `GET    /api/students       // Read all
GET    /api/students/12    // Read one
POST   /api/students       // Create
PUT    /api/students/12    // Replace
PATCH  /api/students/12    // Partial update
DELETE /api/students/12    // Delete`,
    codeExample: `const restRoutes = [
  { verb: "GET",    path: "/api/books",    action: "List all books" },
  { verb: "GET",    path: "/api/books/7",  action: "Fetch book #7" },
  { verb: "POST",   path: "/api/books",    action: "Create new book" },
  { verb: "PATCH",  path: "/api/books/7",  action: "Update book title" },
  { verb: "DELETE", path: "/api/books/7",  action: "Delete book #7" }
];

restRoutes.forEach(r => console.log(r.verb.padEnd(6), r.path.padEnd(14), "->", r.action));`,
    codeExplanation: [
      'Notice REST endpoints use plural NOUNS (/books), never verbs like /getBooks or /deleteBook.',
      'The HTTP method expresses the intended CRUD action.'
    ],
    expectedOutput: `GET    /api/books     -> List all books
GET    /api/books/7   -> Fetch book #7
POST   /api/books     -> Create new book
PATCH  /api/books/7   -> Update book title
DELETE /api/books/7   -> Delete book #7`,
    realWorldExample:
      'GitHub, Stripe, and weather APIs expose RESTful JSON endpoints consumed by web and mobile frontends alike.',
    commonMistakes: [
      'Putting verbs in URLs like POST /api/createUser instead of POST /api/users.',
      'Confusing PUT (replaces entire resource) with PATCH (updates only supplied fields).'
    ],
    examQuestions: [
      {
        question: 'Explain why REST APIs are called "stateless" and list two advantages.',
        answer: 'Stateless means the server does not remember previous requests from a client; every request carries full auth and context. Advantages: easier horizontal scaling across multiple servers and simpler reliability/caching.'
      }
    ],
    quickRevision: [
      'REST = resource nouns in URLs + HTTP verbs for actions.',
      'Stateless, client-server, cacheable, uniform interface.',
      'PUT replaces; PATCH partially updates.'
    ],
    practiceQuiz: [
      {
        question: 'Which REST endpoint follows proper naming conventions to delete student 5?',
        options: ['GET /deleteStudent/5', 'DELETE /api/students/5', 'POST /api/removeStudent?id=5', 'PUT /api/students/delete'],
        correctIndex: 1,
        explanation: 'REST uses plural resource nouns (/students/5) combined with the DELETE HTTP verb.'
      }
    ]
  },
  {
    id: 'm5-json',
    moduleId: 'mod-5',
    order: 3,
    title: 'JSON',
    summary: 'JavaScript Object Notation rules, JSON.parse(), and JSON.stringify().',
    estimatedMinutes: 8,
    objectives: [
      'Write valid JSON following strict syntax rules.',
      'Convert between JS objects and JSON strings using JSON.stringify() and JSON.parse().'
    ],
    explanation:
      'JSON (JavaScript Object Notation) is the lightweight, language-independent text format used to exchange data between clients and servers. Although inspired by JavaScript objects, JSON syntax is stricter: ALL keys MUST be wrapped in double quotes, trailing commas are forbidden, and functions/undefined/comments are NOT allowed.',
    definitions: [
      { term: 'JSON.stringify(obj)', definition: 'Converts a JavaScript value into a JSON-formatted string.' },
      { term: 'JSON.parse(str)', definition: 'Parses a valid JSON string back into a JavaScript value (throws SyntaxError if malformed).' }
    ],
    syntax: `const str = JSON.stringify(jsObj, null, 2);
const obj = JSON.parse(str);`,
    codeExample: `const course = {
  code: "CSC-352",
  title: "Web Engineering",
  credits: 3,
  topics: ["JS", "DOM", "ES6"]
};

const jsonText = JSON.stringify(course);
console.log("Stringified:", jsonText);

const parsed = JSON.parse(jsonText);
console.log("Parsed title:", parsed.title, "| Credits:", parsed.credits);`,
    codeExplanation: [
      'JSON.stringify converts the JS object into a portable wire-format string.',
      'JSON.parse reconstructs a live JS object from that string.'
    ],
    expectedOutput: `Stringified: {"code":"CSC-352","title":"Web Engineering","credits":3,"topics":["JS","DOM","ES6"]}
Parsed title: Web Engineering | Credits: 3`,
    realWorldExample:
      'API payloads, package.json configuration files, and localStorage serialization all use JSON.',
    commonMistakes: [
      'Using single quotes or unquoted keys in raw JSON (`{ name: \'Ali\' }` fails JSON.parse!).',
      'Leaving trailing commas at the end of JSON objects/arrays.',
      'Forgetting to wrap JSON.parse() in try...catch when parsing untrusted text.'
    ],
    examQuestions: [
      {
        question: 'State four syntax rules that make JSON stricter than JavaScript object literals.',
        answer: '1) Keys must use double quotes. 2) Strings must use double quotes (no single quotes). 3) No trailing commas allowed. 4) Functions, undefined, and comments are forbidden.'
      }
    ],
    quickRevision: [
      'Double quotes ONLY for keys and strings.',
      'No functions, undefined, comments, or trailing commas.',
      'Always wrap JSON.parse() in try...catch for untrusted strings.'
    ],
    interactiveWidget: 'json-tester',
    practiceQuiz: [
      {
        question: 'Which of the following is valid JSON?',
        options: ["{ name: 'Ali' }", '{ "name": "Ali", }', '{ "name": "Ali", "score": 90 }', '{ "fn": () => {} }'],
        correctIndex: 2,
        explanation: 'Valid JSON requires double-quoted keys/strings, no trailing commas, and no functions.'
      }
    ]
  },
  {
    id: 'm5-xhr',
    moduleId: 'mod-5',
    order: 4,
    title: 'XMLHttpRequest (XHR)',
    summary: 'Classic asynchronous browser request API, readyState lifecycle, and comparison with Fetch.',
    estimatedMinutes: 8,
    objectives: [
      'Trace the 5 XHR readyState values (0 through 4).',
      'Write a basic GET request using XMLHttpRequest with error handling.'
    ],
    explanation:
      'XMLHttpRequest (XHR) was the original browser API that enabled AJAX (asynchronous requests without reloading the page). Although modern code prefers fetch(), XHR still appears frequently in exams and legacy codebases — and remains useful for upload progress events.',
    definitions: [
      { term: 'AJAX', definition: 'Asynchronous JavaScript And XML — updating parts of a webpage in the background without a full reload.' },
      { term: 'readyState', definition: '0: UNSENT, 1: OPENED, 2: HEADERS_RECEIVED, 3: LOADING, 4: DONE.' }
    ],
    syntax: `const xhr = new XMLHttpRequest();
xhr.open("GET", "/api/data");
xhr.onload = () => {
  if (xhr.status === 200) console.log(JSON.parse(xhr.responseText));
};
xhr.onerror = () => console.error("Network error");
xhr.send();`,
    codeExample: `// Explaining XHR readyState progression
const states = [
  "0 - UNSENT: client created, open() not called",
  "1 - OPENED: open() has been called",
  "2 - HEADERS_RECEIVED: send() called, headers available",
  "3 - LOADING: responseText holds partial data",
  "4 - DONE: operation complete!"
];
states.forEach(s => console.log(s));

console.log("\\nUsage pattern: check readyState === 4 && status === 200");`,
    codeExplanation: [
      'An XHR request transitions from readyState 0 → 4.',
      'Only when readyState === 4 AND HTTP status is in 200–299 is the response complete and successful.'
    ],
    expectedOutput: `0 - UNSENT: client created, open() not called
1 - OPENED: open() has been called
2 - HEADERS_RECEIVED: send() called, headers available
3 - LOADING: responseText holds partial data
4 - DONE: operation complete!

Usage pattern: check readyState === 4 && status === 200`,
    realWorldExample:
      'Legacy web apps and file-upload progress bars (`xhr.upload.onprogress`) still rely on XMLHttpRequest.',
    commonMistakes: [
      'Forgetting to call xhr.send() — the request never leaves the browser!',
      'Using synchronous XHR (`open("GET", url, false)`), which freezes the entire UI thread.'
    ],
    examQuestions: [
      {
        question: 'Compare XMLHttpRequest (XHR) with the modern Fetch API.',
        answer: 'XHR is event/callback-based, verbose, and manually parses responseText; Fetch is Promise-based, cleaner, supports async/await, and uses Response streams. XHR natively supports upload progress events.'
      }
    ],
    quickRevision: [
      'readyState 4 === DONE.',
      'Must call open(), attach handlers, then send().',
      'Modern replacement: fetch().'
    ],
    practiceQuiz: [
      {
        question: 'Which XHR readyState value indicates that the request operation is complete?',
        options: ['1', '2', '3', '4'],
        correctIndex: 3,
        explanation: 'readyState 4 (DONE) means the entire response has been received.'
      }
    ]
  },
  {
    id: 'm5-fetch',
    moduleId: 'mod-5',
    order: 5,
    title: 'Fetch Function',
    summary: 'Modern Promise-based HTTP requests, response.ok checks, JSON parsing, and error handling.',
    estimatedMinutes: 10,
    objectives: [
      'Make GET and POST requests with fetch().',
      'Check response.ok explicitly because fetch() only rejects on network failures.',
      'Use async/await + try...catch for clean error handling.'
    ],
    explanation:
      'fetch(url, options) is the modern, Promise-based API for making HTTP requests. It returns a Promise resolving to a Response object. Crucially, fetch() does NOT reject on HTTP 404 or 500 responses — it only rejects on network failures! Always check if (!response.ok) throw new Error(...) before calling response.json().',
    definitions: [
      { term: 'response.ok', definition: 'Boolean true when HTTP status is 200–299, false otherwise.' },
      { term: 'response.json()', definition: 'Asynchronous method returning a Promise that parses the JSON response body.' }
    ],
    syntax: `async function loadData(url) {
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error("HTTP " + res.status);
    const data = await res.json();
    return data;
  } catch (err) {
    console.error("Request failed:", err.message);
  }
}`,
    codeExample: `// Promise-based simulated fetch demonstration
function mockFetch(shouldSucceed) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldSucceed) {
        resolve({
          ok: true,
          status: 200,
          json: () => Promise.resolve({ course: "CSC-352", students: 64 })
        });
      } else {
        resolve({ ok: false, status: 404 });
      }
    }, 100);
  });
}

mockFetch(true)
  .then(res => {
    if (!res.ok) throw new Error("HTTP " + res.status);
    return res.json();
  })
  .then(data => console.log("Loaded:", data))
  .catch(err => console.error("Error:", err.message));`,
    codeExplanation: [
      'First .then() inspects res.ok and throws on 4xx/5xx status codes.',
      'res.json() returns another Promise, handled in the second .then().',
      '.catch() catches both network errors and thrown HTTP errors.'
    ],
    expectedOutput: `Loaded: { course: 'CSC-352', students: 64 }`,
    realWorldExample:
      'Loading weather forecasts, user profiles, shopping products, or submitting contact forms without page reloads.',
    commonMistakes: [
      'Forgetting to check response.ok — a 404 error silently proceeds into response.json()!',
      'Forgetting Content-Type: "application/json" and JSON.stringify(body) on POST requests.'
    ],
    examQuestions: [
      {
        question: 'Does fetch() jump to .catch() when the server responds with HTTP 404 Not Found?',
        answer: 'No! fetch() only rejects on network failures (no internet, CORS block, DNS failure). You must manually check if (!response.ok) throw new Error(...).'
      }
    ],
    quickRevision: [
      'fetch() returns a Promise<Response>.',
      'Does NOT reject on 404/500 — check response.ok!',
      'response.json() is also async (needs await or .then).'
    ],
    interactiveWidget: 'fetch-demo',
    practiceQuiz: [
      {
        question: 'When does a fetch() Promise automatically reject?',
        options: ['On HTTP 404', 'On HTTP 500', 'Only on network/abort errors', 'Whenever JSON is empty'],
        correctIndex: 2,
        explanation: 'HTTP error statuses like 404/500 still resolve with response.ok === false; only network errors reject.'
      }
    ]
  }
];
