import { CourseModule, Topic } from '../types/course';
import { module1Topics } from './module1';
import { module2Topics } from './module2';
import { module3Topics } from './module3';
import { module4Topics } from './module4';
import { module5Topics } from './module5';
import { module6Topics } from './module6';
import {
  midtermMod1Topics,
  midtermMod2Topics,
  midtermMod3Topics,
  midtermMod4Topics
} from './midtermModulesPart1';
import { midtermHtmlTopics } from './midtermHtml';
import { midtermCssTopics } from './midtermCss';

/** Post-Midterm Syllabus Modules (~70% of Final Exam — Higher Priority) */
export const postMidtermModules: CourseModule[] = [
  {
    id: 'mod-1',
    number: 1,
    title: 'JavaScript Fundamentals',
    shortTitle: 'JS Fundamentals',
    description: 'Variables, types, conversion, arrays, objects, operators, branching, loops, scope, and functions.',
    accentColor: '#4f46e5',
    topicsCount: module1Topics.length,
    examPart: 'post-midterm',
    examWeightPct: 70
  },
  {
    id: 'mod-2',
    number: 2,
    title: 'Advanced JavaScript',
    shortTitle: 'Advanced JS',
    description: 'Errors, exception handling, higher-order functions, closures, iterators, and all 9 array methods.',
    accentColor: '#7c3aed',
    topicsCount: module2Topics.length,
    examPart: 'post-midterm',
    examWeightPct: 70
  },
  {
    id: 'mod-3',
    number: 3,
    title: 'Document Object Model (DOM)',
    shortTitle: 'DOM',
    description: 'Console functions, element selectors, Node vs Element, traversing, creating, adding, and removing nodes.',
    accentColor: '#2563eb',
    topicsCount: module3Topics.length,
    examPart: 'post-midterm',
    examWeightPct: 70
  },
  {
    id: 'mod-4',
    number: 4,
    title: 'JavaScript Events & Storage',
    shortTitle: 'Events & Storage',
    description: 'Listeners, DOMContentLoaded, Event object, target, delegation, LocalStorage, cookies, bubbling & capturing.',
    accentColor: '#6d28d9',
    topicsCount: module4Topics.length,
    examPart: 'post-midterm',
    examWeightPct: 70
  },
  {
    id: 'mod-5',
    number: 5,
    title: 'Web Working',
    shortTitle: 'Web Working',
    description: 'HTTP request/response cycle, REST principles, JSON parsing, XMLHttpRequest, and modern Fetch API.',
    accentColor: '#3730a3',
    topicsCount: module5Topics.length,
    examPart: 'post-midterm',
    examWeightPct: 70
  },
  {
    id: 'mod-6',
    number: 6,
    title: 'ES6+ & Promises',
    shortTitle: 'ES6+ & Promises',
    description: 'Template literals, arrow functions, classes, modules, destructuring, defaults, rest/spread, callbacks & Promises.',
    accentColor: '#5b21b6',
    topicsCount: module6Topics.length,
    examPart: 'post-midterm',
    examWeightPct: 70
  }
];

/** Midterm Syllabus Modules (~30% of Final Exam — Review Coverage) */
export const midtermModules: CourseModule[] = [
  {
    id: 'mid-1',
    number: 1,
    title: 'Introduction to Web Engineering',
    shortTitle: 'Intro to Web',
    description: 'Internet, WWW, browsers, servers, URLs, hypertext, HTTP, IP addresses, IPv4 vs IPv6, Website vs Web App.',
    accentColor: '#0284c7',
    topicsCount: midtermMod1Topics.length,
    examPart: 'midterm',
    examWeightPct: 30
  },
  {
    id: 'mid-2',
    number: 2,
    title: 'Domain Names & Communication',
    shortTitle: 'DNS & Comm',
    description: 'Domain name structure, how DNS resolution works, and the end-to-end Web Request–Response Cycle.',
    accentColor: '#0891b2',
    topicsCount: midtermMod2Topics.length,
    examPart: 'midterm',
    examWeightPct: 30
  },
  {
    id: 'mid-3',
    number: 3,
    title: 'Categories of Web Applications',
    shortTitle: 'Web Categories',
    description: 'Document-centric, Interactive, Transactional, Workflow, Collaborative, Portal, Ubiquitous, Knowledge-based.',
    accentColor: '#0d9488',
    topicsCount: midtermMod3Topics.length,
    examPart: 'midterm',
    examWeightPct: 30
  },
  {
    id: 'mid-4',
    number: 4,
    title: 'Web Application Architecture',
    shortTitle: 'Architecture',
    description: 'Single-tier, Client–server (Two-tier), and Three-tier layered architecture.',
    accentColor: '#059669',
    topicsCount: midtermMod4Topics.length,
    examPart: 'midterm',
    examWeightPct: 30
  },
  {
    id: 'mid-5',
    number: 5,
    title: 'HTML5 Fundamentals',
    shortTitle: 'HTML',
    description: 'Document skeleton, nesting, head/scripts, semantic layout, media, navbars, headings, tables, links, forms, inline vs block.',
    accentColor: '#ea580c',
    topicsCount: midtermHtmlTopics.length,
    examPart: 'midterm',
    examWeightPct: 30
  },
  {
    id: 'mid-6',
    number: 6,
    title: 'CSS3 Styling & Layout',
    shortTitle: 'CSS',
    description: 'Cascade, selectors, classes/IDs, specificity, sizing, units, colors, padding/margin/borders, box model, visibility, float, position, pseudo-classes, Grid & Flexbox.',
    accentColor: '#d97706',
    topicsCount: midtermCssTopics.length,
    examPart: 'midterm',
    examWeightPct: 30
  }
];

/** All 12 modules across the confirmed 70% Post-Midterm + 30% Midterm syllabus */
export const courseModules: CourseModule[] = [
  ...postMidtermModules,
  ...midtermModules
];

export const postMidtermTopics: Topic[] = [
  ...module1Topics,
  ...module2Topics,
  ...module3Topics,
  ...module4Topics,
  ...module5Topics,
  ...module6Topics
];

export const midtermTopics: Topic[] = [
  ...midtermMod1Topics,
  ...midtermMod2Topics,
  ...midtermMod3Topics,
  ...midtermMod4Topics,
  ...midtermHtmlTopics,
  ...midtermCssTopics
];

export const allTopics: Topic[] = [
  ...postMidtermTopics,
  ...midtermTopics
];

export const topicsByModule: Record<string, Topic[]> = {
  'mod-1': module1Topics,
  'mod-2': module2Topics,
  'mod-3': module3Topics,
  'mod-4': module4Topics,
  'mod-5': module5Topics,
  'mod-6': module6Topics,
  'mid-1': midtermMod1Topics,
  'mid-2': midtermMod2Topics,
  'mid-3': midtermMod3Topics,
  'mid-4': midtermMod4Topics,
  'mid-5': midtermHtmlTopics,
  'mid-6': midtermCssTopics
};

export function getTopicById(id: string): Topic | undefined {
  return allTopics.find(t => t.id === id);
}

export function getModuleById(id: string): CourseModule | undefined {
  return courseModules.find(m => m.id === id);
}

export function getAdjacentTopics(topicId: string): { prev: Topic | null; next: Topic | null } {
  const idx = allTopics.findIndex(t => t.id === topicId);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? allTopics[idx - 1] : null,
    next: idx < allTopics.length - 1 ? allTopics[idx + 1] : null
  };
}
