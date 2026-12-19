export type Difficulty = 'Easy' | 'Medium' | 'Hard';

export type QuestionCategory = 'Conceptual' | 'Code' | 'Output' | 'Error';

export type ViewMode =
  | 'dashboard'
  | 'modules'
  | 'topic'
  | 'js-playground'
  | 'dom-playground'
  | 'events-lab'
  | 'quiz'
  | 'output-predictor'
  | 'challenges'
  | 'flashcards'
  | 'mock-exam'
  | 'about';

export interface DefinitionItem {
  term: string;
  definition: string;
}

export interface ComparisonBlock {
  traditionalLabel: string;
  traditionalCode: string;
  modernLabel: string;
  modernCode: string;
  takeaway: string;
}

export interface ArrayMethodDetail {
  inputArray: string;
  stepByStep: string[];
  output: string;
  whenToUse: string;
  commonMistake: string;
  comparison: string;
}

export interface TopicQuizItem {
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}

export interface ExamQuestion {
  question: string;
  answer: string;
}

export interface Topic {
  id: string;
  moduleId: string;
  order: number;
  title: string;
  summary: string;
  estimatedMinutes: number;
  objectives: string[];
  explanation: string;
  analogy?: string;
  definitions: DefinitionItem[];
  syntax: string;
  codeExample: string;
  codeExplanation: string[];
  expectedOutput: string;
  realWorldExample: string;
  commonMistakes: string[];
  examQuestions: ExamQuestion[];
  quickRevision: string[];
  practiceQuiz: TopicQuizItem[];
  comparison?: ComparisonBlock;
  arrayMethodDetail?: ArrayMethodDetail;
  interactiveWidget?: 'request-response' | 'json-tester' | 'fetch-demo' | 'events-link' | 'dom-link';
}

export interface CourseModule {
  id: string;
  number: number;
  title: string;
  shortTitle: string;
  description: string;
  accentColor: string;
  topicsCount: number;
}

export interface QuizQuestion {
  id: string;
  moduleId: string;
  topicId?: string;
  difficulty: Difficulty;
  category: QuestionCategory;
  question: string;
  code?: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}

export interface OutputChallenge {
  id: string;
  moduleId: string;
  topic: string;
  difficulty: Difficulty;
  code: string;
  expectedOutput: string;
  acceptedAnswers?: string[];
  hint: string;
  explanation: string;
}

export interface CodingChallenge {
  id: string;
  title: string;
  moduleId: string;
  difficulty: Difficulty;
  problemStatement: string;
  requirements: string[];
  exampleInput: string;
  expectedOutput: string;
  starterCode: string;
  testScript: string;
  hints: string[];
  solution: string;
  explanation: string;
}

export interface Flashcard {
  id: string;
  moduleId: string;
  category: string;
  front: string;
  back: string;
  codeSnippet?: string;
}

export interface QuizResult {
  id: string;
  timestamp: number;
  label: string;
  moduleId: string;
  score: number;
  total: number;
  percentage: number;
}

export interface ExamAttempt {
  id: string;
  timestamp: number;
  durationMinutes: number;
  timeUsedSeconds: number;
  totalMarks: number;
  obtainedMarks: number;
  percentage: number;
  correctCount: number;
  incorrectCount: number;
  unansweredCount: number;
  weakModules: { moduleId: string; moduleTitle: string; accuracy: number }[];
  recommendedTopicIds: string[];
}

export interface ActivityItem {
  id: string;
  timestamp: number;
  type: 'topic' | 'quiz' | 'challenge' | 'exam' | 'output' | 'flashcard';
  title: string;
  detail: string;
  targetView?: ViewMode;
  targetId?: string;
}

export interface ProgressState {
  completedTopicIds: string[];
  lastVisitedTopicId: string | null;
  quizResults: QuizResult[];
  completedChallengeIds: string[];
  solvedOutputIds: string[];
  flashcardStatus: Record<string, 'known' | 'review'>;
  examHistory: ExamAttempt[];
  recentActivity: ActivityItem[];
  theme: 'light' | 'dark';
}
