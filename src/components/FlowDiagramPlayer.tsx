import React, { useState, useEffect, useMemo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Play, Pause, ChevronLeft, ChevronRight, RotateCcw, Lightbulb } from 'lucide-react';
import { FlowDiagramData, FlowNode } from '../types/course';
import { CodeBlock } from './CodeBlock';

interface FlowDiagramPlayerProps {
  diagram: FlowDiagramData;
  compact?: boolean;
  onExplore?: (title: string) => void;
}

const NODE_COLORS: Record<
  FlowNode['color'],
  { stroke: string; activeBg: string; idleBg: string; badge: string }
> = {
  indigo: { stroke: '#6366f1', activeBg: 'rgba(99,102,241,0.18)', idleBg: 'rgba(99,102,241,0.06)', badge: '#4f46e5' },
  violet: { stroke: '#8b5cf6', activeBg: 'rgba(139,92,246,0.18)', idleBg: 'rgba(139,92,246,0.06)', badge: '#7c3aed' },
  sky: { stroke: '#0ea5e9', activeBg: 'rgba(14,165,233,0.18)', idleBg: 'rgba(14,165,233,0.06)', badge: '#0284c7' },
  emerald: { stroke: '#10b981', activeBg: 'rgba(16,185,129,0.18)', idleBg: 'rgba(16,185,129,0.06)', badge: '#059669' },
  amber: { stroke: '#f59e0b', activeBg: 'rgba(245,158,11,0.18)', idleBg: 'rgba(245,158,11,0.06)', badge: '#d97706' },
  rose: { stroke: '#f43f5e', activeBg: 'rgba(244,63,94,0.18)', idleBg: 'rgba(244,63,94,0.06)', badge: '#e11d48' },
  slate: { stroke: '#64748b', activeBg: 'rgba(100,116,139,0.2)', idleBg: 'rgba(100,116,139,0.08)', badge: '#475569' }
};

