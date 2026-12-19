import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Search, BookOpen, Trophy, Layers, X, ArrowRight } from 'lucide-react';
import { allTopics, getModuleById } from '../data/modules';
import { codingChallenges } from '../data/codingChallenges';
import { flashcards } from '../data/flashcards';
import { ViewMode } from '../types/course';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (view: ViewMode, targetId?: string) => void;
}

interface SearchHit {
  id: string;
  type: 'Topic' | 'Challenge' | 'Flashcard';
  title: string;
  subtitle: string;
  view: ViewMode;
  targetId?: string;
}

export function SearchModal({ open, onClose, onNavigate }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [open]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const results = useMemo<SearchHit[]>(() => {
    const q = query.trim().toLowerCase();
    const hits: SearchHit[] = [];

    for (const topic of allTopics) {
      const mod = getModuleById(topic.moduleId);
      const haystack = `${topic.title} ${topic.summary} ${topic.explanation} ${mod?.title ?? ''}`.toLowerCase();
      if (!q || haystack.includes(q)) {
        hits.push({
          id: topic.id,
          type: 'Topic',
          title: topic.title,
          subtitle: `Module ${mod?.number ?? ''} · ${mod?.shortTitle ?? ''} · ${topic.summary}`,
          view: 'topic',
          targetId: topic.id
        });
      }
    }

    if (q) {
      for (const ch of codingChallenges) {
        if (`${ch.title} ${ch.problemStatement} ${ch.difficulty}`.toLowerCase().includes(q)) {
          hits.push({
            id: ch.id,
            type: 'Challenge',
            title: ch.title,
            subtitle: `${ch.difficulty} Coding Challenge`,
            view: 'challenges',
            targetId: ch.id
          });
        }
      }
      for (const fc of flashcards) {
        if (`${fc.front} ${fc.back} ${fc.category}`.toLowerCase().includes(q)) {
          hits.push({
            id: fc.id,
            type: 'Flashcard',
            title: fc.front,
            subtitle: `Flashcard · ${fc.category}`,
            view: 'flashcards'
          });
        }
      }
    }

    return hits.slice(0, q ? 20 : 10);
  }, [query]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-[10vh] px-4">
      <div
        className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative w-full max-w-2xl rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden">
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-200 dark:border-slate-800">
          <Search className="w-4.5 h-4.5 text-slate-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search any CSC-352 topic, array method, DOM selector, ES6 feature..."
            className="flex-1 bg-transparent text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="p-1 rounded-md text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto thin-scroll p-2">
          {results.length === 0 ? (
            <div className="py-12 text-center text-sm text-slate-500 dark:text-slate-400">
              No syllabus topics match &ldquo;{query}&rdquo;. Try searching for <span className="font-medium text-slate-700 dark:text-slate-200">reduce</span>, <span className="font-medium text-slate-700 dark:text-slate-200">closures</span>, or <span className="font-medium text-slate-700 dark:text-slate-200">fetch</span>.
            </div>
          ) : (
            <div className="space-y-0.5">
              {results.map(hit => {
                const Icon = hit.type === 'Topic' ? BookOpen : hit.type === 'Challenge' ? Trophy : Layers;
                return (
                  <button
                    key={hit.id}
                    type="button"
                    onClick={() => {
                      onNavigate(hit.view, hit.targetId);
                      onClose();
                    }}
                    className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left hover:bg-slate-100 dark:hover:bg-slate-800/70 transition-colors cursor-pointer group"
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <Icon className="w-4 h-4 text-indigo-600 dark:text-indigo-400 mt-0.5 shrink-0" />
                      <div className="min-w-0">
                        <div className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">
                          {hit.title}
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                          {hit.type} · {hit.subtitle}
                        </div>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-indigo-500 dark:text-slate-600 shrink-0 transition-colors" />
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="px-4 py-2.5 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0d1322] flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
          <span>Showing {results.length} result{results.length === 1 ? '' : 's'}</span>
          <span>Press Esc to close</span>
        </div>
      </div>
    </div>
  );
}
