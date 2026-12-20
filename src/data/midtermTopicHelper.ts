import { Topic } from '../types/course';

export interface CompactMidtermSpec {
  id: string;
  moduleId: string;
  order: number;
  title: string;
  summary: string;
  minutes?: number;
  explanation: string;
  analogy?: string;
  keyTerm: string;
  keyDef: string;
  syntax: string;
  code: string;
  output: string;
  realWorld: string;
  mistake: string;
  examQ: string;
  examA: string;
  mcqQ: string;
  mcqOptions: [string, string, string, string];
  mcqCorrect: number;
  mcqWhy: string;
}

export function buildMidtermTopic(s: CompactMidtermSpec): Topic {
  return {
    id: s.id,
    moduleId: s.moduleId,
    order: s.order,
    title: s.title,
    summary: s.summary,
    estimatedMinutes: s.minutes ?? 4,
    objectives: [
      `Define and explain ${s.title} clearly in exam answers.`,
      `Recognize common ${s.title} patterns, rules, and pitfalls.`,
      `Apply ${s.title} in practical web engineering scenarios.`
    ],
    explanation: s.explanation,
    analogy: s.analogy,
    definitions: [{ term: s.keyTerm, definition: s.keyDef }],
    syntax: s.syntax,
    codeExample: s.code,
    codeExplanation: [s.summary, `Key rule: ${s.keyDef}`],
    expectedOutput: s.output,
    realWorldExample: s.realWorld,
    commonMistakes: [s.mistake],
    examQuestions: [{ question: s.examQ, answer: s.examA }],
    quickRevision: [s.summary, `${s.keyTerm}: ${s.keyDef}`, `Watch out: ${s.mistake}`],
    practiceQuiz: [
      {
        question: s.mcqQ,
        options: s.mcqOptions,
        correctIndex: s.mcqCorrect,
        explanation: s.mcqWhy
      }
    ]
  };
}
