import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  Clock,
  Flag,
  CheckCircle2,
  ArrowLeft,
  ArrowRight,
  RotateCcw,
  GraduationCap,
  Layers,
  GitBranch,
  AlertTriangle,
  SlidersHorizontal,
  Trophy,
  BarChart3
} from 'lucide-react';
import {
  Difficulty,
  ExamAttempt,
  ExamPart,
  FinalExamQuestion,
  FinalQuestionFormat,
  FinalSyllabusCategory,
  ViewMode
} from '../types/course';
import {
  FINAL_FORMAT_META,
  FINAL_SYLLABUS_CATEGORIES,
  finalExamBank,
  flowDiagramQuestions,
  getCategoryMeta,
  getFormatMeta,
  midtermExamBank,
  postMidtermExamBank
} from '../data/finalExamBank';
import { allTopics, getModuleById } from '../data/modules';
import { evaluateFinalAnswer, FinalAnswerValue } from '../utils/finalExamEvaluator';
import { FinalQuestionCard } from './FinalQuestionCard';

interface MockExamViewProps {
  examHistory: ExamAttempt[];
  onRecordExam: (attempt: Omit<ExamAttempt, 'id' | 'timestamp'>) => void;
  onNavigate: (view: ViewMode, targetId?: string) => void;
}

interface StudioStat {
  attempts: number;
  correct: number;
  lastCorrect: boolean;
}

const STUDIO_STATS_KEY = 'csc352-final-studio-stats-v1';

