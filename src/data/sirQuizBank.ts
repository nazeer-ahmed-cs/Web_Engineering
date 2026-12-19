import { SirQuestion } from '../types/course';
import { sirQuizPart1 } from './sirQuizPart1';
import { sirQuizPart2 } from './sirQuizPart2';

export const sirQuizBank: SirQuestion[] = [...sirQuizPart1, ...sirQuizPart2];

export const sirQuestionTypeLabels: Record<SirQuestion['type'], string> = {
  mcq: 'Single-Choice MCQ',
  'multi-select': 'Multiple-Select',
  'true-false': 'True / False',
  'drag-order': 'Drag-and-Drop Order',
  matching: 'Matching',
  output: 'Output Prediction',
  debug: 'Find the Error',
  scenario: 'Practical Scenario'
};
