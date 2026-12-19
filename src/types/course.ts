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
  | 'sir-quiz'
  | 'visual-labs'
  | 'revision'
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

export interface QuestionStat {
  questionId: string;
  source: 'quiz' | 'sir-quiz' | 'topic';
  moduleId: string;
  topicId?: string;
  attempts: number;
  correct: number;
  wrong: number;
  consecutiveCorrect: number;
  mastered: boolean;
  lastAttemptAt: number;
  lastWrongAt?: number;
}

export interface DailyWorkflowState {
  date: string;
  topicDone: boolean;
  reviewDone: boolean;
  quizDone: boolean;
  challengeDone: boolean;
  missedDone: boolean;
}

export interface BadgeItem {
  id: string;
  title: string;
  description: string;
  unlocked: boolean;
  progressText: string;
}

export interface FlowNode {
  id: string;
  label: string;
  sublabel?: string;
  x: number;
  y: number;
  width?: number;
  height?: number;
  stepIndex: number;
  color: 'indigo' | 'violet' | 'sky' | 'emerald' | 'amber' | 'rose' | 'slate';
  title: string;
  explanation: string;
  codeExample?: string;
  analogy?: string;
}

export interface FlowEdge {
  id: string;
  from: string;
  to: string;
  label?: string;
  curved?: 'up' | 'down' | 'loop-bottom';
  activeAtStep?: number;
}

export type FlowCategory = 'JavaScript' | 'DOM' | 'Web Working' | 'Storage & Cookies';

export interface FlowDiagramData {
  id: string;
  title: string;
  category: FlowCategory;
  moduleId: string;
  description: string;
  analogy?: string;
  viewBoxWidth: number;
  viewBoxHeight: number;
  nodes: FlowNode[];
  edges: FlowEdge[];
  stepOrder: string[];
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
  xp: number;
  streakDays: number;
  lastStudyDate: string | null;
  studyDates: string[];
  weeklyActivity: Record<string, number>;
  questionStats: Record<string, QuestionStat>;
  dailyWorkflow: DailyWorkflowState;
}

export type SirQuestionType =
  | 'mcq'
  | 'multi-select'
  | 'true-false'
  | 'drag-order'
  | 'matching'
  | 'output'
  | 'debug'
  | 'scenario';

export interface MatchingPair {
  expression: string;
  description: string;
}

export interface SimilarPractice {
  prompt: string;
  answer: string;
}

export interface SirQuestion {
  id: string;
  moduleId: string;
  topicId: string;
  type: SirQuestionType;
  difficulty: Difficulty;
  marks: number;
  concept: string;
  prompt: string;
  code?: string;
  htmlCode?: string;
  sourcePage?: string;
  croppedNote?: string;
  requiredOrderCount?: number;
  unusedItemNote?: string;
  // For mcq, true-false, debug, scenario (single-choice)
  options?: string[];
  correctIndex?: number;
  // For multi-select
  correctIndices?: number[];
  // For drag-order (items in CORRECT order; UI shuffles them)
  orderedLines?: string[];
  // For matching
  pairs?: MatchingPair[];
  // For output prediction
  expectedOutput?: string;
  acceptedOutputs?: string[];
  // Rich teacher-grade feedback breakdown
  correctAnswerLabel: string;
  whyCorrect: string;
  whyOthersWrong: string;
  detailedExplanation: string;
  similarQuestion: SimilarPractice;
}

