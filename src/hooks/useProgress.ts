import { useState, useEffect, useCallback } from 'react';
import { ActivityItem, ExamAttempt, ProgressState, QuizResult, ViewMode } from '../types/course';
import { allTopics } from '../data/modules';
import { codingChallenges } from '../data/codingChallenges';
import { outputChallenges } from '../data/outputChallenges';
import { flashcards } from '../data/flashcards';

const STORAGE_KEY = 'web-eng-mastery-csc352-v1';

const defaultProgress: ProgressState = {
  completedTopicIds: [],
  lastVisitedTopicId: null,
  quizResults: [],
  completedChallengeIds: [],
  solvedOutputIds: [],
  flashcardStatus: {},
  examHistory: [],
  recentActivity: [],
  theme: 'dark'
};

function loadProgress(): ProgressState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultProgress;
    const parsed = JSON.parse(raw);
    return {
      ...defaultProgress,
      ...parsed,
      completedTopicIds: Array.isArray(parsed.completedTopicIds) ? parsed.completedTopicIds : [],
      quizResults: Array.isArray(parsed.quizResults) ? parsed.quizResults : [],
      completedChallengeIds: Array.isArray(parsed.completedChallengeIds) ? parsed.completedChallengeIds : [],
      solvedOutputIds: Array.isArray(parsed.solvedOutputIds) ? parsed.solvedOutputIds : [],
      flashcardStatus: parsed.flashcardStatus && typeof parsed.flashcardStatus === 'object' ? parsed.flashcardStatus : {},
      examHistory: Array.isArray(parsed.examHistory) ? parsed.examHistory : [],
      recentActivity: Array.isArray(parsed.recentActivity) ? parsed.recentActivity : [],
      theme: parsed.theme === 'light' ? 'light' : 'dark'
    };
  } catch {
    return defaultProgress;
  }
}

