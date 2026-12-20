import {
  FinalCategoryMeta,
  FinalExamQuestion,
  FinalFormatMeta,
  FinalQuestionFormat,
  FinalSyllabusCategory
} from '../types/course';
import { finalExamBankPart1 } from './finalExamBankPart1';
import { finalExamBankPart2 } from './finalExamBankPart2';
import { midtermExamBank } from './midtermExamBank';

export const postMidtermExamBank: FinalExamQuestion[] = [
  ...finalExamBankPart1,
  ...finalExamBankPart2
].map(q => ({ ...q, examPart: 'post-midterm' as const }));

export { midtermExamBank };

/** Combined bank: 28 Midterm (~30% share) + 69 Post-Midterm (~70% share) */
export const finalExamBank: FinalExamQuestion[] = [
  ...postMidtermExamBank,
  ...midtermExamBank
];

export const FINAL_FORMAT_META: FinalFormatMeta[] = [
  { id: 'mcq', label: 'Single-Choice MCQ', shortLabel: 'MCQ', description: 'Choose the single best answer from four realistic options.', defaultMarks: 2 },
  { id: 'fill-blank', label: 'Fill in the Blanks', shortLabel: 'Blanks', description: 'Type exact method names, keywords, or attributes.', defaultMarks: 2 },
  { id: 'matching', label: 'Matching Questions', shortLabel: 'Matching', description: 'Pair expressions, status codes, or methods with exact meanings.', defaultMarks: 4 },
  { id: 'short-diff', label: 'Short Conceptual Differences', shortLabel: '1-Line Diff', description: 'Write concise one-sentence contrasts checked against rubric keywords.', defaultMarks: 2 },
  { id: 'output', label: 'Code Output Prediction', shortLabel: 'Output', description: 'Trace JavaScript execution and predict the exact console output.', defaultMarks: 3 },
  { id: 'complete-code', label: 'Complete Missing Code', shortLabel: 'Complete', description: 'Fill missing lines/expressions inside real code snippets.', defaultMarks: 3 },
  { id: 'arrange-code', label: 'Arrange Code in Order', shortLabel: 'Order Code', description: 'Reorder shuffled statements (ignoring distractors when present).', defaultMarks: 3 },
  { id: 'debug-rewrite', label: 'Debug & Rewrite Code', shortLabel: 'Debug', description: 'Identify logical/syntax bugs and rewrite clean working code.', defaultMarks: 3 },
  { id: 'flow-diagram', label: 'Draw & Explain Flow Diagrams', shortLabel: 'Flow Diagram', description: 'Arrange live SVG workflow nodes or sketch freely on canvas.', defaultMarks: 5 },
  { id: 'compare', label: 'Compare Technologies', shortLabel: 'Compare', description: 'Complete side-by-side comparison matrices using a word bank.', defaultMarks: 4 },
  { id: 'scenario', label: 'Scenario-Based Practical', shortLabel: 'Scenario', description: 'Pick the cleanest engineering decision for realistic app scenarios.', defaultMarks: 3 },
  { id: 'programming', label: 'Programming Questions', shortLabel: 'Coding', description: 'Write full JavaScript functions graded against rubric & solution.', defaultMarks: 5 },
  { id: 'calculation', label: 'CSS / Logical Calculations', shortLabel: 'Calc', description: 'Box model, specificity, flexbox, grid, loop math, and expiry calculations.', defaultMarks: 3 },
  { id: 'true-false', label: 'True / False', shortLabel: 'T/F', description: 'Verify subtle conceptual distinctions across the final syllabus.', defaultMarks: 1 },
  { id: 'multi-select', label: 'Multiple-Select', shortLabel: 'Multi-Select', description: 'Select all correct options where more than one applies.', defaultMarks: 2 }
];

