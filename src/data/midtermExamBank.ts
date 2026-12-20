import { FinalExamQuestion } from '../types/course';

/**
 * Midterm Syllabus Practice Bank (~30% share of Final Exam Simulator)
 * Covers ALL 6 Midterm Modules:
 *  - mid-intro-web
 *  - mid-dns-comm
 *  - mid-web-categories
 *  - mid-web-arch
 *  - mid-html
 *  - mid-css
 *
 * Simulated practice questions aligned with the teacher's exam formats.
 */
export const midtermExamBank: FinalExamQuestion[] = [
  // ---- MIDTERM M1: INTRO TO WEB ENGINEERING ----
  {
    id: 'mx-intro-1',
    format: 'short-diff',
    category: 'mid-intro-web',
    moduleId: 'mid-1',
    examPart: 'midterm',
    difficulty: 'Easy',
    marks: 2,
    title: 'Web vs Internet',
    prompt: 'In ONE clear sentence, state the difference between the World Wide Web and the Internet.',
    rubricKeywords: ['network', 'infrastructure', 'service', 'http', 'linked', 'documents'],
    referenceAnswer:
      'The Internet is the global physical and protocol-level network infrastructure (TCP/IP), while the World Wide Web is an information service of linked documents accessed over it via HTTP/HTTPS.',
    explanation: 'Think of the Internet as the highway system and the Web as one type of vehicle running on it.'
  },
  {
    id: 'mx-intro-2',
    format: 'compare',
    category: 'mid-intro-web',
    moduleId: 'mid-1',
    examPart: 'midterm',
    difficulty: 'Easy',
    marks: 3,
    title: 'Compare IPv4 vs IPv6',
    prompt: 'Complete the comparison table for IPv4 vs IPv6 addressing.',
    compareHeaders: ['Property', 'IPv4', 'IPv6'],
    compareRows: [
      { criterion: 'Address bit length', colA: '32 bits', colB: '128 bits', blankCol: 'B' },
      { criterion: 'Notation format', colA: 'Dotted decimal', colB: 'Colon hexadecimal', blankCol: 'A' },
      { criterion: 'Approx address space', colA: '~4.3 billion', colB: 'Virtually unlimited', blankCol: 'B' }
    ],
    compareWordBank: ['128 bits', 'Dotted decimal', 'Virtually unlimited', '32 bits'],
    explanation: 'IPv6 quadruples IPv4 address bits (32 -> 128) using colon-separated hex groups to eliminate address exhaustion.'
  },
  {
    id: 'mx-intro-3',
    format: 'mcq',
    category: 'mid-intro-web',
    moduleId: 'mid-1',
    examPart: 'midterm',
    difficulty: 'Medium',
    marks: 2,
    title: 'URL Anatomy — Client-Only Part',
    prompt: 'In https://lms.university.edu:443/courses?term=fall#modules, which part is NEVER sent to the web server?',
    options: ['https://', '/courses', '?term=fall', '#modules'],
    correctIndex: 3,
    explanation: 'The URL fragment (#modules) is processed solely by the browser to scroll or trigger client-side routing.',
    whyWrong: 'Scheme, path, and query parameters are all part of the server HTTP request.'
  },
  {
    id: 'mx-intro-4',
    format: 'true-false',
    category: 'mid-intro-web',
    moduleId: 'mid-1',
    examPart: 'midterm',
    difficulty: 'Easy',
    marks: 1,
    title: 'HTTP Statelessness',
    prompt: 'HTTP automatically remembers a user’s login status across consecutive page requests without cookies, sessions, or tokens.',
    options: ['True', 'False'],
    correctIndex: 1,
    explanation: 'False. HTTP is stateless; every request is independent unless cookies or auth tokens carry session context.'
  },
  {
    id: 'mx-intro-5',
    format: 'scenario',
    category: 'mid-intro-web',
    moduleId: 'mid-1',
    examPart: 'midterm',
    difficulty: 'Easy',
    marks: 2,
    title: 'Website vs Web Application',
    prompt: 'A student submits assignments, receives graded feedback, and edits profile preferences after signing in. How is this platform classified?',
    options: [
      'A purely static website',
      'A Web Application (interactive and stateful)',
      'A DNS root server',
      'A TCP loopback interface'
    ],
    correctIndex: 1,
    explanation: 'Authentication, form submissions, and persistent state changes define a Web Application rather than a static website.'
  },

  // ---- MIDTERM M2: DOMAIN NAMES & COMMUNICATION ----
  {
    id: 'mx-dns-1',
    format: 'flow-diagram',
    category: 'mid-dns-comm',
    moduleId: 'mid-2',
    examPart: 'midterm',
    difficulty: 'Medium',
    marks: 4,
    title: 'Flow Diagram: DNS Lookup Resolution',
    prompt: 'Arrange the 5 stages of a cold-cache DNS lookup turning a domain name into an IP address.',
    diagramSteps: [
      { label: 'Browser / OS Cache', detail: 'Check local caches first for existing IP mapping' },
      { label: 'Recursive Resolver', detail: 'ISP or public resolver (e.g., 8.8.8.8) handles query' },
      { label: 'Root Name Server', detail: 'Points resolver toward the correct TLD server' },
      { label: 'TLD Name Server', detail: 'e.g. .com/.edu/.pk server directs to authoritative NS' },
      { label: 'Authoritative NS -> IP', detail: 'Returns final A/AAAA IP record and caches with TTL' }
    ],
    diagramHint: 'Start locally, then go from highest hierarchy (Root) down to Authoritative NS.',
    explanation: 'DNS translates human-readable domains into IP addresses hierarchically from local cache through Root -> TLD -> Authoritative servers.'
  },
  {
    id: 'mx-dns-2',
    format: 'fill-blank',
    category: 'mid-dns-comm',
    moduleId: 'mid-2',
    examPart: 'midterm',
    difficulty: 'Easy',
    marks: 2,
    title: 'Domain Hierarchy Labels',
    prompt: 'In portal.iba-suk.edu.pk, "portal" is the ____ and ".pk" is the country-code ____.',
    blankLabels: ['Leftmost label role', 'Rightmost label type'],
    acceptedBlanks: [
      ['subdomain'],
      ['tld', 'top-level domain', 'cctld']
    ],
    explanation: 'DNS reads right-to-left: .pk is the ccTLD, edu is SLD, iba-suk is the domain, and portal is a subdomain.'
  },
  {
    id: 'mx-dns-3',
    format: 'mcq',
    category: 'mid-dns-comm',
    moduleId: 'mid-2',
    examPart: 'midterm',
    difficulty: 'Medium',
    marks: 2,
    title: 'DNS Record Types',
    prompt: 'Which DNS record maps a domain hostname directly to a 128-bit IPv6 address?',
    options: ['A', 'AAAA', 'MX', 'TXT'],
    correctIndex: 1,
    explanation: 'A records store IPv4 addresses, while AAAA (quad-A) records store 128-bit IPv6 addresses.'
  },

  // ---- MIDTERM M3: CATEGORIES OF WEB APPLICATIONS ----
  {
    id: 'mx-cat-1',
    format: 'matching',
    category: 'mid-web-categories',
    moduleId: 'mid-3',
    examPart: 'midterm',
    difficulty: 'Easy',
    marks: 4,
    title: 'Match Web Application Categories',
    prompt: 'Match each category of web application with its best real-world example.',
    pairs: [
      { prompt: 'Transactional', match: 'Airline booking & online bank payment' },
      { prompt: 'Workflow-based', match: 'University leave approval across roles' },
      { prompt: 'Collaborative', match: 'Google Docs real-time co-editing' },
      { prompt: 'Portal-oriented', match: 'Student dashboard aggregating LMS, fees & mail' },
      { prompt: 'Knowledge-based', match: 'MDN Web Docs / Stack Overflow' }
    ],
    unusedDistractor: 'Offline printed brochure',
    explanation: 'Each category addresses distinct primary goals: ACID transactions, multi-role processes, teamwork, aggregation, or structured knowledge.'
  },
  {
    id: 'mx-cat-2',
    format: 'mcq',
    category: 'mid-web-categories',
    moduleId: 'mid-3',
    examPart: 'midterm',
    difficulty: 'Easy',
    marks: 2,
    title: 'Ubiquitous Web Applications',
    prompt: 'Which feature is the defining characteristic of a Ubiquitous web application?',
    options: [
      'Works only on desktop CRT monitors',
      'Always-available, context-aware delivery adapting across phones, tablets, and sensors',
      'Read-only static HTML without hyperlinks',
      'Disables responsive styling'
    ],
    correctIndex: 1,
    explanation: 'Ubiquitous web apps adapt dynamically to user location, device type, and network context.'
  },
  {
    id: 'mx-cat-3',
    format: 'short-diff',
    category: 'mid-web-categories',
    moduleId: 'mid-3',
    examPart: 'midterm',
    difficulty: 'Medium',
    marks: 2,
    title: 'Document-centric vs Interactive',
    prompt: 'In one sentence, distinguish a document-centric web app from an interactive web app.',
    rubricKeywords: ['static', 'read', 'input', 'dynamic', 'update'],
    referenceAnswer:
      'A document-centric web app serves mostly static read-only pages, while an interactive web app processes user inputs (forms, filters, clicks) to update output dynamically.',
    explanation: 'Interactivity introduces dynamic logic responding to user actions.'
  },

  // ---- MIDTERM M4: WEB APPLICATION ARCHITECTURE ----
  {
    id: 'mx-arch-1',
    format: 'flow-diagram',
    category: 'mid-web-arch',
    moduleId: 'mid-4',
    examPart: 'midterm',
    difficulty: 'Easy',
    marks: 4,
    title: 'Flow Diagram: Three-Tier Architecture Flow',
    prompt: 'Arrange the request and response journey across a standard 3-tier web application.',
    diagramSteps: [
      { label: 'Presentation Tier (Browser)', detail: 'User interacts with HTML/CSS/JS UI' },
      { label: 'HTTP Request to API', detail: 'Sends JSON request to backend server' },
      { label: 'Application Logic Tier', detail: 'Server validates rules, auth & permissions' },
      { label: 'Data Tier (Database)', detail: 'Executes SQL/NoSQL query securely' },
      { label: 'Response Returned to UI', detail: 'API formats JSON; browser renders update' }
    ],
    diagramHint: 'Browser never connects directly to the database tier!',
    explanation: 'Isolating Presentation, Logic, and Data tiers improves security, maintainability, and independent scaling.'
  },
  {
    id: 'mx-arch-2',
    format: 'scenario',
    category: 'mid-web-arch',
    moduleId: 'mid-4',
    examPart: 'midterm',
    difficulty: 'Medium',
    marks: 3,
    title: 'Choosing Safe Public Architecture',
    prompt: 'A startup plans to connect browser JavaScript directly to a PostgreSQL database port over the Internet (2-tier). Why is this rejected?',
    options: [
      'PostgreSQL cannot store strings',
      'Direct DB exposure leaks credentials, bypasses server validation, and hurts scalability',
      'HTML cannot display data from APIs',
      '3-tier forbids HTTPS'
    ],
    correctIndex: 1,
    explanation: 'An intermediate Application/API tier enforces authentication, input validation, and hides DB credentials.'
  },
  {
    id: 'mx-arch-3',
    format: 'compare',
    category: 'mid-web-arch',
    moduleId: 'mid-4',
    examPart: 'midterm',
    difficulty: 'Easy',
    marks: 3,
    title: 'Compare Two-Tier vs Three-Tier Architecture',
    prompt: 'Complete the missing cells comparing Two-tier and Three-tier architectures.',
    compareHeaders: ['Criterion', 'Two-tier', 'Three-tier'],
    compareRows: [
      { criterion: 'Business logic location', colA: 'Client or DB server', colB: 'Dedicated app/API server', blankCol: 'B' },
      { criterion: 'Public web security', colA: 'Lower (direct DB)', colB: 'High (hidden DB)', blankCol: 'A' },
      { criterion: 'Scalability', colA: 'Limited', colB: 'Independent per tier', blankCol: 'B' }
    ],
    compareWordBank: ['Dedicated app/API server', 'Lower (direct DB)', 'Independent per tier', 'Limited'],
    explanation: 'Adding a dedicated Application Logic tier decouples UI from database storage.'
  },

  // ---- MIDTERM M5: HTML ----
  {
    id: 'mx-html-1',
    format: 'debug-rewrite',
    category: 'mid-html',
    moduleId: 'mid-5',
    examPart: 'midterm',
    difficulty: 'Easy',
    marks: 3,
    title: 'Debug Broken Nesting & Form Accessibility',
    prompt: 'Fix the invalid overlapping tag nesting AND add the missing label association + safe POST method.',
    buggyCode: `<form action="/register" method="GET">\n  <label>Email</label>\n  <input type="email" name="email">\n  <p><strong>Required field</p></strong>\n</form>`,
    correctedCode: `<form action="/register" method="POST">\n  <label for="email">Email</label>\n  <input id="email" type="email" name="email" required>\n  <p><strong>Required field</strong></p>\n</form>`,
    rubricKeywords: ['POST', 'for=', 'id=', '</strong></p>'],
    explanation: 'Close inner tags before outer tags (LIFO), link <label for="id"> with input id, and use POST for sensitive registration data.'
  },
  {
    id: 'mx-html-2',
    format: 'matching',
    category: 'mid-html',
    moduleId: 'mid-5',
    examPart: 'midterm',
    difficulty: 'Easy',
    marks: 4,
    title: 'Match Semantic HTML5 Elements',
    prompt: 'Match each semantic HTML5 tag with its proper role.',
    pairs: [
      { prompt: '<nav>', match: 'Primary navigation links block' },
      { prompt: '<article>', match: 'Self-contained post or news item' },
      { prompt: '<aside>', match: 'Tangential sidebar or related links' },
      { prompt: '<main>', match: 'Dominant unique content of the document' }
    ],
    unusedDistractor: 'Generic unstyled inline text wrapper',
    explanation: 'Semantic landmarks communicate document structure to screen readers and search engines.'
  },
  {
    id: 'mx-html-3',
    format: 'multi-select',
    category: 'mid-html',
    moduleId: 'mid-5',
    examPart: 'midterm',
    difficulty: 'Easy',
    marks: 2,
    title: 'Inline Elements Identification',
    prompt: 'Select ALL THREE elements that are inline by default in HTML.',
    options: ['<div>', '<span>', '<p>', '<a>', '<strong>', '<section>'],
    correctIndices: [1, 3, 4],
    explanation: '<span>, <a>, and <strong> flow inline without starting new lines; <div>, <p>, and <section> are block elements.'
  },
  {
    id: 'mx-html-4',
    format: 'fill-blank',
    category: 'mid-html',
    moduleId: 'mid-5',
    examPart: 'midterm',
    difficulty: 'Easy',
    marks: 2,
    title: 'HTML Table Merging & Media',
    prompt: 'Use ____="3" to merge a table cell horizontally across 3 columns, and add the ____ attribute so an HTML5 <video> shows play/pause buttons.',
    blankLabels: ['Horizontal cell merge attribute', 'Media playback UI attribute'],
    acceptedBlanks: [['colspan'], ['controls']],
    explanation: 'colspan merges columns (rowspan merges rows); controls displays native browser video/audio UI.'
  },
  {
    id: 'mx-html-5',
    format: 'complete-code',
    category: 'mid-html',
    moduleId: 'mid-5',
    examPart: 'midterm',
    difficulty: 'Easy',
    marks: 2,
    title: 'Safe External Link',
    prompt: 'Complete the anchor tag so it opens in a new tab safely without exposing window.opener.',
    code: `<a href="https://example.edu" target="___" rel="___">Visit Portal</a>`,
    blankLabels: ['target value', 'rel security attribute'],
    acceptedBlanks: [
      ['_blank'],
      ['noopener noreferrer', 'noopener', 'noreferrer noopener']
    ],
    explanation: 'Always pair target="_blank" with rel="noopener noreferrer" for tab safety and privacy.'
  },
  {
    id: 'mx-html-6',
    format: 'true-false',
    category: 'mid-html',
    moduleId: 'mid-5',
    examPart: 'midterm',
    difficulty: 'Easy',
    marks: 1,
    title: 'Radio Button Grouping',
    prompt: 'For two <input type="radio"> buttons to be mutually exclusive, they must share the exact same id attribute.',
    options: ['True', 'False'],
    correctIndex: 1,
    explanation: 'False. Radio buttons must share the same name attribute—id attributes must always remain unique!'
  },

  // ---- MIDTERM M6: CSS ----
  {
    id: 'mx-css-1',
    format: 'calculation',
    category: 'mid-css',
    moduleId: 'mid-6',
    examPart: 'midterm',
    difficulty: 'Medium',
    marks: 3,
    title: 'CSS Grid Track Width Calculation',
    prompt: 'A grid container is 500px wide with grid-template-columns: 1fr 2fr 1fr and gap: 10px (no padding/border). Compute the exact pixel width of the middle (2fr) column.',
    code: `.grid {\n  display: grid;\n  width: 500px;\n  grid-template-columns: 1fr 2fr 1fr;\n  gap: 10px;\n}`,
    expectedOutput: '240',
    acceptedAnswers: ['240', '240px'],
    stepByStep: [
      '3 columns have 2 gaps between them: 2 × 10px = 20px.',
      'Free space for tracks: 500 - 20 = 480px.',
      'Total fr units: 1 + 2 + 1 = 4fr -> 1fr = 120px.',
      'Middle 2fr column = 2 × 120 = 240px.'
    ],
    explanation: 'Subtract all column gaps first, then divide remaining space proportionally by fr units.'
  },
  {
    id: 'mx-css-2',
    format: 'calculation',
    category: 'mid-css',
    moduleId: 'mid-6',
    examPart: 'midterm',
    difficulty: 'Easy',
    marks: 2,
    title: 'CSS Margin Collapse Calculation',
    prompt: 'Two stacked block paragraphs have margin-bottom: 28px on the first and margin-top: 16px on the second. What is the vertical space (in px) between them?',
    expectedOutput: '28',
    acceptedAnswers: ['28', '28px'],
    stepByStep: ['Adjacent vertical block margins collapse to max(28px, 16px) = 28px.'],
    explanation: 'In normal block flow, adjacent vertical margins collapse into the larger single value (not summed).'
  },
  {
    id: 'mx-css-3',
    format: 'calculation',
    category: 'mid-css',
    moduleId: 'mid-6',
    examPart: 'midterm',
    difficulty: 'Medium',
    marks: 2,
    title: 'rem vs em Font Size Math',
    prompt: 'If html { font-size: 16px } and .parent { font-size: 20px }, what is the difference in px between 1.5em and 1.5rem inside .parent?',
    expectedOutput: '6',
    acceptedAnswers: ['6', '6px'],
    stepByStep: ['1.5em inside .parent = 20 × 1.5 = 30px.', '1.5rem = 16 × 1.5 = 24px.', 'Difference = 30 - 24 = 6px.'],
    explanation: 'rem always references the root <html> font size; em scales against the parent/current font size.'
  },
  {
    id: 'mx-css-4',
    format: 'short-diff',
    category: 'mid-css',
    moduleId: 'mid-6',
    examPart: 'midterm',
    difficulty: 'Easy',
    marks: 2,
    title: 'display: none vs visibility: hidden',
    prompt: 'In one sentence, distinguish display: none from visibility: hidden.',
    rubricKeywords: ['space', 'layout', 'remove', 'preserve', 'keep'],
    referenceAnswer:
      'display: none hides the element and removes its space from layout flow, whereas visibility: hidden makes it invisible while preserving its occupied layout space.',
    explanation: 'A classic midterm distinction directly testing layout flow behavior.'
  },
  {
    id: 'mx-css-5',
    format: 'mcq',
    category: 'mid-css',
    moduleId: 'mid-6',
    examPart: 'midterm',
    difficulty: 'Medium',
    marks: 2,
    title: 'Flexbox Column Axis Trap',
    prompt: 'A flex container uses flex-direction: column. Which property centers its child items horizontally?',
    options: ['justify-content: center', 'align-items: center', 'float: center', 'vertical-align: middle'],
    correctIndex: 1,
    explanation: 'flex-direction: column flips the main axis to vertical, so the cross axis (controlled by align-items) becomes horizontal.'
  },
  {
    id: 'mx-css-6',
    format: 'debug-rewrite',
    category: 'mid-css',
    moduleId: 'mid-6',
    examPart: 'midterm',
    difficulty: 'Medium',
    marks: 3,
    title: 'Fix Corner Badge Positioning',
    prompt: 'The .badge escapes to the top-right corner of the whole page instead of sitting inside .card. Rewrite the CSS to anchor it inside .card.',
    buggyCode: `.card { width: 260px; }\n.badge { position: absolute; top: 8px; right: 8px; }`,
    correctedCode: `.card { width: 260px; position: relative; }\n.badge { position: absolute; top: 8px; right: 8px; }`,
    rubricKeywords: ['position: relative', '.card'],
    explanation: 'An absolutely positioned element anchors to the nearest non-static ancestor. Adding position: relative on .card traps .badge inside it.'
  },
  {
    id: 'mx-css-7',
    format: 'matching',
    category: 'mid-css',
    moduleId: 'mid-6',
    examPart: 'midterm',
    difficulty: 'Medium',
    marks: 4,
    title: 'Match CSS Position Values',
    prompt: 'Match each position property value with its layout behavior.',
    pairs: [
      { prompt: 'static', match: 'Default normal flow; ignores top/left' },
      { prompt: 'relative', match: 'Offsets from itself while reserving original space' },
      { prompt: 'absolute', match: 'Positioned relative to nearest non-static ancestor' },
      { prompt: 'fixed', match: 'Locked to browser viewport while scrolling' }
    ],
    unusedDistractor: 'Automatically creates 3 equal grid columns',
    explanation: 'Only relative, absolute, fixed, and sticky establish positioned behavior respecting top/right/bottom/left.'
  },
  {
    id: 'mx-css-8',
    format: 'fill-blank',
    category: 'mid-css',
    moduleId: 'mid-6',
    examPart: 'midterm',
    difficulty: 'Easy',
    marks: 2,
    title: 'Box-Sizing & Border Requirement',
    prompt: 'Use box-sizing: ____ so padding and border stay inside declared width, and remember border-____ is mandatory for any border to render.',
    blankLabels: ['box-sizing value', 'Mandatory border property suffix'],
    acceptedBlanks: [['border-box'], ['style']],
    explanation: 'border-box prevents unexpected overflow when adding padding/border; default border-style is none.'
  }
];
