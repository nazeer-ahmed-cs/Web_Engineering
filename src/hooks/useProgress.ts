import { useState, useEffect, useCallback, useMemo } from 'react';
import {
  ActivityItem,
  BadgeItem,
  DailyWorkflowState,
  ExamAttempt,
  ProgressState,
  QuestionStat,
  QuizResult,
  ViewMode
} from '../types/course';
import { allTopics, courseModules } from '../data/modules';
import { codingChallenges } from '../data/codingChallenges';
import { outputChallenges } from '../data/outputChallenges';
import { flashcards } from '../data/flashcards';

const STORAGE_KEY = 'web-eng-mastery-csc352-v1';

export function getTodayKey(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getYesterdayKey(): string {
  const dt = new Date();
  dt.setDate(dt.getDate() - 1);
  return getTodayKey(dt);
}

function makeDefaultDaily(date = getTodayKey()): DailyWorkflowState {
  return {
    date,
    topicDone: false,
    reviewDone: false,
    quizDone: false,
    challengeDone: false,
    missedDone: false
  };
}

const defaultProgress: ProgressState = {
  completedTopicIds: [],
  lastVisitedTopicId: null,
  quizResults: [],
  completedChallengeIds: [],
  solvedOutputIds: [],
  flashcardStatus: {},
  examHistory: [],
  recentActivity: [],
  theme: 'dark',
  xp: 0,
  streakDays: 0,
  lastStudyDate: null,
  studyDates: [],
  weeklyActivity: {},
  questionStats: {},
  dailyWorkflow: makeDefaultDaily()
};

function loadProgress(): ProgressState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultProgress;
    const parsed = JSON.parse(raw);
    const today = getTodayKey();
    const dailyRaw = parsed.dailyWorkflow;
    const dailyWorkflow: DailyWorkflowState =
      dailyRaw && dailyRaw.date === today
        ? { ...makeDefaultDaily(today), ...dailyRaw }
        : makeDefaultDaily(today);

    return {
      ...defaultProgress,
      ...parsed,
      completedTopicIds: Array.isArray(parsed.completedTopicIds) ? parsed.completedTopicIds : [],
      quizResults: Array.isArray(parsed.quizResults) ? parsed.quizResults : [],
      completedChallengeIds: Array.isArray(parsed.completedChallengeIds) ? parsed.completedChallengeIds : [],
      solvedOutputIds: Array.isArray(parsed.solvedOutputIds) ? parsed.solvedOutputIds : [],
      flashcardStatus:
        parsed.flashcardStatus && typeof parsed.flashcardStatus === 'object' ? parsed.flashcardStatus : {},
      examHistory: Array.isArray(parsed.examHistory) ? parsed.examHistory : [],
      recentActivity: Array.isArray(parsed.recentActivity) ? parsed.recentActivity : [],
      theme: parsed.theme === 'light' ? 'light' : 'dark',
      xp: typeof parsed.xp === 'number' && Number.isFinite(parsed.xp) ? parsed.xp : 0,
      streakDays: typeof parsed.streakDays === 'number' ? parsed.streakDays : 0,
      lastStudyDate: typeof parsed.lastStudyDate === 'string' ? parsed.lastStudyDate : null,
      studyDates: Array.isArray(parsed.studyDates) ? parsed.studyDates : [],
      weeklyActivity:
        parsed.weeklyActivity && typeof parsed.weeklyActivity === 'object' ? parsed.weeklyActivity : {},
      questionStats:
        parsed.questionStats && typeof parsed.questionStats === 'object' ? parsed.questionStats : {},
      dailyWorkflow
    };
  } catch {
    return defaultProgress;
  }
}

export interface CelebrationToast {
  id: string;
  title: string;
  subtitle: string;
  xpGain: number;
}

const LEVELS = [
  { level: 1, title: 'Novice Learner', minXp: 0 },
  { level: 2, title: 'JS Explorer', minXp: 150 },
  { level: 3, title: 'DOM Builder', minXp: 400 },
  { level: 4, title: 'Event Tactician', minXp: 750 },
  { level: 5, title: 'Async Practitioner', minXp: 1200 },
  { level: 6, title: 'Web Engineer', minXp: 1800 },
  { level: 7, title: 'CSC-352 Master', minXp: 2600 }
];