export function useProgress() {
  const [progress, setProgress] = useState<ProgressState>(loadProgress);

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
    return [entry, ...prev].slice(0, 12);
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

  const toggleTopicCompleted = useCallback((topicId: string) => {
    const topic = allTopics.find(t => t.id === topicId);
    setProgress(prev => {
      const exists = prev.completedTopicIds.includes(topicId);
      const completedTopicIds = exists
        ? prev.completedTopicIds.filter(id => id !== topicId)
        : [...prev.completedTopicIds, topicId];
      const recentActivity = !exists && topic
        ? pushActivity(prev.recentActivity, 'topic', `Completed: ${topic.title}`, 'Lesson marked complete', 'topic', topic.id)
        : prev.recentActivity;
      return { ...prev, completedTopicIds, recentActivity };
    });
  }, []);

  const recordQuizResult = useCallback((result: Omit<QuizResult, 'id' | 'timestamp'>) => {
    const full: QuizResult = {
      ...result,
      id: `quiz-${Date.now()}`,
      timestamp: Date.now()
    };
    setProgress(prev => ({
      ...prev,
      quizResults: [full, ...prev.quizResults].slice(0, 30),
      recentActivity: pushActivity(
        prev.recentActivity,
        'quiz',
        result.label,
        `Scored ${result.score}/${result.total} (${result.percentage}%)`,
        'quiz',
        result.moduleId
      )
    }));
  }, []);

  const toggleChallengeCompleted = useCallback((challengeId: string, forceComplete = false) => {
    const ch = codingChallenges.find(c => c.id === challengeId);
    setProgress(prev => {
      const exists = prev.completedChallengeIds.includes(challengeId);
      if (forceComplete && exists) return prev;
      const completedChallengeIds = exists
        ? prev.completedChallengeIds.filter(id => id !== challengeId)
        : [...prev.completedChallengeIds, challengeId];
      const recentActivity = !exists && ch
        ? pushActivity(prev.recentActivity, 'challenge', `Solved: ${ch.title}`, `${ch.difficulty} challenge completed`, 'challenges', ch.id)
        : prev.recentActivity;
      return { ...prev, completedChallengeIds, recentActivity };
    });
  }, []);

  const markOutputSolved = useCallback((outputId: string) => {
    const item = outputChallenges.find(o => o.id === outputId);
    setProgress(prev => {
      if (prev.solvedOutputIds.includes(outputId)) return prev;
      return {
        ...prev,
        solvedOutputIds: [...prev.solvedOutputIds, outputId],
        recentActivity: item
          ? pushActivity(prev.recentActivity, 'output', `Predicted: ${item.topic}`, `${item.difficulty} output challenge solved`, 'output-predictor')
          : prev.recentActivity
      };
    });
  }, []);

  const setFlashcardStatus = useCallback((cardId: string, status: 'known' | 'review') => {
    setProgress(prev => ({
      ...prev,
      flashcardStatus: {
        ...prev.flashcardStatus,
        [cardId]: status
      }
    }));
  }, []);

  const recordExamAttempt = useCallback((attempt: Omit<ExamAttempt, 'id' | 'timestamp'>) => {
    const full: ExamAttempt = {
      ...attempt,
      id: `exam-${Date.now()}`,
      timestamp: Date.now()
    };
    setProgress(prev => ({
      ...prev,
      examHistory: [full, ...prev.examHistory].slice(0, 15),
      recentActivity: pushActivity(
        prev.recentActivity,
        'exam',
        'Completed Mock Final Exam',
        `${attempt.obtainedMarks}/${attempt.totalMarks} marks (${attempt.percentage}%)`,
        'mock-exam'
      )
    }));
  }, []);

  const resetAllProgress = useCallback(() => {
    setProgress(prev => ({
      ...defaultProgress,
      theme: prev.theme
    }));
  }, []);

  // Derived analytics
  const totalTopics = allTopics.length;
  const completedTopics = progress.completedTopicIds.length;
  const remainingTopics = Math.max(0, totalTopics - completedTopics);
  const topicPct = totalTopics > 0 ? Math.round((completedTopics / totalTopics) * 100) : 0;

  const avgQuizScore = progress.quizResults.length > 0
    ? Math.round(progress.quizResults.reduce((sum, r) => sum + r.percentage, 0) / progress.quizResults.length)
    : 0;

  const completedChallenges = progress.completedChallengeIds.length;
  const totalChallenges = codingChallenges.length;
  const challengePct = totalChallenges > 0 ? Math.round((completedChallenges / totalChallenges) * 100) : 0;

  const knownFlashcards = Object.values(progress.flashcardStatus).filter(s => s === 'known').length;
  const flashcardPct = flashcards.length > 0 ? Math.round((knownFlashcards / flashcards.length) * 100) : 0;

  const outputPct = outputChallenges.length > 0
    ? Math.round((progress.solvedOutputIds.length / outputChallenges.length) * 100)
    : 0;

  const bestExamPct = progress.examHistory.length > 0
    ? Math.max(...progress.examHistory.map(e => e.percentage))
    : 0;

  // Weighted preparation score (based strictly on real completed activity)
  const overallPreparation = Math.round(
    topicPct * 0.45 +
    avgQuizScore * 0.25 +
    challengePct * 0.15 +
    ((flashcardPct + outputPct) / 2) * 0.15
  );

  const examReadiness = Math.min(
    100,
    Math.round(
      topicPct * 0.35 +
      avgQuizScore * 0.25 +
      challengePct * 0.15 +
      (progress.examHistory.length > 0 ? bestExamPct * 0.25 : (outputPct * 0.15 + flashcardPct * 0.1))
    )
  );

  return {
    progress,
    toggleTheme,
    markTopicVisited,
    toggleTopicCompleted,
    recordQuizResult,
    toggleChallengeCompleted,
    markOutputSolved,
    setFlashcardStatus,
    recordExamAttempt,
    resetAllProgress,
    stats: {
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
      solvedOutputs: progress.solvedOutputIds.length,
      totalOutputs: outputChallenges.length,
      overallPreparation,
      examReadiness,
      bestExamPct
    }
  };
}