function shuffle<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function formatTimer(totalSec: number): string {
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function getLetterGrade(pct: number): string {
  if (pct >= 90) return 'A+';
  if (pct >= 85) return 'A';
  if (pct >= 80) return 'A-';
  if (pct >= 75) return 'B+';
  if (pct >= 70) return 'B';
  if (pct >= 65) return 'C+';
  if (pct >= 60) return 'C';
  if (pct >= 50) return 'D';
  return 'F';
}

interface ExamPaperItem {
  question: FinalExamQuestion;
  scaledMarks: number;
}

export function MockExamView({ examHistory, onRecordExam, onNavigate }: MockExamViewProps) {
  const [studioTab, setStudioTab] = useState<'simulator' | 'practice' | 'diagrams'>('simulator');

  // Persisted practice statistics
  const [studioStats, setStudioStats] = useState<Record<string, StudioStat>>(() => {
    try {
      const raw = window.localStorage.getItem(STUDIO_STATS_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STUDIO_STATS_KEY, JSON.stringify(studioStats));
    } catch {
      // ignore quota errors
    }
  }, [studioStats]);

  const recordPracticeOutcome = useCallback((qid: string, isCorrect: boolean) => {
    setStudioStats(prev => {
      const cur = prev[qid] || { attempts: 0, correct: 0, lastCorrect: false };
      return {
        ...prev,
        [qid]: {
          attempts: cur.attempts + 1,
          correct: cur.correct + (isCorrect ? 1 : 0),
          lastCorrect: isCorrect
        }
      };
    });
  }, []);

  // ===================== EXAM SIMULATOR STATE =====================
  const [syllabusSplit, setSyllabusSplit] = useState<'30-70' | 'post-only' | 'mid-only'>('30-70');
  const [targetMarks, setTargetMarks] = useState(50);
  const [durationMinutes, setDurationMinutes] = useState(45);
  const [difficultyFilter, setDifficultyFilter] = useState<'All' | Difficulty>('All');
  const [selectedCategories, setSelectedCategories] = useState<FinalSyllabusCategory[]>(
    FINAL_SYLLABUS_CATEGORIES.map(c => c.id)
  );
  const [selectedFormats, setSelectedFormats] = useState<FinalQuestionFormat[]>(
    FINAL_FORMAT_META.map(f => f.id)
  );
  const [showConfigFilters, setShowConfigFilters] = useState(true);

  const [examPaper, setExamPaper] = useState<ExamPaperItem[]>([]);
  const [isRetryPaper, setIsRetryPaper] = useState(false);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, FinalAnswerValue>>({});
  const [sketches, setSketches] = useState<Record<string, string>>({});
  const [flaggedIds, setFlaggedIds] = useState<string[]>([]);
  const [remainingSec, setRemainingSec] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [confirmSubmit, setConfirmSubmit] = useState(false);
  const [reviewFilter, setReviewFilter] = useState<'all' | 'incorrect' | 'correct' | 'flagged'>('all');
  const [lastSummary, setLastSummary] = useState<{
    obtainedMarks: number;
    totalMarks: number;
    percentage: number;
    correctCount: number;
    partialCount: number;
    incorrectCount: number;
    unansweredCount: number;
    timeUsedSeconds: number;
    durationMinutes: number;
    midtermStat: { earned: number; max: number; count: number; accuracy: number };
    postMidtermStat: { earned: number; max: number; count: number; accuracy: number };
    categoryStats: { category: FinalSyllabusCategory; label: string; earned: number; max: number; accuracy: number; moduleId: string }[];
    formatStats: { format: FinalQuestionFormat; label: string; earned: number; max: number; accuracy: number }[];
    missedQuestionIds: string[];
  } | null>(null);

  // ===================== PRACTICE BY FORMAT STATE =====================
  const [practicePart, setPracticePart] = useState<'all' | ExamPart>('all');
  const [practiceFormat, setPracticeFormat] = useState<'all' | FinalQuestionFormat>('all');
  const [practiceCategory, setPracticeCategory] = useState<'all' | FinalSyllabusCategory>('all');
  const [practiceDifficulty, setPracticeDifficulty] = useState<'All' | Difficulty>('All');
  const [missedOnly, setMissedOnly] = useState(false);
  const [practiceIdx, setPracticeIdx] = useState(0);
  const [practiceAnswers, setPracticeAnswers] = useState<Record<string, FinalAnswerValue>>({});
  const [practiceChecked, setPracticeChecked] = useState<Record<string, boolean>>({});

  // ===================== FLOW DIAGRAM LAB STATE =====================
  const [diagramIdx, setDiagramIdx] = useState(0);
  const [diagramAnswers, setDiagramAnswers] = useState<Record<string, FinalAnswerValue>>({});
  const [diagramChecked, setDiagramChecked] = useState<Record<string, boolean>>({});

  const toggleCategory = (cat: FinalSyllabusCategory) => {
    setSelectedCategories(prev =>
      prev.includes(cat) ? (prev.length > 1 ? prev.filter(x => x !== cat) : prev) : [...prev, cat]
    );
  };

  const toggleFormat = (fmt: FinalQuestionFormat) => {
    setSelectedFormats(prev =>
      prev.includes(fmt) ? (prev.length > 1 ? prev.filter(x => x !== fmt) : prev) : [...prev, fmt]
    );
  };

  const applyPreset = (preset: 'full' | 'code' | 'diagrams' | 'quick') => {
    if (preset === 'full') {
      setTargetMarks(50);
      setDurationMinutes(60);
      setDifficultyFilter('All');
      setSelectedCategories(FINAL_SYLLABUS_CATEGORIES.map(c => c.id));
      setSelectedFormats(FINAL_FORMAT_META.map(f => f.id));
    } else if (preset === 'code') {
      setTargetMarks(30);
      setDurationMinutes(30);
      setDifficultyFilter('All');
      setSelectedCategories(FINAL_SYLLABUS_CATEGORIES.map(c => c.id));
      setSelectedFormats(['output', 'complete-code', 'arrange-code', 'debug-rewrite', 'programming', 'calculation']);
    } else if (preset === 'diagrams') {
      setTargetMarks(25);
      setDurationMinutes(25);
      setDifficultyFilter('All');
      setSelectedCategories(FINAL_SYLLABUS_CATEGORIES.map(c => c.id));
      setSelectedFormats(['flow-diagram', 'compare', 'matching', 'short-diff', 'scenario']);
    } else {
      setTargetMarks(20);
      setDurationMinutes(15);
      setDifficultyFilter('All');
      setSelectedCategories(FINAL_SYLLABUS_CATEGORIES.map(c => c.id));
      setSelectedFormats(['mcq', 'true-false', 'multi-select', 'fill-blank', 'output']);
    }
  };

  const matchingPoolCount = useMemo(() => {
    return finalExamBank.filter(q => {
      const part: ExamPart = q.examPart || 'post-midterm';
      if (syllabusSplit === 'post-only' && part !== 'post-midterm') return false;
      if (syllabusSplit === 'mid-only' && part !== 'midterm') return false;
      return (
        selectedCategories.includes(q.category) &&
        selectedFormats.includes(q.format) &&
        (difficultyFilter === 'All' || q.difficulty === difficultyFilter)
      );
    }).length;
  }, [selectedCategories, selectedFormats, difficultyFilter, syllabusSplit]);

  const pickWithFormatDiversity = (pool: FinalExamQuestion[], budgetMarks: number, excludeIds: Set<string>) => {
    const shuffled = shuffle(pool);
    const chosen: FinalExamQuestion[] = [];
    const seenFormats = new Set<FinalQuestionFormat>();
    let sumMarks = 0;

    for (const q of shuffled) {
      if (sumMarks >= budgetMarks) break;
      if (excludeIds.has(q.id)) continue;
      if (!seenFormats.has(q.format)) {
        chosen.push(q);
        excludeIds.add(q.id);
        seenFormats.add(q.format);
        sumMarks += q.marks;
      }
    }
    for (const q of shuffled) {
      if (sumMarks >= budgetMarks) break;
      if (excludeIds.has(q.id)) continue;
      chosen.push(q);
      excludeIds.add(q.id);
      sumMarks += q.marks;
    }
    return { chosen, sumMarks };
  };

  const startExamPaper = (customQuestions?: FinalExamQuestion[], customTitle?: boolean) => {
    let selected: FinalExamQuestion[];
    let targetTotal = targetMarks;
    let timeMins = durationMinutes;

    if (customQuestions && customQuestions.length > 0) {
      selected = customQuestions;
      targetTotal = customQuestions.reduce((sum, q) => sum + q.marks, 0);
      timeMins = Math.max(10, Math.round(customQuestions.length * 2.5));
      setIsRetryPaper(Boolean(customTitle));
    } else {
      const basePool = finalExamBank.filter(
        q =>
          selectedCategories.includes(q.category) &&
          selectedFormats.includes(q.format) &&
          (difficultyFilter === 'All' || q.difficulty === difficultyFilter)
      );

      const usedIds = new Set<string>();
      if (syllabusSplit === '30-70') {
        const midPool = basePool.filter(q => q.examPart === 'midterm');
        const postPool = basePool.filter(q => (q.examPart || 'post-midterm') === 'post-midterm');
        const midBudget = Math.round(targetMarks * 0.3);
        const postBudget = targetMarks - midBudget;

        const postPick = pickWithFormatDiversity(postPool, postBudget, usedIds);
        const midPick = pickWithFormatDiversity(midPool, midBudget, usedIds);
        const combined = [...postPick.chosen, ...midPick.chosen];
        let remaining = targetMarks - (postPick.sumMarks + midPick.sumMarks);
        if (remaining > 0) {
          const fallbackPick = pickWithFormatDiversity(basePool, remaining, usedIds);
          combined.push(...fallbackPick.chosen);
        }
        selected = combined.length > 0 ? combined : shuffle(finalExamBank).slice(0, 8);
      } else {
        const partFilter: ExamPart = syllabusSplit === 'mid-only' ? 'midterm' : 'post-midterm';
        const partPool = basePool.filter(q => (q.examPart || 'post-midterm') === partFilter);
        const pick = pickWithFormatDiversity(partPool, targetMarks, usedIds);
        selected = pick.chosen.length > 0 ? pick.chosen : shuffle(partPool.length > 0 ? partPool : finalExamBank).slice(0, 8);
      }
      setIsRetryPaper(false);
    }

    // Build paper items with clean marks scaling if pool differs from targetMarks
    const rawTotal = selected.reduce((sum, q) => sum + q.marks, 0);
    const items: ExamPaperItem[] =
      customQuestions || rawTotal === 0 || Math.abs(rawTotal - targetTotal) <= 3
        ? selected.map(q => ({ question: q, scaledMarks: q.marks }))
        : selected.map(q => ({
            question: q,
            scaledMarks: Math.max(1, Math.round((q.marks / rawTotal) * targetTotal))
          }));

    setExamPaper(items);
    setCurrentIdx(0);
    setAnswers({});
    setFlaggedIds([]);
    setRemainingSec(timeMins * 60);
    setSubmitted(false);
    setConfirmSubmit(false);
    setReviewFilter('all');
    setLastSummary(null);
    setStudioTab('simulator');
  };

  const submitExam = useCallback(() => {
    let totalMarks = 0;
    let obtainedMarks = 0;
    let correctCount = 0;
    let partialCount = 0;
    let incorrectCount = 0;
    let unansweredCount = 0;

    const catMap: Record<string, { earned: number; max: number; moduleId: string }> = {};
    const fmtMap: Record<string, { earned: number; max: number }> = {};
    const modMap: Record<string, { earned: number; max: number }> = {};
    const midScore = { earned: 0, max: 0, count: 0 };
    const postScore = { earned: 0, max: 0, count: 0 };
    const missedIds: string[] = [];

    for (const item of examPaper) {
      const q = item.question;
      const res = evaluateFinalAnswer(q, answers[q.id], item.scaledMarks);
      totalMarks += item.scaledMarks;
      obtainedMarks += res.earned;

      if ((q.examPart || 'post-midterm') === 'midterm') {
        midScore.earned += res.earned;
        midScore.max += item.scaledMarks;
        midScore.count += 1;
      } else {
        postScore.earned += res.earned;
        postScore.max += item.scaledMarks;
        postScore.count += 1;
      }

      if (!res.isAnswered) {
        unansweredCount++;
        missedIds.push(q.id);
      } else if (res.isCorrect) {
        correctCount++;
      } else if (res.isPartial) {
        partialCount++;
        missedIds.push(q.id);
      } else {
        incorrectCount++;
        missedIds.push(q.id);
      }

      recordPracticeOutcome(q.id, res.isCorrect);

      if (!catMap[q.category]) catMap[q.category] = { earned: 0, max: 0, moduleId: q.moduleId };
      catMap[q.category].earned += res.earned;
      catMap[q.category].max += item.scaledMarks;

      if (!fmtMap[q.format]) fmtMap[q.format] = { earned: 0, max: 0 };
      fmtMap[q.format].earned += res.earned;
      fmtMap[q.format].max += item.scaledMarks;

      if (!modMap[q.moduleId]) modMap[q.moduleId] = { earned: 0, max: 0 };
      modMap[q.moduleId].earned += res.earned;
      modMap[q.moduleId].max += item.scaledMarks;
    }

    const roundedObtained = Math.round(obtainedMarks * 2) / 2;
    const percentage = totalMarks > 0 ? Math.round((roundedObtained / totalMarks) * 100) : 0;

    const categoryStats = Object.entries(catMap)
      .map(([cat, sc]) => ({
        category: cat as FinalSyllabusCategory,
        label: getCategoryMeta(cat as FinalSyllabusCategory).shortLabel,
        earned: Math.round(sc.earned * 2) / 2,
        max: sc.max,
        accuracy: sc.max > 0 ? Math.round((sc.earned / sc.max) * 100) : 0,
        moduleId: sc.moduleId
      }))
      .sort((a, b) => a.accuracy - b.accuracy);

    const formatStats = Object.entries(fmtMap)
      .map(([fmt, sc]) => ({
        format: fmt as FinalQuestionFormat,
        label: getFormatMeta(fmt as FinalQuestionFormat).shortLabel,
        earned: Math.round(sc.earned * 2) / 2,
        max: sc.max,
        accuracy: sc.max > 0 ? Math.round((sc.earned / sc.max) * 100) : 0
      }))
      .sort((a, b) => a.accuracy - b.accuracy);

    const weakModules = Object.entries(modMap)
      .map(([moduleId, sc]) => ({
        moduleId,
        moduleTitle: getModuleById(moduleId)?.title || moduleId,
        accuracy: sc.max > 0 ? Math.round((sc.earned / sc.max) * 100) : 0
      }))
      .filter(m => m.accuracy < 75)
      .sort((a, b) => a.accuracy - b.accuracy);

    const recommendedTopicIds = weakModules
      .flatMap(wm => allTopics.filter(t => t.moduleId === wm.moduleId).slice(0, 2).map(t => t.id))
      .slice(0, 6);

    const timeUsedSeconds = Math.max(0, durationMinutes * 60 - remainingSec);

    setLastSummary({
      obtainedMarks: roundedObtained,
      totalMarks,
      percentage,
      correctCount,
      partialCount,
      incorrectCount,
      unansweredCount,
      timeUsedSeconds,
      durationMinutes,
      midtermStat: {
        earned: Math.round(midScore.earned * 2) / 2,
        max: midScore.max,
        count: midScore.count,
        accuracy: midScore.max > 0 ? Math.round((midScore.earned / midScore.max) * 100) : 0
      },
      postMidtermStat: {
        earned: Math.round(postScore.earned * 2) / 2,
        max: postScore.max,
        count: postScore.count,
        accuracy: postScore.max > 0 ? Math.round((postScore.earned / postScore.max) * 100) : 0
      },
      categoryStats,
      formatStats,
      missedQuestionIds: missedIds
    });
    setSubmitted(true);
    setConfirmSubmit(false);

    onRecordExam({
      durationMinutes,
      timeUsedSeconds,
      totalMarks,
      obtainedMarks: roundedObtained,
      percentage,
      correctCount,
      incorrectCount: incorrectCount + partialCount,
      unansweredCount,
      weakModules,
      recommendedTopicIds
    });
  }, [examPaper, answers, durationMinutes, remainingSec, onRecordExam, recordPracticeOutcome]);

  useEffect(() => {
    if (examPaper.length === 0 || submitted) return;
    const timer = window.setInterval(() => {
      setRemainingSec(prev => {
        if (prev <= 1) {
          window.clearInterval(timer);
          submitExam();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [examPaper.length, submitted, submitExam]);

  // Filtered Practice Pool
  const practicePool = useMemo(() => {
    return finalExamBank.filter(q => {
      const part: ExamPart = q.examPart || 'post-midterm';
      if (practicePart !== 'all' && part !== practicePart) return false;
      if (practiceFormat !== 'all' && q.format !== practiceFormat) return false;
      if (practiceCategory !== 'all' && q.category !== practiceCategory) return false;
      if (practiceDifficulty !== 'All' && q.difficulty !== practiceDifficulty) return false;
      if (missedOnly) {
        const st = studioStats[q.id];
        if (!st || st.lastCorrect) return false;
      }
      return true;
    });
  }, [practicePart, practiceFormat, practiceCategory, practiceDifficulty, missedOnly, studioStats]);

  const safePracticeIdx = Math.min(practiceIdx, Math.max(0, practicePool.length - 1));
  const activePractice = practicePool[safePracticeIdx];

  const masteredTotal = Object.values(studioStats).filter(s => s.lastCorrect).length;
  const missedTotal = Object.values(studioStats).filter(s => s.attempts > 0 && !s.lastCorrect).length;

  const postMastered = postMidtermExamBank.filter(q => studioStats[q.id]?.lastCorrect).length;
  const midMastered = midtermExamBank.filter(q => studioStats[q.id]?.lastCorrect).length;
  const calcPartAccuracy = (bank: FinalExamQuestion[]) => {
    let attempts = 0;
    let correct = 0;
    for (const q of bank) {
      const st = studioStats[q.id];
      if (st) {
        attempts += st.attempts;
        correct += st.correct;
      }
    }
    return attempts > 0 ? Math.round((correct / attempts) * 100) : null;
  };
  const postAccuracy = calcPartAccuracy(postMidtermExamBank);
  const midAccuracy = calcPartAccuracy(midtermExamBank);

  // ===================== ACTIVE EXAM MODE (full focus) =====================
  if (studioTab === 'simulator' && examPaper.length > 0 && !submitted) {
    const activeItem = examPaper[currentIdx];
    const activeQ = activeItem.question;
    const isFlagged = flaggedIds.includes(activeQ.id);
    const lowTime = remainingSec < 120;
    const totalPaperMarks = examPaper.reduce((s, it) => s + it.scaledMarks, 0);
    const answeredCount = examPaper.filter(
      it => evaluateFinalAnswer(it.question, answers[it.question.id], it.scaledMarks).isAnswered
    ).length;

    return (
      <div className="space-y-5 animate-view-enter">
        {/* Sticky Top Exam Bar */}
        <div className="sticky top-0 z-20 rounded-xl px-4 sm:px-5 py-3 bg-white/95 dark:bg-[#111827]/95 backdrop-blur border border-slate-200 dark:border-slate-800 shadow-xs flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm font-semibold text-slate-900 dark:text-white tabular-nums">
            <span>
              {isRetryPaper ? 'Revision Paper · ' : ''}Q{currentIdx + 1}/{examPaper.length}
            </span>
            <span className="text-slate-400">|</span>
            <span className="text-indigo-600 dark:text-indigo-400">{totalPaperMarks} Marks</span>
            <span className="text-slate-400">|</span>
            <span className="text-emerald-600 dark:text-emerald-400">
              {answeredCount}/{examPaper.length} Answered
            </span>
            {flaggedIds.length > 0 && (
              <>
                <span className="text-slate-400">|</span>
                <span className="text-amber-600 dark:text-amber-400">{flaggedIds.length} Flagged</span>
              </>
            )}
          </div>

          <div className="flex items-center gap-3">
            <div
              className={`inline-flex items-center gap-1.5 font-mono text-sm font-bold tabular-nums px-2.5 py-1 rounded-lg ${
                lowTime
                  ? 'bg-rose-50 dark:bg-rose-950/50 text-rose-600 dark:text-rose-400'
                  : 'bg-indigo-50 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-300'
              }`}
            >
              <Clock className="w-4 h-4" />
              {formatTimer(remainingSec)}
            </div>

            {!confirmSubmit ? (
              <button
                type="button"
                onClick={() => setConfirmSubmit(true)}
                className="px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold cursor-pointer"
              >
                Submit Exam
              </button>
            ) : (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={submitExam}
                  className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold cursor-pointer"
                >
                  Confirm Submit
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmSubmit(false)}
                  className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs text-slate-600 dark:text-slate-300 cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Active Question Card */}
          <div className="lg:col-span-8 rounded-2xl p-5 sm:p-6 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 space-y-5">
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() =>
                  setFlaggedIds(prev =>
                    prev.includes(activeQ.id) ? prev.filter(id => id !== activeQ.id) : [...prev, activeQ.id]
                  )
                }
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border cursor-pointer ${
                  isFlagged
                    ? 'bg-amber-50 border-amber-400 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300'
                    : 'border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:border-amber-400'
                }`}
              >
                <Flag className="w-3.5 h-3.5" />
                {isFlagged ? 'Marked for Review' : 'Mark for Review'}
              </button>
            </div>

            <FinalQuestionCard
              question={activeQ}
              questionNumber={currentIdx + 1}
              value={answers[activeQ.id]}
              onChange={val => setAnswers(prev => ({ ...prev, [activeQ.id]: val }))}
              revealed={false}
              maxMarks={activeItem.scaledMarks}
              sketchDataUrl={sketches[activeQ.id]}
              onSketchChange={url => setSketches(prev => ({ ...prev, [activeQ.id]: url }))}
            />

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <button
                type="button"
                disabled={currentIdx === 0}
                onClick={() => setCurrentIdx(i => i - 1)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-200 disabled:opacity-40 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                Previous
              </button>
              <button
                type="button"
                disabled={currentIdx === examPaper.length - 1}
                onClick={() => setCurrentIdx(i => i + 1)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold disabled:opacity-40 cursor-pointer"
              >
                Next
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Question Navigator Sidebar */}
          <div className="lg:col-span-4 rounded-2xl p-5 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 space-y-4 lg:sticky lg:top-20">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Question Navigator</h3>
            <div className="grid grid-cols-5 gap-2">
              {examPaper.map((it, idx) => {
                const answered = evaluateFinalAnswer(
                  it.question,
                  answers[it.question.id],
                  it.scaledMarks
                ).isAnswered;
                const flagged = flaggedIds.includes(it.question.id);
                const isCur = idx === currentIdx;
                return (
                  <button
                    key={it.question.id}
                    type="button"
                    onClick={() => setCurrentIdx(idx)}
                    title={`${getFormatMeta(it.question.format).shortLabel} · ${it.scaledMarks}m`}
                    className={`h-10 rounded-lg text-xs font-bold tabular-nums border cursor-pointer transition-colors ${
                      isCur
                        ? 'bg-indigo-600 text-white border-indigo-600'
                        : flagged
                        ? 'bg-amber-100 dark:bg-amber-950/45 text-amber-800 dark:text-amber-300 border-amber-400'
                        : answered
                        ? 'bg-emerald-50 dark:bg-emerald-950/35 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800'
                        : 'bg-slate-50 dark:bg-[#0d1322] text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
            <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded bg-indigo-600" /> Current
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded bg-emerald-400" /> Answered
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded bg-amber-400" /> Review Flag
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded bg-slate-300 dark:bg-slate-700" /> Unanswered
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ===================== POST-EXAM RESULTS & ANALYSIS =====================
  if (studioTab === 'simulator' && submitted && lastSummary) {
    const filteredReview = examPaper.filter(it => {
      const res = evaluateFinalAnswer(it.question, answers[it.question.id], it.scaledMarks);
      if (reviewFilter === 'correct') return res.isCorrect;
      if (reviewFilter === 'incorrect') return !res.isCorrect;
      if (reviewFilter === 'flagged') return flaggedIds.includes(it.question.id);
      return true;
    });

    const weakCats = lastSummary.categoryStats.filter(c => c.accuracy < 75);

    return (
      <div className="max-w-5xl mx-auto space-y-6 animate-view-enter">
        {/* Hero Score Card */}
        <div className="rounded-2xl p-6 sm:p-8 bg-gradient-to-br from-[#141c38] via-[#1f2254] to-[#321e63] text-white border border-indigo-800/60 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="text-xs font-semibold text-indigo-200">
                Final Exam Style Results · Grade {getLetterGrade(lastSummary.percentage)}
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold mt-1 tabular-nums">
                {lastSummary.obtainedMarks}/{lastSummary.totalMarks} Marks ({lastSummary.percentage}%)
              </h1>
              <p className="text-sm text-indigo-100/90 mt-1 tabular-nums">
                Time used: {formatTimer(lastSummary.timeUsedSeconds)} / {lastSummary.durationMinutes}:00
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {lastSummary.missedQuestionIds.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    const subset = finalExamBank.filter(q =>
                      lastSummary.missedQuestionIds.includes(q.id)
                    );
                    startExamPaper(subset, true);
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs sm:text-sm cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  Retry Incorrect ({lastSummary.missedQuestionIds.length})
                </button>
              )}
              <button
                type="button"
                onClick={() => setExamPaper([])}
                className="px-4 py-2.5 rounded-xl bg-white text-slate-900 font-semibold text-xs sm:text-sm hover:bg-indigo-50 cursor-pointer"
              >
                New Exam Paper
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
            {[
              { label: 'Correct', val: lastSummary.correctCount, color: 'text-emerald-300' },
              { label: 'Partial', val: lastSummary.partialCount, color: 'text-amber-300' },
              { label: 'Incorrect', val: lastSummary.incorrectCount, color: 'text-rose-300' },
              { label: 'Unanswered', val: lastSummary.unansweredCount, color: 'text-slate-200' }
            ].map(s => (
              <div key={s.label} className="p-3.5 rounded-xl bg-white/10 border border-white/10">
                <div className="text-xs text-indigo-200">{s.label}</div>
                <div className={`text-2xl font-bold tabular-nums ${s.color}`}>{s.val}</div>
              </div>
            ))}
          </div>

          {/* Separate Post-Midterm (70%) vs Midterm (30%) Performance */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            {[
              {
                title: 'Post-Midterm Performance (~70% Share)',
                stat: lastSummary.postMidtermStat,
                bar: 'bg-indigo-300'
              },
              {
                title: 'Midterm Performance (~30% Share)',
                stat: lastSummary.midtermStat,
                bar: 'bg-amber-300'
              }
            ]
              .filter(p => p.stat.count > 0)
              .map(p => (
                <div
                  key={p.title}
                  className="p-3.5 rounded-xl bg-white/10 border border-white/10 space-y-2"
                >
                  <div className="flex items-center justify-between text-xs gap-2">
                    <span className="text-indigo-100 font-semibold">{p.title}</span>
                    <span className="font-bold text-white tabular-nums">
                      {p.stat.earned}/{p.stat.max} ({p.stat.accuracy}%)
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bg-white/15 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${p.bar}`}
                      style={{ width: `${p.stat.accuracy}%` }}
                    />
                  </div>
                  <div className="text-[11px] text-indigo-200/80 tabular-nums">
                    {p.stat.count} question{p.stat.count === 1 ? '' : 's'} ·{' '}
                    {lastSummary.totalMarks > 0
                      ? `${Math.round((p.stat.max / lastSummary.totalMarks) * 100)}% of paper marks`
                      : '0%'}
                  </div>
                </div>
              ))}
          </div>
        </div>

        {/* Analytics: Topic Weak Areas & Format Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="rounded-2xl p-5 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-slate-900 dark:text-white inline-flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-500" />
                Topic-Wise Weak Area Detection
              </h2>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                {weakCats.length} below 75%
              </span>
            </div>
            <div className="space-y-3">
              {lastSummary.categoryStats.map(c => (
                <div key={c.category} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-800 dark:text-slate-200">{c.label}</span>
                    <span
                      className={`font-bold tabular-nums ${
                        c.accuracy >= 75
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : c.accuracy >= 50
                          ? 'text-amber-600 dark:text-amber-400'
                          : 'text-rose-600 dark:text-rose-400'
                      }`}
                    >
                      {c.earned}/{c.max} ({c.accuracy}%)
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${
                        c.accuracy >= 75
                          ? 'bg-emerald-500'
                          : c.accuracy >= 50
                          ? 'bg-amber-500'
                          : 'bg-rose-500'
                      }`}
                      style={{ width: `${c.accuracy}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            {weakCats.length > 0 && (
              <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex flex-wrap gap-2">
                {Array.from(new Set(weakCats.map(w => w.moduleId))).map(modId => {
                  const mod = getModuleById(modId);
                  if (!mod) return null;
                  return (
                    <button
                      key={modId}
                      type="button"
                      onClick={() => onNavigate('modules', modId)}
                      className="text-xs font-medium px-2.5 py-1 rounded-lg border border-indigo-200 dark:border-indigo-700 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-50 dark:hover:bg-indigo-500/15 cursor-pointer"
                    >
                      Revise M{mod.number}: {mod.shortTitle}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <div className="rounded-2xl p-5 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 space-y-3">
            <h2 className="text-base font-bold text-slate-900 dark:text-white inline-flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-indigo-500" />
              Question Format Breakdown
            </h2>
            <div className="space-y-2.5">
              {lastSummary.formatStats.map(f => (
                <div key={f.format} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-800 dark:text-slate-200">{f.label}</span>
                    <span className="font-bold tabular-nums text-slate-600 dark:text-slate-300">
                      {f.earned}/{f.max} ({f.accuracy}%)
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-indigo-500"
                      style={{ width: `${f.accuracy}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Filterable Answer Review */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Detailed Explanations &amp; Review
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {[
                { id: 'all' as const, label: `All (${examPaper.length})` },
                { id: 'incorrect' as const, label: `Incorrect / Partial (${lastSummary.missedQuestionIds.length})` },
                { id: 'correct' as const, label: `Correct (${lastSummary.correctCount})` },
                { id: 'flagged' as const, label: `Flagged (${flaggedIds.length})` }
              ].map(tab => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setReviewFilter(tab.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer border ${
                    reviewFilter === tab.id
                      ? 'bg-indigo-600 text-white border-indigo-600'
                      : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {filteredReview.map((item, idx) => (
              <div
                key={item.question.id}
                className="rounded-2xl p-5 sm:p-6 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800"
              >
                <FinalQuestionCard
                  question={item.question}
                  questionNumber={idx + 1}
                  value={answers[item.question.id]}
                  onChange={() => {}}
                  revealed={true}
                  maxMarks={item.scaledMarks}
                  sketchDataUrl={sketches[item.question.id]}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // ===================== STUDIO LANDING (3 TABS) =====================
  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-view-enter">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
            Final Exam Studio
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Teacher-style final exam simulator covering {FINAL_FORMAT_META.length} formats across {FINAL_SYLLABUS_CATEGORIES.length} categories ({finalExamBank.length} questions: {postMidtermExamBank.length} Post-Midterm · {midtermExamBank.length} Midterm).
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/35 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 tabular-nums">
            <Trophy className="w-3.5 h-3.5" />
            Post-Mid (70%): {postMastered}/{postMidtermExamBank.length}
            {postAccuracy !== null ? ` · ${postAccuracy}%` : ''}
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 dark:bg-amber-950/35 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800 tabular-nums">
            Midterm (30%): {midMastered}/{midtermExamBank.length}
            {midAccuracy !== null ? ` · ${midAccuracy}%` : ''}
          </span>
          {missedTotal > 0 && (
            <button
              type="button"
              onClick={() => {
                setStudioTab('practice');
                setMissedOnly(true);
                setPracticeIdx(0);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-50 dark:bg-rose-950/35 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800 tabular-nums cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              {missedTotal} To Revise
            </button>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 p-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 w-fit">
        {[
          { id: 'simulator' as const, label: 'Exam Simulator', icon: GraduationCap },
          { id: 'practice' as const, label: `Practice by Format (${finalExamBank.length})`, icon: Layers },
          { id: 'diagrams' as const, label: `Flow Diagram Lab (${flowDiagramQuestions.length})`, icon: GitBranch }
        ].map(t => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setStudioTab(t.id)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                studioTab === t.id
                  ? 'bg-white dark:bg-[#111827] text-indigo-600 dark:text-indigo-400 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              <Icon className="w-4 h-4" />
              {t.label}
            </button>
          );
        })}
      </div>

      {/* Separate Practice Sections Strip */}
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span className="text-slate-500 dark:text-slate-400 font-semibold mr-1">Practice Sections:</span>
        {[
          { label: 'Topic-wise Practice', action: () => onNavigate('modules') },
          { label: 'Exam Pattern Practice', action: () => setStudioTab('practice') },
          { label: 'Simulated Mock Exam', action: () => setStudioTab('simulator') },
          { label: 'Weak Topics Practice', action: () => onNavigate('revision') },
          { label: 'Coding & Debugging', action: () => onNavigate('challenges') },
          { label: 'Output Tracing', action: () => onNavigate('output-predictor') }
        ].map(link => (
          <button
            key={link.label}
            type="button"
            onClick={link.action}
            className="px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] hover:border-indigo-400 text-slate-700 dark:text-slate-300 font-medium cursor-pointer transition-colors"
          >
            {link.label}
          </button>
        ))}
      </div>

      {/* ================= TAB 1: CONFIGURABLE EXAM SIMULATOR ================= */}
      {studioTab === 'simulator' && (
        <div className="space-y-6">
          <div className="rounded-xl px-4 py-2.5 bg-indigo-50/70 dark:bg-indigo-500/10 border border-indigo-200/80 dark:border-indigo-500/25 text-xs text-indigo-950 dark:text-indigo-200">
            <strong>Simulated Examination:</strong> All questions in this studio are newly generated practice items modeled on the teacher&apos;s exam style—not official final paper questions or an official marks distribution. Configure marks and duration freely for practice.
          </div>

          {/* Quick Presets */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              { id: 'full' as const, title: 'Full Final Paper', sub: '50 Marks · 60 min · All Formats' },
              { id: 'code' as const, title: 'Code & Output Focus', sub: '30 Marks · 30 min · Trace & Debug' },
              { id: 'diagrams' as const, title: 'Diagrams & Concepts', sub: '25 Marks · 25 min · Flows & Diffs' },
              { id: 'quick' as const, title: 'Quick Sprint', sub: '20 Marks · 15 min · Rapid Drill' }
            ].map(p => (
              <button
                key={p.id}
                type="button"
                onClick={() => applyPreset(p.id)}
                className="p-4 rounded-xl text-left border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] hover:border-indigo-400 dark:hover:border-indigo-500 transition-colors cursor-pointer"
              >
                <div className="text-sm font-bold text-slate-900 dark:text-white">{p.title}</div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{p.sub}</div>
              </button>
            ))}
          </div>

          <div className="rounded-2xl p-6 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 space-y-6">
            {/* Syllabus Split Selector */}
            <div className="space-y-2">
              <div className="text-xs font-bold text-slate-600 dark:text-slate-300">
                Confirmed Syllabus Allocation
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {[
                  { id: '30-70' as const, label: '30% Mid / 70% Post-Mid', sub: 'Confirmed exam balance' },
                  { id: 'post-only' as const, label: 'Post-Midterm Only', sub: 'JS, DOM, HTTP, Fetch, ES6 & Promises' },
                  { id: 'mid-only' as const, label: 'Midterm Review Only', sub: 'Web Intro, DNS, Arch, HTML & CSS' }
                ].map(opt => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSyllabusSplit(opt.id)}
                    className={`p-3 rounded-xl border text-left cursor-pointer transition-colors ${
                      syllabusSplit === opt.id
                        ? 'bg-indigo-50 dark:bg-indigo-500/15 border-indigo-500 text-indigo-900 dark:text-indigo-200'
                        : 'border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-indigo-300'
                    }`}
                  >
                    <div className="text-xs font-bold">{opt.label}</div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">{opt.sub}</div>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {/* Target Marks */}
              <div className="space-y-2">
                <div className="text-xs font-bold text-slate-600 dark:text-slate-300">
                  Target Total Marks
                </div>
                <div className="grid grid-cols-5 gap-1.5">
                  {[20, 30, 50, 75, 100].map(m => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setTargetMarks(m)}
                      className={`py-2 text-xs font-bold rounded-lg border tabular-nums cursor-pointer ${
                        targetMarks === m
                          ? 'bg-indigo-600 text-white border-indigo-600'
                          : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>

              {/* Duration */}
              <div className="space-y-2">
                <div className="text-xs font-bold text-slate-600 dark:text-slate-300">
                  Exam Duration
                </div>
                <div className="grid grid-cols-5 gap-1.5">
                  {[15, 30, 45, 60, 90].map(min => (
                    <button
                      key={min}
                      type="button"
                      onClick={() => setDurationMinutes(min)}
                      className={`py-2 text-xs font-bold rounded-lg border tabular-nums cursor-pointer ${
                        durationMinutes === min
                          ? 'bg-indigo-600 text-white border-indigo-600'
                          : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {min}m
                    </button>
                  ))}
                </div>
              </div>

              {/* Difficulty */}
              <div className="space-y-2">
                <div className="text-xs font-bold text-slate-600 dark:text-slate-300">
                  Difficulty Level
                </div>
                <div className="grid grid-cols-4 gap-1.5">
                  {(['All', 'Easy', 'Medium', 'Hard'] as const).map(d => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => setDifficultyFilter(d)}
                      className={`py-2 text-xs font-bold rounded-lg border cursor-pointer ${
                        difficultyFilter === d
                          ? 'bg-indigo-600 text-white border-indigo-600'
                          : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Toggle Detailed Filters */}
            <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setShowConfigFilters(s => !s)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 dark:text-indigo-400 cursor-pointer"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                {showConfigFilters ? 'Hide' : 'Show'} Syllabus Categories &amp; Formats ({selectedCategories.length}/{FINAL_SYLLABUS_CATEGORIES.length} categories · {selectedFormats.length}/{FINAL_FORMAT_META.length} formats)
              </button>
              <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                {matchingPoolCount} matching questions
              </span>
            </div>

            {showConfigFilters && (
              <div className="space-y-5">
                {/* All Categories (12 Post-Midterm + 6 Midterm) */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="text-xs font-bold text-slate-600 dark:text-slate-300">
                      Syllabus Categories ({FINAL_SYLLABUS_CATEGORIES.length}: 12 Post-Midterm · 6 Midterm)
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedCategories(FINAL_SYLLABUS_CATEGORIES.map(c => c.id))
                      }
                      className="text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
                    >
                      Select All
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                    {FINAL_SYLLABUS_CATEGORIES.map(c => {
                      const active = selectedCategories.includes(c.id);
                      return (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => toggleCategory(c.id)}
                          className={`flex items-center gap-2 px-3 py-2 rounded-lg border text-left text-xs font-medium cursor-pointer transition-colors ${
                            active
                              ? 'bg-indigo-50 dark:bg-indigo-500/15 border-indigo-400 text-indigo-900 dark:text-indigo-200'
                              : 'border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400'
                          }`}
                        >
                          <CheckCircle2
                            className={`w-3.5 h-3.5 shrink-0 ${
                              active ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-300 dark:text-slate-600'
                            }`}
                          />
                          <span className="truncate">{c.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 14+ Formats */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="text-xs font-bold text-slate-600 dark:text-slate-300">
                      Question Formats ({FINAL_FORMAT_META.length})
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedFormats(FINAL_FORMAT_META.map(f => f.id))}
                      className="text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
                    >
                      Select All
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {FINAL_FORMAT_META.map(f => {
                      const active = selectedFormats.includes(f.id);
                      return (
                        <button
                          key={f.id}
                          type="button"
                          onClick={() => toggleFormat(f.id)}
                          className={`px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer transition-colors ${
                            active
                              ? 'bg-indigo-600 text-white border-indigo-600'
                              : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-indigo-400'
                          }`}
                        >
                          {f.shortLabel}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Includes question navigator, Mark for Review, auto-scoring, rubric checking, flow diagrams, and weak-area detection.
              </p>
              <button
                type="button"
                disabled={matchingPoolCount === 0}
                onClick={() => startExamPaper()}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold disabled:opacity-40 cursor-pointer"
              >
                Start Final Exam ({targetMarks} Marks · {durationMinutes}m)
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Exam History */}
          {examHistory.length > 0 && (
            <div className="rounded-2xl p-5 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800">
              <h2 className="text-sm font-bold text-slate-900 dark:text-white mb-3">
                Recent Exam Attempts
              </h2>
              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                {examHistory.slice(0, 6).map(a => (
                  <div key={a.id} className="py-2.5 flex items-center justify-between text-sm">
                    <span className="text-slate-600 dark:text-slate-300">
                      {new Date(a.timestamp).toLocaleDateString()} · {a.durationMinutes} min paper
                    </span>
                    <span className="font-bold tabular-nums text-indigo-600 dark:text-indigo-400">
                      {a.obtainedMarks}/{a.totalMarks} marks · {a.percentage}% ({getLetterGrade(a.percentage)})
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ================= TAB 2: PRACTICE BY FORMAT ================= */}
      {studioTab === 'practice' && (
        <div className="space-y-4">
          <div className="rounded-2xl p-4 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 flex flex-wrap items-center gap-3">
            <select
              value={practicePart}
              onChange={e => {
                setPracticePart(e.target.value as 'all' | ExamPart);
                setPracticeCategory('all');
                setPracticeIdx(0);
              }}
              className="px-3 py-2 rounded-lg bg-slate-50 dark:bg-[#0b1120] border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-200"
            >
              <option value="all">All Syllabus ({finalExamBank.length})</option>
              <option value="post-midterm">Post-Midterm · 70% ({postMidtermExamBank.length})</option>
              <option value="midterm">Midterm · 30% ({midtermExamBank.length})</option>
            </select>

            <select
              value={practiceFormat}
              onChange={e => {
                setPracticeFormat(e.target.value as 'all' | FinalQuestionFormat);
                setPracticeIdx(0);
              }}
              className="px-3 py-2 rounded-lg bg-slate-50 dark:bg-[#0b1120] border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-200"
            >
              <option value="all">All Formats ({FINAL_FORMAT_META.length})</option>
              {FINAL_FORMAT_META.map(f => (
                <option key={f.id} value={f.id}>
                  {f.label}
                </option>
              ))}
            </select>

            <select
              value={practiceCategory}
              onChange={e => {
                setPracticeCategory(e.target.value as 'all' | FinalSyllabusCategory);
                setPracticeIdx(0);
              }}
              className="px-3 py-2 rounded-lg bg-slate-50 dark:bg-[#0b1120] border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-200"
            >
              <option value="all">
                {practicePart === 'all'
                  ? `All ${FINAL_SYLLABUS_CATEGORIES.length} Categories`
                  : practicePart === 'post-midterm'
                  ? 'All 12 Post-Mid Categories'
                  : 'All 6 Midterm Categories'}
              </option>
              {FINAL_SYLLABUS_CATEGORIES.filter(
                c => practicePart === 'all' || c.examPart === practicePart
              ).map(c => (
                <option key={c.id} value={c.id}>
                  {c.shortLabel}
                </option>
              ))}
            </select>

            <select
              value={practiceDifficulty}
              onChange={e => {
                setPracticeDifficulty(e.target.value as 'All' | Difficulty);
                setPracticeIdx(0);
              }}
              className="px-3 py-2 rounded-lg bg-slate-50 dark:bg-[#0b1120] border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-200"
            >
              <option value="All">All Difficulties</option>
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>

            <button
              type="button"
              onClick={() => {
                setMissedOnly(m => !m);
                setPracticeIdx(0);
              }}
              className={`px-3 py-2 rounded-lg border text-xs font-semibold cursor-pointer ${
                missedOnly
                  ? 'bg-rose-600 text-white border-rose-600'
                  : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
              }`}
            >
              Missed Only ({missedTotal})
            </button>

            <span className="ml-auto text-xs font-semibold text-slate-500 dark:text-slate-400 tabular-nums">
              {practicePool.length > 0 ? `${safePracticeIdx + 1} / ${practicePool.length}` : '0 results'}
            </span>
          </div>

          {!activePractice ? (
            <div className="rounded-2xl p-8 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 text-center space-y-2">
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                No questions match the selected filters.
              </p>
              <button
                type="button"
                onClick={() => {
                  setPracticePart('all');
                  setPracticeFormat('all');
                  setPracticeCategory('all');
                  setPracticeDifficulty('All');
                  setMissedOnly(false);
                }}
                className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="rounded-2xl p-5 sm:p-6 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 space-y-5">
              <FinalQuestionCard
                question={activePractice}
                value={practiceAnswers[activePractice.id]}
                onChange={val => setPracticeAnswers(prev => ({ ...prev, [activePractice.id]: val }))}
                revealed={Boolean(practiceChecked[activePractice.id])}
                sketchDataUrl={sketches[activePractice.id]}
                onSketchChange={url => setSketches(prev => ({ ...prev, [activePractice.id]: url }))}
              />

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={safePracticeIdx === 0}
                    onClick={() => setPracticeIdx(i => Math.max(0, i - 1))}
                    className="inline-flex items-center gap-1 px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 disabled:opacity-40 cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    Prev
                  </button>
                  <button
                    type="button"
                    disabled={safePracticeIdx >= practicePool.length - 1}
                    onClick={() => setPracticeIdx(i => Math.min(practicePool.length - 1, i + 1))}
                    className="inline-flex items-center gap-1 px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 disabled:opacity-40 cursor-pointer"
                  >
                    Next
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  {practiceChecked[activePractice.id] ? (
                    <button
                      type="button"
                      onClick={() => {
                        setPracticeChecked(prev => ({ ...prev, [activePractice.id]: false }));
                        setPracticeAnswers(prev => {
                          const next = { ...prev };
                          delete next[activePractice.id];
                          return next;
                        });
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      Try Again
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        const res = evaluateFinalAnswer(
                          activePractice,
                          practiceAnswers[activePractice.id]
                        );
                        setPracticeChecked(prev => ({ ...prev, [activePractice.id]: true }));
                        recordPracticeOutcome(activePractice.id, res.isCorrect);
                      }}
                      className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold cursor-pointer"
                    >
                      Check Answer &amp; Explain
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ================= TAB 3: FLOW DIAGRAM LAB (ALL 6) ================= */}
      {studioTab === 'diagrams' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {flowDiagramQuestions.map((dq, idx) => {
              const active = idx === diagramIdx;
              const st = studioStats[dq.id];
              return (
                <button
                  key={dq.id}
                  type="button"
                  onClick={() => setDiagramIdx(idx)}
                  className={`p-3.5 rounded-xl border text-left transition-colors cursor-pointer ${
                    active
                      ? 'bg-indigo-50 dark:bg-indigo-500/15 border-indigo-500 text-indigo-900 dark:text-indigo-200'
                      : 'bg-white dark:bg-[#111827] border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-indigo-400'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs font-bold">
                    <span className="truncate">{dq.title.replace('Flow Diagram: ', '')}</span>
                    {st?.lastCorrect && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    )}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                    {dq.diagramSteps?.length} stages · {dq.marks} marks
                  </div>
                </button>
              );
            })}
          </div>

          {flowDiagramQuestions[diagramIdx] && (() => {
            const dq = flowDiagramQuestions[diagramIdx];
            const isChecked = Boolean(diagramChecked[dq.id]);
            return (
              <div className="rounded-2xl p-5 sm:p-6 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 space-y-5">
                <FinalQuestionCard
                  question={dq}
                  value={diagramAnswers[dq.id]}
                  onChange={val => setDiagramAnswers(prev => ({ ...prev, [dq.id]: val }))}
                  revealed={isChecked}
                  sketchDataUrl={sketches[dq.id]}
                  onSketchChange={url => setSketches(prev => ({ ...prev, [dq.id]: url }))}
                />

                <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-end gap-2">
                  {isChecked ? (
                    <button
                      type="button"
                      onClick={() => {
                        setDiagramChecked(prev => ({ ...prev, [dq.id]: false }));
                        setDiagramAnswers(prev => {
                          const next = { ...prev };
                          delete next[dq.id];
                          return next;
                        });
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      Reset Diagram
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        const res = evaluateFinalAnswer(dq, diagramAnswers[dq.id]);
                        setDiagramChecked(prev => ({ ...prev, [dq.id]: true }));
                        recordPracticeOutcome(dq.id, res.isCorrect);
                      }}
                      className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold cursor-pointer"
                    >
                      Verify Flow Sequence
                    </button>
                  )}
                </div>
              </div>
            );
          })()}
        </div>
      )}
    </div>
  );
}