function computeLevel(xp: number) {
  let current = LEVELS[0];
  let next = LEVELS[1];
  for (let i = 0; i < LEVELS.length; i++) {
    if (xp >= LEVELS[i].minXp) {
      current = LEVELS[i];
      next = LEVELS[i + 1] || LEVELS[i];
    }
  }
  const range = Math.max(1, next.minXp - current.minXp);
  const progressPct = current.level === next.level ? 100 : Math.min(100, Math.round(((xp - current.minXp) / range) * 100));
  return {
    level: current.level,
    title: current.title,
    currentXp: xp,
    nextLevelXp: next.minXp,
    progressPct,
    isMax: current.level === next.level
  };
}

function touchStudyDay(prev: ProgressState, actionCount = 1) {
  const today = getTodayKey();
  const yesterday = getYesterdayKey();
  let streakDays = prev.streakDays;
  if (prev.lastStudyDate === today) {
    streakDays = Math.max(1, streakDays);
  } else if (prev.lastStudyDate === yesterday) {
    streakDays = streakDays + 1;
  } else {
    streakDays = 1;
  }
  const studyDates = prev.studyDates.includes(today)
    ? prev.studyDates
    : [...prev.studyDates, today].slice(-60);
  const weeklyActivity = {
    ...prev.weeklyActivity,
    [today]: (prev.weeklyActivity[today] || 0) + actionCount
  };
  const dailyWorkflow =
    prev.dailyWorkflow.date === today ? { ...prev.dailyWorkflow } : makeDefaultDaily(today);

  return { streakDays, lastStudyDate: today, studyDates, weeklyActivity, dailyWorkflow };
}

