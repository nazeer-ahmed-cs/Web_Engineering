import React, { useState, useMemo } from 'react';
import { ArrowLeft, ArrowRight, Shuffle, CheckCircle2, RotateCcw, RefreshCw } from 'lucide-react';
import { flashcards } from '../data/flashcards';
import { postMidtermModules, getModuleById } from '../data/modules';
import { Flashcard } from '../types/course';

interface FlashcardsViewProps {
  statusMap: Record<string, 'known' | 'review'>;
  onSetStatus: (cardId: string, status: 'known' | 'review') => void;
}

export function FlashcardsView({ statusMap, onSetStatus }: FlashcardsViewProps) {
  const [moduleFilter, setModuleFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'known' | 'review' | 'unseen'>('all');
  const [shuffledOrder, setShuffledOrder] = useState<string[] | null>(null);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const deck = useMemo<Flashcard[]>(() => {
    const base = flashcards.filter(card => {
      if (moduleFilter !== 'all' && card.moduleId !== moduleFilter) return false;
      const st = statusMap[card.id];
      if (statusFilter === 'known' && st !== 'known') return false;
      if (statusFilter === 'review' && st !== 'review') return false;
      if (statusFilter === 'unseen' && st !== undefined) return false;
      return true;
    });
    if (!shuffledOrder) return base;
    const rank = new Map(shuffledOrder.map((id, i) => [id, i]));
    return [...base].sort((a, b) => (rank.get(a.id) ?? 999) - (rank.get(b.id) ?? 999));
  }, [moduleFilter, statusFilter, statusMap, shuffledOrder]);

  const safeIdx = deck.length > 0 ? Math.min(currentIdx, deck.length - 1) : 0;
  const active = deck[safeIdx];
  const knownCount = Object.values(statusMap).filter(s => s === 'known').length;
  const reviewCount = Object.values(statusMap).filter(s => s === 'review').length;

  const handleShuffle = () => {
    const ids = [...flashcards.map(c => c.id)];
    for (let i = ids.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [ids[i], ids[j]] = [ids[j], ids[i]];
    }
    setShuffledOrder(ids);
    setCurrentIdx(0);
    setFlipped(false);
  };

  const handleMove = (delta: number) => {
    if (deck.length === 0) return;
    setCurrentIdx(i => (i + delta + deck.length) % deck.length);
    setFlipped(false);
  };

  const handleMark = (status: 'known' | 'review') => {
    if (!active) return;
    onSetStatus(active.id, status);
    if (safeIdx < deck.length - 1) {
      setCurrentIdx(safeIdx + 1);
      setFlipped(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-view-enter">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
            Revision Flashcards
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Flip cards to test definitions, syntax, key comparisons, and exam traps.
          </p>
        </div>
        <div className="flex items-center gap-4 text-xs font-medium tabular-nums">
          <span className="text-emerald-600 dark:text-emerald-400">{knownCount} known</span>
          <span className="text-amber-600 dark:text-amber-400">{reviewCount} need revision</span>
          <span className="text-slate-500 dark:text-slate-400">{flashcards.length} total</span>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => { setModuleFilter('all'); setCurrentIdx(0); setFlipped(false); }}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg border cursor-pointer ${
              moduleFilter === 'all'
                ? 'bg-indigo-600 text-white border-indigo-600'
                : 'bg-white dark:bg-[#111827] border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
            }`}
          >
            All
          </button>
          {postMidtermModules.map(m => (
            <button
              key={m.id}
              type="button"
              onClick={() => { setModuleFilter(m.id); setCurrentIdx(0); setFlipped(false); }}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg border cursor-pointer ${
                moduleFilter === m.id
                  ? 'bg-indigo-600 text-white border-indigo-600'
                  : 'bg-white dark:bg-[#111827] border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              M{m.number}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <select
            aria-label="Filter flashcards by mastery status"
            value={statusFilter}
            onChange={e => {
              setStatusFilter(e.target.value as 'all' | 'known' | 'review' | 'unseen');
              setCurrentIdx(0);
              setFlipped(false);
            }}
            className="px-3 py-1.5 text-xs font-medium rounded-lg bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 focus:outline-none"
          >
            <option value="all">All Cards</option>
            <option value="review">Need Revision</option>
            <option value="known">Known</option>
            <option value="unseen">Unreviewed</option>
          </select>

          <button
            type="button"
            onClick={handleShuffle}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <Shuffle className="w-3.5 h-3.5" />
            Shuffle
          </button>
        </div>
      </div>

      {/* Flashcard Stage */}
      {!active ? (
        <div className="rounded-2xl p-12 text-center bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 space-y-3">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            No flashcards match this filter combination.
          </p>
          <button
            type="button"
            onClick={() => { setModuleFilter('all'); setStatusFilter('all'); }}
            className="px-4 py-2 text-xs font-semibold rounded-lg bg-indigo-600 text-white cursor-pointer"
          >
            Show All Cards
          </button>
        </div>
      ) : (
        <div className="space-y-5">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            <span>
              Card {safeIdx + 1} of {deck.length} · Module {getModuleById(active.moduleId)?.number} · {active.category}
            </span>
            <span>
              {statusMap[active.id] === 'known'
                ? 'Marked Known'
                : statusMap[active.id] === 'review'
                ? 'Need Revision'
                : 'Unreviewed'}
            </span>
          </div>

          <div className="flashcard-scene h-[300px] sm:h-[320px] w-full">
            <div
              role="button"
              tabIndex={0}
              onClick={() => setFlipped(f => !f)}
              onKeyDown={e => (e.key === ' ' || e.key === 'Enter') && (e.preventDefault(), setFlipped(f => !f))}
              className={`flashcard-inner cursor-pointer ${flipped ? 'is-flipped' : ''}`}
            >
              {/* Front Face */}
              <div className="flashcard-face rounded-2xl p-8 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 flex flex-col justify-between shadow-sm">
                <div className="flex items-center justify-between text-xs text-indigo-600 dark:text-indigo-400 font-semibold">
                  <span>Question</span>
                  <span className="inline-flex items-center gap-1 text-slate-400 font-normal">
                    <RefreshCw className="w-3.5 h-3.5" />
                    Click to flip
                  </span>
                </div>
                <div className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white text-center leading-snug">
                  {active.front}
                </div>
                <div className="text-xs text-center text-slate-400">
                  {active.category}
                </div>
              </div>

              {/* Back Face */}
              <div className="flashcard-face flashcard-back rounded-2xl p-8 bg-gradient-to-br from-[#141c38] to-[#2e1e5a] border border-indigo-700/50 text-white flex flex-col justify-between shadow-sm">
                <div className="flex items-center justify-between text-xs text-indigo-200 font-semibold">
                  <span>Answer</span>
                  <span className="inline-flex items-center gap-1 text-indigo-200/80 font-normal">
                    <RefreshCw className="w-3.5 h-3.5" />
                    Click to flip back
                  </span>
                </div>
                <div className="space-y-3 text-center">
                  <p className="text-base sm:text-lg leading-relaxed text-slate-100">
                    {active.back}
                  </p>
                  {active.codeSnippet && (
                    <pre className="inline-block text-left text-xs font-mono p-3 rounded-lg bg-slate-950/60 border border-white/10 text-emerald-300">
                      {active.codeSnippet}
                    </pre>
                  )}
                </div>
                <div className="text-xs text-center text-indigo-200/70">
                  Rate your recall below
                </div>
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => handleMove(-1)}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Previous
            </button>

            <div className="flex items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => handleMark('review')}
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg border border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/30 text-amber-800 dark:text-amber-300 text-sm font-semibold hover:bg-amber-100 dark:hover:bg-amber-950/50 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Need Revision
              </button>
              <button
                type="button"
                onClick={() => handleMark('known')}
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4" />
                Mark as Known
              </button>
            </div>

            <button
              type="button"
              onClick={() => handleMove(1)}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              Next
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
