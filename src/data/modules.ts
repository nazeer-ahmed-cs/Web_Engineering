import { CourseModule, Topic } from '../types/course';
import { module1Topics } from './module1';
import { module2Topics } from './module2';
import { module3Topics } from './module3';
import { module4Topics } from './module4';
import { module5Topics } from './module5';
import { module6Topics } from './module6';

export const courseModules: CourseModule[] = [
  {
    id: 'mod-1',
    number: 1,
    title: 'JavaScript Fundamentals',
    shortTitle: 'JS Fundamentals',
    description: 'Variables, types, conversion, arrays, objects, operators, branching, loops, scope, and functions.',
    accentColor: '#4f46e5',
    topicsCount: module1Topics.length
  },
  {
    id: 'mod-2',
    number: 2,
    title: 'Advanced JavaScript',
    shortTitle: 'Advanced JS',
    description: 'Errors, exception handling, higher-order functions, closures, iterators, and all 9 array methods.',
    accentColor: '#7c3aed',
    topicsCount: module2Topics.length
  },
  {
    id: 'mod-3',
    number: 3,
    title: 'Document Object Model (DOM)',
    shortTitle: 'DOM',
    description: 'Console functions, element selectors, Node vs Element, traversing, creating, adding, and removing nodes.',
    accentColor: '#2563eb',
    topicsCount: module3Topics.length
  },
  {
    id: 'mod-4',
    number: 4,
    title: 'JavaScript Events',
    shortTitle: 'Events',
    description: 'Listeners, DOMContentLoaded, Event object, target, delegation, LocalStorage, cookies, bubbling & capturing.',
    accentColor: '#6d28d9',
    topicsCount: module4Topics.length
  },
  {
    id: 'mod-5',
    number: 5,
    title: 'Web Working',
    shortTitle: 'Web Working',
    description: 'HTTP request/response cycle, REST principles, JSON parsing, XMLHttpRequest, and modern Fetch API.',
    accentColor: '#3730a3',
    topicsCount: module5Topics.length
  },
  {
    id: 'mod-6',
    number: 6,
    title: 'ES6 Features',
    shortTitle: 'ES6 Features',
    description: 'Template literals, arrow functions, classes, modules, destructuring, defaults, rest/spread, and Promises.',
    accentColor: '#5b21b6',
    topicsCount: module6Topics.length
  }
];

export const allTopics: Topic[] = [
  ...module1Topics,
  ...module2Topics,
  ...module3Topics,
  ...module4Topics,
  ...module5Topics,
  ...module6Topics
];

export const topicsByModule: Record<string, Topic[]> = {
  'mod-1': module1Topics,
  'mod-2': module2Topics,
  'mod-3': module3Topics,
  'mod-4': module4Topics,
  'mod-5': module5Topics,
  'mod-6': module6Topics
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