export const FINAL_SYLLABUS_CATEGORIES: FinalCategoryMeta[] = [
  // Post-Midterm (~70% Confirmed Share)
  { id: 'js-fundamentals', label: 'JavaScript Fundamentals', shortLabel: 'JS Fundamentals', moduleId: 'mod-1', examPart: 'post-midterm' },
  { id: 'vars-types-ops-loops', label: 'Variables, Types, Operators, Conditions & Loops', shortLabel: 'Vars & Loops', moduleId: 'mod-1', examPart: 'post-midterm' },
  { id: 'functions-closures-hof', label: 'Functions, Scope, Closures & HOFs', shortLabel: 'Closures & HOF', moduleId: 'mod-2', examPart: 'post-midterm' },
  { id: 'array-methods', label: 'Array Methods & Output Prediction', shortLabel: 'Array Methods', moduleId: 'mod-2', examPart: 'post-midterm' },
  { id: 'dom-manipulation', label: 'DOM Selection, Traversal & Manipulation', shortLabel: 'DOM', moduleId: 'mod-3', examPart: 'post-midterm' },
  { id: 'events-propagation', label: 'Browser Events & Propagation', shortLabel: 'Events', moduleId: 'mod-4', examPart: 'post-midterm' },
  { id: 'storage-cookies', label: 'LocalStorage & Cookies', shortLabel: 'Storage & Cookies', moduleId: 'mod-4', examPart: 'post-midterm' },
  { id: 'http-rest', label: 'Request / Response Cycle & REST', shortLabel: 'HTTP & REST', moduleId: 'mod-5', examPart: 'post-midterm' },
  { id: 'json', label: 'JSON', shortLabel: 'JSON', moduleId: 'mod-5', examPart: 'post-midterm' },
  { id: 'xhr-fetch', label: 'XMLHttpRequest & Fetch API', shortLabel: 'XHR & Fetch', moduleId: 'mod-5', examPart: 'post-midterm' },
  { id: 'promises-async', label: 'Promises & Asynchronous JS', shortLabel: 'Promises & Async', moduleId: 'mod-6', examPart: 'post-midterm' },
  { id: 'es6-features', label: 'ES6: Destructuring, Spread/Rest, Modules & Iterators', shortLabel: 'ES6 Features', moduleId: 'mod-6', examPart: 'post-midterm' },
  // Midterm (~30% Confirmed Share)
  { id: 'mid-intro-web', label: 'Mid: Intro to Web Engineering & HTTP/IP', shortLabel: 'Mid: Intro Web', moduleId: 'mid-1', examPart: 'midterm' },
  { id: 'mid-dns-comm', label: 'Mid: Domain Names & Communication', shortLabel: 'Mid: DNS & Comm', moduleId: 'mid-2', examPart: 'midterm' },
  { id: 'mid-web-categories', label: 'Mid: Categories of Web Applications', shortLabel: 'Mid: Categories', moduleId: 'mid-3', examPart: 'midterm' },
  { id: 'mid-web-arch', label: 'Mid: Web Application Architecture', shortLabel: 'Mid: Architecture', moduleId: 'mid-4', examPart: 'midterm' },
  { id: 'mid-html', label: 'Mid: HTML5 Fundamentals', shortLabel: 'Mid: HTML', moduleId: 'mid-5', examPart: 'midterm' },
  { id: 'mid-css', label: 'Mid: CSS3 Styling & Layout', shortLabel: 'Mid: CSS', moduleId: 'mid-6', examPart: 'midterm' }
];

export function getFormatMeta(format: FinalQuestionFormat): FinalFormatMeta {
  return FINAL_FORMAT_META.find(f => f.id === format) || FINAL_FORMAT_META[0];
}

export function getCategoryMeta(category: FinalSyllabusCategory): FinalCategoryMeta {
  return FINAL_SYLLABUS_CATEGORIES.find(c => c.id === category) || FINAL_SYLLABUS_CATEGORIES[0];
}

export const flowDiagramQuestions: FinalExamQuestion[] = finalExamBank.filter(
  q => q.format === 'flow-diagram'
);
