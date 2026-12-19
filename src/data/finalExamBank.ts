import {
  FinalCategoryMeta,
  FinalExamQuestion,
  FinalFormatMeta,
  FinalQuestionFormat,
  FinalSyllabusCategory
} from '../types/course';
import { finalExamBankPart1 } from './finalExamBankPart1';
import { finalExamBankPart2 } from './finalExamBankPart2';

export const finalExamBank: FinalExamQuestion[] = [
  ...finalExamBankPart1,
  ...finalExamBankPart2
];

export const FINAL_FORMAT_META: FinalFormatMeta[] = [
  {
    id: 'mcq',
    label: 'Single-Choice MCQ',
    shortLabel: 'MCQ',
    description: 'Choose the single best answer from four realistic options.',
    defaultMarks: 2
  },
  {
    id: 'fill-blank',
    label: 'Fill in the Blanks',
    shortLabel: 'Blanks',
    description: 'Type exact method names, keywords, or attributes.',
    defaultMarks: 2
  },
  {
    id: 'matching',
    label: 'Matching Questions',
    shortLabel: 'Matching',
    description: 'Pair expressions, status codes, or methods with exact meanings.',
    defaultMarks: 4
  },
  {
    id: 'short-diff',
    label: 'Short Conceptual Differences',
    shortLabel: '1-Line Diff',
    description: 'Write concise one-sentence contrasts checked against rubric keywords.',
    defaultMarks: 2
  },
  {
    id: 'output',
    label: 'Code Output Prediction',
    shortLabel: 'Output',
    description: 'Trace JavaScript execution and predict the exact console output.',
    defaultMarks: 3
  },
  {
    id: 'complete-code',
    label: 'Complete Missing Code',
    shortLabel: 'Complete',
    description: 'Fill missing lines/expressions inside real code snippets.',
    defaultMarks: 3
  },
  {
    id: 'arrange-code',
    label: 'Arrange Code in Order',
    shortLabel: 'Order Code',
    description: 'Reorder shuffled statements (ignoring distractors when present).',
    defaultMarks: 3
  },
  {
    id: 'debug-rewrite',
    label: 'Debug & Rewrite Code',
    shortLabel: 'Debug',
    description: 'Identify logical/syntax bugs and rewrite clean working code.',
    defaultMarks: 3
  },
  {
    id: 'flow-diagram',
    label: 'Draw & Explain Flow Diagrams',
    shortLabel: 'Flow Diagram',
    description: 'Arrange live SVG workflow nodes or sketch freely on canvas.',
    defaultMarks: 5
  },
  {
    id: 'compare',
    label: 'Compare Technologies',
    shortLabel: 'Compare',
    description: 'Complete side-by-side comparison matrices using a word bank.',
    defaultMarks: 4
  },
  {
    id: 'scenario',
    label: 'Scenario-Based Practical',
    shortLabel: 'Scenario',
    description: 'Pick the cleanest engineering decision for realistic app scenarios.',
    defaultMarks: 3
  },
  {
    id: 'programming',
    label: 'Programming Questions',
    shortLabel: 'Coding',
    description: 'Write full JavaScript functions graded against rubric & solution.',
    defaultMarks: 5
  },
  {
    id: 'calculation',
    label: 'CSS / Logical Calculations',
    shortLabel: 'Calc',
    description: 'Box model, specificity, flexbox, loop math, and expiry calculations.',
    defaultMarks: 3
  },
  {
    id: 'true-false',
    label: 'True / False',
    shortLabel: 'T/F',
    description: 'Verify subtle conceptual distinctions across the final syllabus.',
    defaultMarks: 1
  },
  {
    id: 'multi-select',
    label: 'Multiple-Select',
    shortLabel: 'Multi-Select',
    description: 'Select all correct options where more than one applies.',
    defaultMarks: 2
  }
];

export const FINAL_SYLLABUS_CATEGORIES: FinalCategoryMeta[] = [
  { id: 'js-fundamentals', label: 'JavaScript Fundamentals', shortLabel: 'JS Fundamentals', moduleId: 'mod-1' },
  { id: 'vars-types-ops-loops', label: 'Variables, Types, Operators, Conditions & Loops', shortLabel: 'Vars & Loops', moduleId: 'mod-1' },
  { id: 'functions-closures-hof', label: 'Functions, Scope, Closures & HOFs', shortLabel: 'Closures & HOF', moduleId: 'mod-2' },
  { id: 'array-methods', label: 'Array Methods & Output Prediction', shortLabel: 'Array Methods', moduleId: 'mod-2' },
  { id: 'dom-manipulation', label: 'DOM Selection, Traversal & Manipulation', shortLabel: 'DOM', moduleId: 'mod-3' },
  { id: 'events-propagation', label: 'Browser Events & Propagation', shortLabel: 'Events', moduleId: 'mod-4' },
  { id: 'storage-cookies', label: 'LocalStorage & Cookies', shortLabel: 'Storage & Cookies', moduleId: 'mod-4' },
  { id: 'http-rest', label: 'Request / Response Cycle & REST', shortLabel: 'HTTP & REST', moduleId: 'mod-5' },
  { id: 'json', label: 'JSON', shortLabel: 'JSON', moduleId: 'mod-5' },
  { id: 'xhr-fetch', label: 'XMLHttpRequest & Fetch API', shortLabel: 'XHR & Fetch', moduleId: 'mod-5' },
  { id: 'promises-async', label: 'Promises & Asynchronous JS', shortLabel: 'Promises & Async', moduleId: 'mod-6' },
  { id: 'es6-features', label: 'ES6: Destructuring, Spread/Rest, Modules & Iterators', shortLabel: 'ES6 Features', moduleId: 'mod-6' }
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
