import React, { useState } from 'react';
import { GitBranch, PlayCircle } from 'lucide-react';
import { allFlowDiagrams } from '../data/flowDiagrams';
import { FlowCategory } from '../types/course';
import { FlowDiagramPlayer } from './FlowDiagramPlayer';
import {
  ArrayMethodsAnimator,
  DomTransformationAnimator,
  EventPropagationAnimator,
  FetchApiAnimator,
  LoopIterationAnimator,
  PromiseStateAnimator
} from './AnimatedSimulators';

interface VisualLabViewProps {
  onExploreDiagram?: (title: string) => void;
}

const CATEGORIES: ('All' | FlowCategory)[] = [
  'All',
  'JavaScript',
  'DOM',
  'Web Working',
  'Storage & Cookies'
];

export function VisualLabView({ onExploreDiagram }: VisualLabViewProps) {
  const [section, setSection] = useState<'diagrams' | 'simulators'>('diagrams');
  const [cat, setCat] = useState<'All' | FlowCategory>('All');
  const [selectedId, setSelectedId] = useState<string>(allFlowDiagrams[0].id);

  const visible =
    cat === 'All' ? allFlowDiagrams : allFlowDiagrams.filter(d => d.category === cat);
  const activeDiagram =
    visible.find(d => d.id === selectedId) || visible[0] || allFlowDiagrams[0];

  return (
    <div className="space-y-6 animate-view-enter">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
            Visual Flow Diagrams &amp; Animations
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            See how JavaScript, the DOM, HTTP APIs, and browser storage actually execute step by step.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-200/70 dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shrink-0 self-start">
          <button
            type="button"
            onClick={() => setSection('diagrams')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg cursor-pointer whitespace-nowrap ${
              section === 'diagrams'
                ? 'bg-white dark:bg-indigo-600 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            <GitBranch className="w-3.5 h-3.5" />
            Flow Diagrams ({allFlowDiagrams.length})
          </button>
          <button
            type="button"
            onClick={() => setSection('simulators')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg cursor-pointer whitespace-nowrap ${
              section === 'simulators'
                ? 'bg-white dark:bg-indigo-600 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            <PlayCircle className="w-3.5 h-3.5" />
            Animated Simulators (6)
          </button>
        </div>
      </div>

      {section === 'diagrams' ? (
        <div className="space-y-5">
          {/* Category Filters */}
          <div className="flex flex-wrap items-center gap-1.5">
            {CATEGORIES.map(c => (
              <button
                key={c}
                type="button"
                onClick={() => {
                  setCat(c);
                  const first = c === 'All' ? allFlowDiagrams[0] : allFlowDiagrams.find(d => d.category === c);
                  if (first) setSelectedId(first.id);
                }}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg border cursor-pointer transition-colors whitespace-nowrap ${
                  cat === c
                    ? 'bg-indigo-600 text-white border-indigo-600'
                    : 'bg-white dark:bg-[#111827] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-indigo-400'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
            {/* Diagram Picker List */}
            <div className="xl:col-span-4 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-1 gap-2 max-h-[680px] overflow-y-auto thin-scroll pr-1">
              {visible.map(d => {
                const isSelected = d.id === activeDiagram.id;
                return (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => setSelectedId(d.id)}
                    className={`w-full text-left p-3.5 rounded-xl border transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-indigo-50 dark:bg-indigo-500/15 border-indigo-400 dark:border-indigo-500/70'
                        : 'bg-white dark:bg-[#111827] border-slate-200 dark:border-slate-800 hover:border-indigo-300'
                    }`}
                  >
                    <div className="text-[11px] font-medium text-indigo-600 dark:text-indigo-400">
                      {d.category} · {d.stepOrder.length} steps
                    </div>
                    <div className="text-sm font-bold text-slate-900 dark:text-white mt-0.5">
                      {d.title}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Diagram Stage */}
            <div className="xl:col-span-8">
              <FlowDiagramPlayer diagram={activeDiagram} onExplore={onExploreDiagram} />
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
          <DomTransformationAnimator />
          <EventPropagationAnimator />
          <LoopIterationAnimator />
          <ArrayMethodsAnimator />
          <FetchApiAnimator />
          <PromiseStateAnimator />
        </div>
      )}
    </div>
  );
}
