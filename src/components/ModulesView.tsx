import React, { useMemo, useState } from 'react';
import { CheckCircle2, Circle, Search, Clock, ArrowRight } from 'lucide-react';
import {
  allTopics,
  courseModules,
  getModuleById,
  midtermModules,
  midtermTopics,
  postMidtermModules,
  postMidtermTopics
} from '../data/modules';
import { ExamPart } from '../types/course';

interface ModulesViewProps {
  initialModuleFilter: string | null;
  completedTopicIds: string[];
  onOpenTopic: (topicId: string) => void;
}

export function ModulesView({
  initialModuleFilter,
  completedTopicIds,
  onOpenTopic
}: ModulesViewProps) {
  const initialPart: 'all' | ExamPart = initialModuleFilter
    ? getModuleById(initialModuleFilter)?.examPart === 'midterm'
      ? 'midterm'
      : 'post-midterm'
    : 'all';

  const [partFilter, setPartFilter] = useState<'all' | ExamPart>(initialPart);
  const [selectedModule, setSelectedModule] = useState<string>(initialModuleFilter || 'all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'completed'>('all');
  const [search, setSearch] = useState('');

  const postDone = useMemo(
    () => postMidtermTopics.filter(t => completedTopicIds.includes(t.id)).length,
    [completedTopicIds]
  );
  const midDone = useMemo(
    () => midtermTopics.filter(t => completedTopicIds.includes(t.id)).length,
    [completedTopicIds]
  );

  const visibleModules = useMemo(() => {
    if (partFilter === 'post-midterm') return postMidtermModules;
    if (partFilter === 'midterm') return midtermModules;
    return courseModules;
  }, [partFilter]);

  const filteredTopics = useMemo(() => {
    const q = search.trim().toLowerCase();
    return allTopics.filter(topic => {
      const mod = getModuleById(topic.moduleId);
      if (partFilter !== 'all' && mod?.examPart !== partFilter) return false;
      if (selectedModule !== 'all' && topic.moduleId !== selectedModule) return false;
      const done = completedTopicIds.includes(topic.id);
      if (statusFilter === 'completed' && !done) return false;
      if (statusFilter === 'pending' && done) return false;
      if (q) {
        return `${topic.title} ${topic.summary}`.toLowerCase().includes(q);
      }
      return true;
    });
  }, [partFilter, selectedModule, statusFilter, search, completedTopicIds]);

  return (
    <div className="space-y-6 animate-view-enter">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
            Course Modules
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            All {allTopics.length} syllabus topics across {courseModules.length} modules ({postMidtermTopics.length} Post-Midterm · 70% share, {midtermTopics.length} Midterm · 30% share).
          </p>
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Filter topics..."
            className="w-full pl-9 pr-3 py-2 text-sm rounded-lg bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
          />
        </div>
      </div>

      {/* Confirmed 30/70 Part Switcher */}
      <div className="flex flex-wrap items-center gap-2 p-1 rounded-xl bg-slate-200/70 dark:bg-[#111827] border border-slate-200 dark:border-slate-800 w-fit">
        {[
          {
            id: 'all' as const,
            label: `All Syllabus (${allTopics.length})`,
            sub: `${postDone + midDone}/${allTopics.length}`
          },
          {
            id: 'post-midterm' as const,
            label: `Post-Midterm · 70% Priority (${postMidtermTopics.length})`,
            sub: `${postDone}/${postMidtermTopics.length}`
          },
          {
            id: 'midterm' as const,
            label: `Midterm · 30% Review (${midtermTopics.length})`,
            sub: `${midDone}/${midtermTopics.length}`
          }
        ].map(tab => (
          <button
            key={tab.id}
            type="button"
            onClick={() => {
              setPartFilter(tab.id);
              setSelectedModule('all');
            }}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer inline-flex items-center gap-2 ${
              partFilter === tab.id
                ? 'bg-white dark:bg-indigo-600 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <span>{tab.label}</span>
            <span className="text-[11px] opacity-80 tabular-nums">{tab.sub}</span>
          </button>
        ))}
      </div>

      {/* Module filter tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-slate-200/70 dark:bg-[#111827] border border-slate-200 dark:border-slate-800">
          <button
            type="button"
            onClick={() => setSelectedModule('all')}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
              selectedModule === 'all'
                ? 'bg-white dark:bg-indigo-600 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            All Modules
          </button>
          {visibleModules.map(mod => (
            <button
              key={mod.id}
              type="button"
              onClick={() => setSelectedModule(mod.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                selectedModule === mod.id
                  ? 'bg-white dark:bg-indigo-600 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {mod.examPart === 'midterm' ? 'Mid ' : ''}M{mod.number}: {mod.shortTitle}
            </button>
          ))}
        </div>

        {/* Status filter */}
        <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-200/70 dark:bg-[#111827] border border-slate-200 dark:border-slate-800">
          {(['all', 'pending', 'completed'] as const).map(st => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1 text-xs font-medium rounded-md capitalize transition-colors cursor-pointer ${
                statusFilter === st
                  ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Topics List */}
      {filteredTopics.length === 0 ? (
        <div className="rounded-xl p-12 text-center bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            No topics match the current filters.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {filteredTopics.map(topic => {
            const mod = getModuleById(topic.moduleId);
            const done = completedTopicIds.includes(topic.id);
            const isMid = mod?.examPart === 'midterm';
            return (
              <button
                key={topic.id}
                type="button"
                onClick={() => onOpenTopic(topic.id)}
                className="flex items-start justify-between gap-4 p-4 rounded-xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 hover:border-indigo-400 dark:hover:border-indigo-500/60 text-left transition-colors cursor-pointer group"
              >
                <div className="flex items-start gap-3 min-w-0">
                  {done ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 mt-0.5 shrink-0" />
                  ) : (
                    <Circle className="w-5 h-5 text-slate-300 dark:text-slate-600 mt-0.5 shrink-0" />
                  )}
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                      <span
                        className={`text-[10px] font-semibold px-1.5 py-0.5 rounded ${
                          isMid
                            ? 'bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300'
                            : 'bg-indigo-100 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300'
                        }`}
                      >
                        {isMid ? 'Midterm 30%' : 'Post-Mid 70%'}
                      </span>
                      <span>
                        Module {mod?.number} · Topic {topic.order} · {mod?.shortTitle}
                      </span>
                    </div>
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-white mt-1 group-hover:text-indigo-600 dark:group-hover:text-indigo-400">
                      {topic.title}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 line-clamp-2">
                      {topic.summary}
                    </p>
                    <div className="flex items-center gap-2 text-[11px] text-slate-400 mt-2">
                      <Clock className="w-3 h-3" />
                      <span>{topic.estimatedMinutes} min</span>
                      {topic.arrayMethodDetail && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>Full 10-point breakdown</span>
                        </>
                      )}
                      {topic.comparison && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>ES5 vs ES6</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-indigo-500 dark:text-slate-600 shrink-0 mt-1" />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