export function FlowDiagramPlayer({ diagram, compact = false, onExplore }: FlowDiagramPlayerProps) {
  const prefersReduced = useReducedMotion();
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState<0.5 | 1 | 2>(1);
  const [exploredSent, setExploredSent] = useState<string | null>(null);

  useEffect(() => {
    setStepIdx(0);
    setPlaying(false);
  }, [diagram.id]);

  const totalSteps = diagram.stepOrder.length;

  useEffect(() => {
    if (!playing || prefersReduced) return;
    const delayMs = Math.round(1900 / speed);
    const id = window.setInterval(() => {
      setStepIdx(prev => {
        if (prev >= totalSteps - 1) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, delayMs);
    return () => window.clearInterval(id);
  }, [playing, speed, totalSteps, prefersReduced]);

  const activeNodeId = diagram.stepOrder[stepIdx];
  const nodeMap = useMemo(() => {
    const map: Record<string, FlowNode> = {};
    diagram.nodes.forEach(n => {
      map[n.id] = n;
    });
    return map;
  }, [diagram.nodes]);

  const activeNode = nodeMap[activeNodeId] || diagram.nodes[0];

  const notifyExplore = () => {
    if (onExplore && exploredSent !== diagram.id) {
      setExploredSent(diagram.id);
      onExplore(diagram.title);
    }
  };

  const handleTogglePlay = () => {
    notifyExplore();
    if (!playing && stepIdx >= totalSteps - 1) {
      setStepIdx(0);
    }
    setPlaying(p => !p);
  };

  const handleSelectNode = (node: FlowNode) => {
    notifyExplore();
    const orderIdx = diagram.stepOrder.indexOf(node.id);
    if (orderIdx !== -1) setStepIdx(orderIdx);
    setPlaying(false);
  };

  const buildEdgePath = (fromNode: FlowNode, toNode: FlowNode, curved?: 'up' | 'down' | 'loop-bottom') => {
    const fw = fromNode.width ?? 150;
    const fh = fromNode.height ?? 72;
    const tw = toNode.width ?? 150;
    const th = toNode.height ?? 72;

    const fxCenter = fromNode.x + fw / 2;
    const fyCenter = fromNode.y + fh / 2;
    const txCenter = toNode.x + tw / 2;
    const tyCenter = toNode.y + th / 2;

    let x1 = fromNode.x + fw;
    let y1 = fyCenter;
    let x2 = toNode.x;
    let y2 = tyCenter;

    if (txCenter < fxCenter && Math.abs(tyCenter - fyCenter) < 40) {
      x1 = fromNode.x;
      x2 = toNode.x + tw;
    } else if (Math.abs(txCenter - fxCenter) < 55) {
      x1 = fxCenter;
      x2 = txCenter;
      y1 = tyCenter > fyCenter ? fromNode.y + fh : fromNode.y;
      y2 = tyCenter > fyCenter ? toNode.y : toNode.y + th;
    } else if (txCenter < fxCenter) {
      x1 = fxCenter;
      y1 = tyCenter > fyCenter ? fromNode.y + fh : fromNode.y;
      x2 = toNode.x + tw;
      y2 = tyCenter;
    }

    const mx = (x1 + x2) / 2;
    const my = (y1 + y2) / 2;
    const bend = curved === 'up' ? -36 : curved === 'down' ? 42 : curved === 'loop-bottom' ? 70 : 0;

    if (bend !== 0) {
      return {
        d: `M ${x1} ${y1} Q ${mx} ${my + bend} ${x2} ${y2}`,
        lx: mx,
        ly: my + bend * 0.55 - 6
      };
    }

    return {
      d: `M ${x1} ${y1} L ${x2} ${y2}`,
      lx: mx,
      ly: my - 8
    };
  };

  const markerId = `arrow-${diagram.id}`;
  const markerActiveId = `arrow-active-${diagram.id}`;

  return (
    <div className={`rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 overflow-hidden`}>
      {/* Header */}
      <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="text-xs text-indigo-600 dark:text-indigo-400 font-medium">
            {diagram.category} · Interactive Flow Diagram
          </div>
          <h3 className={`${compact ? 'text-base' : 'text-lg'} font-bold text-slate-900 dark:text-white mt-0.5`}>
            {diagram.title}
          </h3>
          {!compact && (
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-2xl leading-relaxed">
              {diagram.description}
            </p>
          )}
        </div>
        <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 tabular-nums shrink-0">
          Step {stepIdx + 1} / {totalSteps}
        </div>
      </div>

      {/* Controls Bar */}
      <div className="px-5 py-3 bg-slate-50 dark:bg-[#0d1322] border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleTogglePlay}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
          >
            {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {playing ? 'Pause' : stepIdx >= totalSteps - 1 ? 'Replay' : 'Play Animation'}
          </button>

          <button
            type="button"
            disabled={stepIdx === 0}
            onClick={() => { setPlaying(false); setStepIdx(s => Math.max(0, s - 1)); }}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#111827] text-xs font-medium text-slate-700 dark:text-slate-200 disabled:opacity-40 cursor-pointer whitespace-nowrap"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            Previous
          </button>

          <button
            type="button"
            disabled={stepIdx >= totalSteps - 1}
            onClick={() => { notifyExplore(); setPlaying(false); setStepIdx(s => Math.min(totalSteps - 1, s + 1)); }}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#111827] text-xs font-medium text-slate-700 dark:text-slate-200 disabled:opacity-40 cursor-pointer whitespace-nowrap"
          >
            Next Step
            <ChevronRight className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={() => { setPlaying(false); setStepIdx(0); }}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#111827] text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>

        <div className="flex items-center gap-1.5 text-xs">
          <span className="text-slate-500 dark:text-slate-400">Speed</span>
          <div className="flex items-center p-0.5 rounded-lg bg-slate-200/70 dark:bg-slate-800/80">
            {([0.5, 1, 2] as const).map(s => (
              <button
                key={s}
                type="button"
                onClick={() => setSpeed(s)}
                className={`px-2 py-1 text-[11px] font-semibold rounded-md tabular-nums cursor-pointer ${
                  speed === s
                    ? 'bg-white dark:bg-indigo-600 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                {s}x
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* SVG Canvas */}
      <div className="p-4 sm:p-5 bg-[#f8fafc] dark:bg-[#090f1d] overflow-x-auto thin-scroll">
        <svg
          viewBox={`0 0 ${diagram.viewBoxWidth} ${diagram.viewBoxHeight}`}
          className="w-full min-w-[640px] h-auto select-none"
          role="img"
          aria-label={`Interactive flow diagram: ${diagram.title}`}
        >
          <defs>
            <marker
              id={markerId}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#94a3b8" />
            </marker>
            <marker
              id={markerActiveId}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#6366f1" />
            </marker>
          </defs>

          {/* Subtle dot grid */}
          <pattern id={`grid-${diagram.id}`} width="24" height="24" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="1" fill="rgba(148,163,184,0.18)" />
          </pattern>
          <rect width={diagram.viewBoxWidth} height={diagram.viewBoxHeight} fill={`url(#grid-${diagram.id})`} />

          {/* Edges */}
          {diagram.edges.map(edge => {
            const fromNode = nodeMap[edge.from];
            const toNode = nodeMap[edge.to];
            if (!fromNode || !toNode) return null;
            const { d, lx, ly } = buildEdgePath(fromNode, toNode, edge.curved);
            const isActive = edge.activeAtStep !== undefined && stepIdx >= edge.activeAtStep;
            const isCurrent = edge.activeAtStep === stepIdx;

            return (
              <g key={edge.id}>
                <path
                  d={d}
                  fill="none"
                  stroke={isActive ? '#6366f1' : '#94a3b8'}
                  strokeWidth={isCurrent ? 3 : 2}
                  strokeOpacity={isActive ? 0.95 : 0.45}
                  className={isCurrent && !prefersReduced ? 'animate-flow-edge' : ''}
                  markerEnd={`url(#${isActive ? markerActiveId : markerId})`}
                />
                {edge.label && (
                  <text
                    x={lx}
                    y={ly}
                    textAnchor="middle"
                    fontSize="11"
                    fontWeight="600"
                    fill={isActive ? '#6366f1' : '#64748b'}
                  >
                    {edge.label}
                  </text>
                )}
              </g>
            );
          })}

          {/* Nodes */}
          {diagram.nodes.map(node => {
            const w = node.width ?? 150;
            const h = node.height ?? 72;
            const palette = NODE_COLORS[node.color];
            const orderIdx = diagram.stepOrder.indexOf(node.id);
            const isActive = node.id === activeNodeId;
            const isVisited = orderIdx !== -1 && orderIdx < stepIdx;

            return (
              <g
                key={node.id}
                onClick={() => handleSelectNode(node)}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                aria-label={`${node.label}: ${node.title}`}
                onKeyDown={e => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleSelectNode(node);
                  }
                }}
              >
                {isActive && (
                  <rect
                    x={node.x - 4}
                    y={node.y - 4}
                    width={w + 8}
                    height={h + 8}
                    rx="16"
                    fill="none"
                    stroke={palette.stroke}
                    strokeWidth="2"
                    strokeOpacity="0.45"
                  />
                )}
                <rect
                  x={node.x}
                  y={node.y}
                  width={w}
                  height={h}
                  rx="12"
                  fill={isActive ? palette.activeBg : palette.idleBg}
                  stroke={palette.stroke}
                  strokeWidth={isActive ? 2.5 : isVisited ? 1.8 : 1.2}
                  strokeOpacity={isActive ? 1 : isVisited ? 0.8 : 0.45}
                />
                <text
                  x={node.x + w / 2}
                  y={node.y + (node.sublabel ? h / 2 - 4 : h / 2 + 4)}
                  textAnchor="middle"
                  fontSize="12.5"
                  fontWeight="700"
                  className="fill-slate-900 dark:fill-slate-100"
                >
                  {node.label}
                </text>
                {node.sublabel && (
                  <text
                    x={node.x + w / 2}
                    y={node.y + h / 2 + 14}
                    textAnchor="middle"
                    fontSize="10.5"
                    className="fill-slate-600 dark:fill-slate-400"
                  >
                    {node.sublabel}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
        <div className="mt-2 text-[11px] text-slate-500 dark:text-slate-400 text-center">
          Click any diagram node to jump directly to its explanation and code example.
        </div>
      </div>

      {/* Active Node Explanation Panel */}
      <motion.div
        key={activeNode.id}
        initial={prefersReduced ? false : { opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        className="p-5 border-t border-slate-200 dark:border-slate-800 space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="text-sm font-bold text-slate-900 dark:text-white">
            {activeNode.title}
          </h4>
          <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            Stage {stepIdx + 1} of {totalSteps}
          </span>
        </div>

        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          {activeNode.explanation}
        </p>

        {(activeNode.analogy || diagram.analogy) && (
          <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200/70 dark:border-amber-800/50 text-xs text-amber-950 dark:text-amber-200 leading-relaxed">
            <Lightbulb className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
            <span>
              <strong className="font-semibold">Real-world analogy: </strong>
              {activeNode.analogy || diagram.analogy}
            </span>
          </div>
        )}

        {activeNode.codeExample && (
          <CodeBlock code={activeNode.codeExample} label="Beginner Example" />
        )}
      </motion.div>
    </div>
  );
}