export function useProgress() {
  const [progress, setProgress] = useState<ProgressState>(loadProgress);
  const [toast, setToast] = useState<CelebrationToast | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  useEffect(() => {
    const root = document.documentElement;
    if (progress.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [progress.theme]);

  const dismissToast = useCallback(() => setToast(null), []);

  const showToast = useCallback((title: string, subtitle: string, xpGain: number) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToast({ id, title, subtitle, xpGain });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 4200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const pushActivity = (
    prev: ActivityItem[],
    type: ActivityItem['type'],
    title: string,
    detail: string,
    targetView?: ViewMode,
    targetId?: string
  ): ActivityItem[] => {
    const entry: ActivityItem = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      timestamp: Date.now(),
      type,
      title,
      detail,
      targetView,
      targetId
    };
    return [entry, ...prev].slice(0, 18);
  };

  const toggleTheme = useCallback(() => {
    setProgress(prev => ({
      ...prev,
      theme: prev.theme === 'dark' ? 'light' : 'dark'
    }));
  }, []);

  const markTopicVisited = useCallback((topicId: string) => {
    setProgress(prev => {
      if (prev.lastVisitedTopicId === topicId) return prev;
      return { ...prev, lastVisitedTopicId: topicId };
    });
  }, []);

  const toggleTopicCompleted = useCallback(
    (topicId: string) => {
      const topic = allTopics.find(t => t.id === topicId);
      let didComplete = false;
      setProgress(prev => {
        const exists = prev.completedTopicIds.includes(topicId);
        didComplete = !exists;
        const completedTopicIds = exists
          ? prev.completedTopicIds.filter(id => id !== topicId)
          : [...prev.completedTopicIds, topicId];
        const recentActivity =
          !exists && topic
            ? pushActivity(prev.recentActivity, 'topic', `Completed: ${topic.title}`, '+50 XP · Lesson complete', 'topic', topic.id)
            : prev.recentActivity;
        if (!exists) {
          const day = touchStudyDay(prev, 1);
          day.dailyWorkflow.topicDone = true;
          return {
            ...prev,
            completedTopicIds,
            recentActivity,
            xp: prev.xp + 50,
            ...day
          };
        }
        return { ...prev, completedTopicIds, recentActivity };
      });
      if (didComplete && topic) {
        showToast('Topic Completed!', `Great work finishing "${topic.title}".`, 50);
      }
    },
    [showToast]
  );

  const recordQuestionOutcome = useCallback(
    (payload: {
      questionId: string;
      source: 'quiz' | 'sir-quiz' | 'topic';
      moduleId: string;
      topicId?: string;
      isCorrect: boolean;
      fromRevision?: boolean;
    }) => {
      setProgress(prev => {
        const existing: QuestionStat = prev.questionStats[payload.questionId] || {
          questionId: payload.questionId,
          source: payload.source,
          moduleId: payload.moduleId,
          topicId: payload.topicId,
          attempts: 0,
          correct: 0,
          wrong: 0,
          consecutiveCorrect: 0,
          mastered: false,
          lastAttemptAt: Date.now()
        };
        const consecutiveCorrect = payload.isCorrect ? existing.consecutiveCorrect + 1 : 0;
        const mastered = payload.isCorrect && consecutiveCorrect >= 2;
        const nextStat: QuestionStat = {
          ...existing,
          attempts: existing.attempts + 1,
          correct: existing.correct + (payload.isCorrect ? 1 : 0),
          wrong: existing.wrong + (payload.isCorrect ? 0 : 1),
          consecutiveCorrect,
          mastered,
          lastAttemptAt: Date.now(),
          lastWrongAt: payload.isCorrect ? existing.lastWrongAt : Date.now()
        };
        const day = touchStudyDay(prev, 0);
        if (payload.fromRevision && payload.isCorrect) {
          day.dailyWorkflow.missedDone = true;
        }
        return {
          ...prev,
          xp: prev.xp + (payload.isCorrect ? (payload.fromRevision ? 15 : 8) : 2),
          questionStats: {
            ...prev.questionStats,
            [payload.questionId]: nextStat
          },
          ...day
        };
      });
    },
    []
  );

  const recordQuizResult = useCallback(
    (result: Omit<QuizResult, 'id' | 'timestamp'>) => {
      const full: QuizResult = {
        ...result,
        id: `quiz-${Date.now()}`,
        timestamp: Date.now()
      };
      const xpGain = Math.max(15, Math.round(result.percentage * 0.4));
      setProgress(prev => {
        const day = touchStudyDay(prev, 1);
        day.dailyWorkflow.quizDone = true;
        return {
          ...prev,
          quizResults: [full, ...prev.quizResults].slice(0, 30),
          xp: prev.xp + xpGain,
          recentActivity: pushActivity(
            prev.recentActivity,
            'quiz',
            result.label,
            `Scored ${result.score}/${result.total} (${result.percentage}%) · +${xpGain} XP`,
            'quiz',
            result.moduleId
          ),
          ...day
        };
      });
      showToast('Quiz Recorded!', `${result.label}: ${result.percentage}%`, xpGain);
    },
    [showToast]
  );

  const toggleChallengeCompleted = useCallback(
    (challengeId: string, forceComplete = false) => {
      const ch = codingChallenges.find(c => c.id === challengeId);
      let didComplete = false;
      setProgress(prev => {
        const exists = prev.completedChallengeIds.includes(challengeId);
        if (forceComplete && exists) return prev;
        didComplete = !exists;
        const completedChallengeIds = exists
          ? prev.completedChallengeIds.filter(id => id !== challengeId)
          : [...prev.completedChallengeIds, challengeId];
        const recentActivity =
          !exists && ch
            ? pushActivity(prev.recentActivity, 'challenge', `Solved: ${ch.title}`, `${ch.difficulty} · +60 XP`, 'challenges', ch.id)
            : prev.recentActivity;
        if (!exists) {
          const day = touchStudyDay(prev, 1);
          day.dailyWorkflow.challengeDone = true;
          return {
            ...prev,
            completedChallengeIds,
            recentActivity,
            xp: prev.xp + 60,
            ...day
          };
        }
        return { ...prev, completedChallengeIds, recentActivity };
      });
      if (didComplete && ch) {
        showToast('Challenge Solved!', `Completed "${ch.title}".`, 60);
      }
    },
    [showToast]
  );

  const markOutputSolved = useCallback(
    (outputId: string) => {
      const item = outputChallenges.find(o => o.id === outputId);
      let didSolve = false;
      setProgress(prev => {
        if (prev.solvedOutputIds.includes(outputId)) return prev;
        didSolve = true;
        const day = touchStudyDay(prev, 1);
        return {
          ...prev,
          solvedOutputIds: [...prev.solvedOutputIds, outputId],
          xp: prev.xp + 25,
          recentActivity: item
            ? pushActivity(prev.recentActivity, 'output', `Predicted: ${item.topic}`, `${item.difficulty} · +25 XP`, 'output-predictor')
            : prev.recentActivity,
          ...day
        };
      });
      if (didSolve && item) {
        showToast('Output Predicted!', `Mastered "${item.topic}".`, 25);
      }
    },
    [showToast]
  );

  const setFlashcardStatus = useCallback((cardId: string, status: 'known' | 'review') => {
    setProgress(prev => {
      const prevStatus = prev.flashcardStatus[cardId];
      const gained = status === 'known' && prevStatus !== 'known' ? 10 : 0;
      const day = touchStudyDay(prev, gained > 0 ? 1 : 0);
      if (status === 'known') day.dailyWorkflow.reviewDone = true;
      return {
        ...prev,
        xp: prev.xp + gained,
        flashcardStatus: {
          ...prev.flashcardStatus,
          [cardId]: status
        },
        ...day
      };
    });
  }, []);

  const toggleDailyTask = useCallback((key: keyof Omit<DailyWorkflowState, 'date'>) => {
    setProgress(prev => {
      const today = getTodayKey();
      const base = prev.dailyWorkflow.date === today ? prev.dailyWorkflow : makeDefaultDaily(today);
      const nextVal = !base[key];
      const day = touchStudyDay(prev, nextVal ? 1 : 0);
      day.dailyWorkflow = { ...base, [key]: nextVal };
      return {
        ...prev,
        xp: prev.xp + (nextVal ? 15 : 0),
        ...day
      };
    });
  }, []);

  const recordExamAttempt = useCallback(
    (attempt: Omit<ExamAttempt, 'id' | 'timestamp'>) => {
      const full: ExamAttempt = {
        ...attempt,
        id: `exam-${Date.now()}`,
        timestamp: Date.now()
      };
      const xpGain = Math.max(40, Math.round(attempt.percentage));
      setProgress(prev => {
        const day = touchStudyDay(prev, 2);
        day.dailyWorkflow.quizDone = true;
        return {
          ...prev,
          examHistory: [full, ...prev.examHistory].slice(0, 15),
          xp: prev.xp + xpGain,
          recentActivity: pushActivity(
            prev.recentActivity,
            'exam',
            'Completed Mock Final Exam',
            `${attempt.obtainedMarks}/${attempt.totalMarks} marks (${attempt.percentage}%) · +${xpGain} XP`,
            'mock-exam'
          ),
          ...day
        };
      });
      showToast('Mock Exam Complete!', `Score: ${attempt.percentage}%`, xpGain);
    },
    [showToast]
  );

  const awardDiagramExplore = useCallback((label: string) => {
    setProgress(prev => {
      const day = touchStudyDay(prev, 1);
      day.dailyWorkflow.reviewDone = true;
      return {
        ...prev,
        xp: prev.xp + 10,
        recentActivity: pushActivity(prev.recentActivity, 'topic', `Explored: ${label}`, 'Interactive Flow Diagram · +10 XP', 'visual-labs'),
        ...day
      };
    });
  }, []);

  const resetAllProgress = useCallback(() => {
    setProgress(prev => ({
      ...defaultProgress,
      dailyWorkflow: makeDefaultDaily(),
      theme: prev.theme
    }));
  }, []);

  // Derived analytics & automation intelligence
  const derived = useMemo(() => {
    const totalTopics = allTopics.length;
    const completedTopics = progress.completedTopicIds.length;
    const remainingTopics = Math.max(0, totalTopics - completedTopics);
    const topicPct = totalTopics > 0 ? Math.round((completedTopics / totalTopics) * 100) : 0;

    const avgQuizScore =
      progress.quizResults.length > 0
        ? Math.round(progress.quizResults.reduce((sum, r) => sum + r.percentage, 0) / progress.quizResults.length)
        : 0;

    const completedChallenges = progress.completedChallengeIds.length;
    const totalChallenges = codingChallenges.length;
    const challengePct = totalChallenges > 0 ? Math.round((completedChallenges / totalChallenges) * 100) : 0;

    const knownFlashcards = Object.values(progress.flashcardStatus).filter(s => s === 'known').length;
    const flashcardPct = flashcards.length > 0 ? Math.round((knownFlashcards / flashcards.length) * 100) : 0;

    const outputPct =
      outputChallenges.length > 0 ? Math.round((progress.solvedOutputIds.length / outputChallenges.length) * 100) : 0;

    const bestExamPct =
      progress.examHistory.length > 0 ? Math.max(...progress.examHistory.map(e => e.percentage)) : 0;

    // Effective active streak (0 if last study date was before yesterday)
    const today = getTodayKey();
    const yesterday = getYesterdayKey();
    const activeStreak =
      progress.lastStudyDate === today || progress.lastStudyDate === yesterday ? progress.streakDays : 0;

    // Module-wise analytics & weak topic detection
    const allStats = Object.values(progress.questionStats);
    const missedQuestions = allStats.filter(q => q.wrong > 0 && !q.mastered);
    const masteredQuestions = allStats.filter(q => q.mastered);
    const revisionPct =
      allStats.length > 0 ? Math.round((masteredQuestions.length / allStats.length) * 100) : 0;

    const weakModules = courseModules
      .map(mod => {
        const modStats = allStats.filter(s => s.moduleId === mod.id);
        const modQuizzes = progress.quizResults.filter(r => r.moduleId === mod.id);
        const statAttempts = modStats.reduce((sum, s) => sum + s.attempts, 0);
        const statCorrect = modStats.reduce((sum, s) => sum + s.correct, 0);
        const qAcc = statAttempts > 0 ? Math.round((statCorrect / statAttempts) * 100) : null;
        const quizAcc =
          modQuizzes.length > 0
            ? Math.round(modQuizzes.reduce((s, q) => s + q.percentage, 0) / modQuizzes.length)
            : null;
        const modTopicDone = allTopics.filter(
          t => t.moduleId === mod.id && progress.completedTopicIds.includes(t.id)
        ).length;
        const modTopicTotal = allTopics.filter(t => t.moduleId === mod.id).length;
        const topicCompletion = modTopicTotal > 0 ? Math.round((modTopicDone / modTopicTotal) * 100) : 0;
        const accuracy = qAcc !== null ? qAcc : quizAcc !== null ? quizAcc : null;
        return {
          moduleId: mod.id,
          number: mod.number,
          title: mod.title,
          shortTitle: mod.shortTitle,
          accuracy,
          topicCompletion,
          missedCount: modStats.filter(s => s.wrong > 0 && !s.mastered).length,
          completed: modTopicDone,
          total: modTopicTotal
        };
      })
      .filter(m => (m.accuracy !== null && m.accuracy < 75) || m.missedCount > 0)
      .sort((a, b) => (a.accuracy ?? 50) - (b.accuracy ?? 50));

    // Recommended next topic (prefers uncompleted topic from weakest module, else next uncompleted)
    const nextTopicFromWeak =
      weakModules.length > 0
        ? allTopics.find(
            t => t.moduleId === weakModules[0].moduleId && !progress.completedTopicIds.includes(t.id)
          )
        : undefined;
    const recommendedTopic =
      nextTopicFromWeak ||
      allTopics.find(t => !progress.completedTopicIds.includes(t.id)) ||
      allTopics[0];

    const overallPreparation = Math.round(
      topicPct * 0.4 + avgQuizScore * 0.25 + challengePct * 0.15 + ((flashcardPct + outputPct) / 2) * 0.2
    );

    const examReadiness = Math.min(
      100,
      Math.round(
        topicPct * 0.35 +
          avgQuizScore * 0.25 +
          challengePct * 0.15 +
          (progress.examHistory.length > 0 ? bestExamPct * 0.15 : (outputPct * 0.1 + flashcardPct * 0.05)) +
          revisionPct * 0.1
      )
    );

    // Readiness improvement guidance
    const readinessTips: string[] = [];
    if (topicPct < 60) readinessTips.push(`Complete ${Math.max(1, Math.ceil((0.6 * totalTopics) - completedTopics))} more syllabus topics to boost core coverage.`);
    if (progress.quizResults.length === 0 || avgQuizScore < 75) readinessTips.push('Aim for 75%+ average accuracy in MCQ and teacher-style quizzes.');
    if (challengePct < 50) readinessTips.push('Solve more coding challenges in the sandbox to strengthen practical speed.');
    if (missedQuestions.length > 0) readinessTips.push(`Review ${missedQuestions.length} missed question${missedQuestions.length === 1 ? '' : 's'} in Smart Revision until mastered.`);
    if (readinessTips.length === 0) readinessTips.push('Strong balance across lessons, quizzes, challenges, and revision. Take a full Mock Exam to verify timing.');

    // Weekly 7-day learning summary
    const weeklyBars = Array.from({ length: 7 }, (_, i) => {
      const dt = new Date();
      dt.setDate(dt.getDate() - (6 - i));
      const key = getTodayKey(dt);
      const dayLabel = dt.toLocaleDateString(undefined, { weekday: 'short' });
      return {
        date: key,
        label: dayLabel,
        count: progress.weeklyActivity[key] || 0,
        isToday: i === 6
      };
    });

    const weeklyTotalActions = weeklyBars.reduce((sum, d) => sum + d.count, 0);

    // Badges & Achievements
    const badges: BadgeItem[] = [
      {
        id: 'first-step',
        title: 'First Milestone',
        description: 'Complete your first syllabus topic',
        unlocked: completedTopics >= 1,
        progressText: `${Math.min(completedTopics, 1)}/1`
      },
      {
        id: 'topic-scholar',
        title: 'Module Scholar',
        description: 'Complete 15 syllabus topics',
        unlocked: completedTopics >= 15,
        progressText: `${Math.min(completedTopics, 15)}/15`
      },
      {
        id: 'quiz-starter',
        title: 'Quiz Challenger',
        description: 'Finish 3 quiz or exam sessions',
        unlocked: progress.quizResults.length >= 3,
        progressText: `${Math.min(progress.quizResults.length, 3)}/3`
      },
      {
        id: 'high-scorer',
        title: 'Sharp Accuracy',
        description: 'Score 80%+ on any quiz or exam',
        unlocked: progress.quizResults.some(q => q.percentage >= 80) || bestExamPct >= 80,
        progressText: progress.quizResults.length > 0 ? `Best ${Math.max(bestExamPct, ...progress.quizResults.map(q => q.percentage))}%` : '0/80%'
      },
      {
        id: 'coder',
        title: 'Code Crafter',
        description: 'Solve 5 JavaScript coding challenges',
        unlocked: completedChallenges >= 5,
        progressText: `${Math.min(completedChallenges, 5)}/5`
      },
      {
        id: 'streak-3',
        title: 'Consistent Learner',
        description: 'Build a 3-day study streak',
        unlocked: activeStreak >= 3,
        progressText: `${Math.min(activeStreak, 3)}/3 days`
      }
    ];

    const levelInfo = computeLevel(progress.xp);

    return {
      totalTopics,
      completedTopics,
      remainingTopics,
      topicPct,
      avgQuizScore,
      completedChallenges,
      totalChallenges,
      challengePct,
      knownFlashcards,
      totalFlashcards: flashcards.length,
      flashcardPct,
      solvedOutputs: progress.solvedOutputIds.length,
      totalOutputs: outputChallenges.length,
      outputPct,
      overallPreparation,
      examReadiness,
      bestExamPct,
      activeStreak,
      levelInfo,
      badges,
      weakModules,
      recommendedTopic,
      missedQuestions,
      masteredQuestions,
      revisionPct,
      readinessTips,
      weeklyBars,
      weeklyTotalActions
    };
  }, [progress]);

  return {
    progress,
    toast,
    dismissToast,
    toggleTheme,
    markTopicVisited,
    toggleTopicCompleted,
    recordQuestionOutcome,
    recordQuizResult,
    toggleChallengeCompleted,
    markOutputSolved,
    setFlashcardStatus,
    toggleDailyTask,
    recordExamAttempt,
    awardDiagramExplore,
    resetAllProgress,
    stats: derived
  };
}
