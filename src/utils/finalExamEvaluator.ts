import { FinalExamQuestion } from '../types/course';

export type FinalAnswerValue =
  | number // mcq, true-false, scenario
  | number[] // multi-select
  | string // output, calculation, short-diff, debug-rewrite, programming
  | string[] // fill-blank, complete-code, arrange-code, flow-diagram order
  | Record<string, string>; // matching (prompt -> match), compare (rowIdx -> text)

export interface FinalEvalResult {
  earned: number;
  maxMarks: number;
  isCorrect: boolean;
  isPartial: boolean;
  isAnswered: boolean;
  feedbackNote?: string;
}

function norm(s: string): string {
  return s.trim().replace(/\s+/g, ' ').toLowerCase();
}

export function deterministicShuffle<T>(items: T[], seed: string): T[] {
  const arr = [...items];
  let hash = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  for (let i = arr.length - 1; i > 0; i--) {
    hash ^= i * 2654435761;
    hash = Math.imul(hash, 16777619);
    const j = Math.abs(hash) % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function evaluateFinalAnswer(
  q: FinalExamQuestion,
  value: FinalAnswerValue | undefined,
  maxMarks = q.marks
): FinalEvalResult {
  if (value === undefined || value === null) {
    return { earned: 0, maxMarks, isCorrect: false, isPartial: false, isAnswered: false };
  }

  switch (q.format) {
    case 'mcq':
    case 'true-false':
    case 'scenario': {
      const answered = typeof value === 'number';
      const correct = answered && value === q.correctIndex;
      return {
        earned: correct ? maxMarks : 0,
        maxMarks,
        isCorrect: correct,
        isPartial: false,
        isAnswered: answered
      };
    }

    case 'multi-select': {
      const picked = Array.isArray(value) ? [...(value as number[])].sort((a, b) => a - b) : [];
      if (picked.length === 0) {
        return { earned: 0, maxMarks, isCorrect: false, isPartial: false, isAnswered: false };
      }
      const target = [...(q.correctIndices || [])].sort((a, b) => a - b);
      const exact = picked.length === target.length && picked.every((v, i) => v === target[i]);
      const rightHits = picked.filter(v => target.includes(v)).length;
      const wrongHits = picked.filter(v => !target.includes(v)).length;
      const partial = !exact && rightHits > 0 && wrongHits === 0;
      const earned = exact
        ? maxMarks
        : partial
        ? Math.max(0, Math.round((rightHits / target.length) * maxMarks * 2) / 2)
        : 0;
      return {
        earned,
        maxMarks,
        isCorrect: exact,
        isPartial: partial,
        isAnswered: true,
        feedbackNote: exact
          ? 'All correct options selected.'
          : partial
          ? `Partially correct (${rightHits}/${target.length} selected).`
          : 'Selection includes incorrect option(s).'
      };
    }

    case 'output':
    case 'calculation': {
      const raw = typeof value === 'string' ? norm(value) : '';
      if (!raw) return { earned: 0, maxMarks, isCorrect: false, isPartial: false, isAnswered: false };
      const accepted = (q.acceptedAnswers || (q.expectedOutput ? [q.expectedOutput] : [])).map(norm);
      const ok = accepted.includes(raw);
      return { earned: ok ? maxMarks : 0, maxMarks, isCorrect: ok, isPartial: false, isAnswered: true };
    }

    case 'fill-blank':
    case 'complete-code': {
      const entries = Array.isArray(value) ? (value as string[]) : [];
      const blanks = q.acceptedBlanks || [];
      const anyFilled = entries.some(v => v && v.trim().length > 0);
      if (!anyFilled) {
        return { earned: 0, maxMarks, isCorrect: false, isPartial: false, isAnswered: false };
      }
      let matched = 0;
      blanks.forEach((allowed, i) => {
        const userVal = norm(entries[i] || '');
        if (allowed.some(a => norm(a) === userVal)) matched++;
      });
      const allRight = blanks.length > 0 && matched === blanks.length;
      const earned = Math.round(((matched / Math.max(1, blanks.length)) * maxMarks) * 2) / 2;
      return {
        earned,
        maxMarks,
        isCorrect: allRight,
        isPartial: !allRight && matched > 0,
        isAnswered: true,
        feedbackNote: `${matched}/${blanks.length} blank(s) matched.`
      };
    }

    case 'matching': {
      const map = typeof value === 'object' && !Array.isArray(value) ? (value as Record<string, string>) : {};
      const pairs = q.pairs || [];
      const answeredCount = pairs.filter(p => (map[p.prompt] || '').trim().length > 0).length;
      if (answeredCount === 0) {
        return { earned: 0, maxMarks, isCorrect: false, isPartial: false, isAnswered: false };
      }
      const matched = pairs.filter(p => map[p.prompt] === p.match).length;
      const allRight = matched === pairs.length;
      const earned = Math.round(((matched / Math.max(1, pairs.length)) * maxMarks) * 2) / 2;
      return {
        earned,
        maxMarks,
        isCorrect: allRight,
        isPartial: !allRight && matched > 0,
        isAnswered: true,
        feedbackNote: `${matched}/${pairs.length} pair(s) matched correctly.`
      };
    }

    case 'arrange-code': {
      const chosen = Array.isArray(value) ? (value as string[]) : [];
      if (chosen.length === 0) {
        return { earned: 0, maxMarks, isCorrect: false, isPartial: false, isAnswered: false };
      }
      const requiredCount = q.requiredOrderCount ?? (q.orderedLines || []).length;
      const expected = (q.orderedLines || []).slice(0, requiredCount);
      let hits = 0;
      for (let i = 0; i < expected.length; i++) {
        if (chosen[i] === expected[i]) hits++;
      }
      const allRight = chosen.length === expected.length && hits === expected.length;
      const earned = allRight ? maxMarks : hits > 0 ? Math.round((hits / expected.length) * maxMarks * 2) / 2 : 0;
      return {
        earned,
        maxMarks,
        isCorrect: allRight,
        isPartial: !allRight && hits > 0,
        isAnswered: true,
        feedbackNote: `${hits}/${expected.length} statement(s) in exact position.`
      };
    }

    case 'flow-diagram': {
      const chosen = Array.isArray(value) ? (value as string[]) : [];
      if (chosen.length === 0) {
        return { earned: 0, maxMarks, isCorrect: false, isPartial: false, isAnswered: false };
      }
      const expected = (q.diagramSteps || []).map(s => s.label);
      let hits = 0;
      for (let i = 0; i < expected.length; i++) {
        if (chosen[i] === expected[i]) hits++;
      }
      const allRight = chosen.length === expected.length && hits === expected.length;
      const earned = allRight ? maxMarks : hits > 0 ? Math.round((hits / expected.length) * maxMarks * 2) / 2 : 0;
      return {
        earned,
        maxMarks,
        isCorrect: allRight,
        isPartial: !allRight && hits > 0,
        isAnswered: true,
        feedbackNote: `${hits}/${expected.length} diagram stage(s) in exact order.`
      };
    }

    case 'compare': {
      const map = typeof value === 'object' && !Array.isArray(value) ? (value as Record<string, string>) : {};
      const rows = q.compareRows || [];
      let totalCells = 0;
      let filled = 0;
      let matched = 0;
      rows.forEach((row, idx) => {
        if (row.blankCol === 'A' || row.blankCol === 'both') {
          totalCells++;
          const v = norm(map[`${idx}-A`] || '');
          if (v) filled++;
          if (v === norm(row.colA)) matched++;
        }
        if (row.blankCol === 'B' || row.blankCol === 'both') {
          totalCells++;
          const v = norm(map[`${idx}-B`] || '');
          if (v) filled++;
          if (v === norm(row.colB)) matched++;
        }
      });
      if (filled === 0) {
        return { earned: 0, maxMarks, isCorrect: false, isPartial: false, isAnswered: false };
      }
      const allRight = totalCells > 0 && matched === totalCells;
      const earned = Math.round(((matched / Math.max(1, totalCells)) * maxMarks) * 2) / 2;
      return {
        earned,
        maxMarks,
        isCorrect: allRight,
        isPartial: !allRight && matched > 0,
        isAnswered: true,
        feedbackNote: `${matched}/${totalCells} comparison cell(s) correct.`
      };
    }

    case 'short-diff':
    case 'debug-rewrite':
    case 'programming': {
      const text = typeof value === 'string' ? value.trim() : '';
      if (!text) return { earned: 0, maxMarks, isCorrect: false, isPartial: false, isAnswered: false };
      const low = text.toLowerCase();
      const keywords = q.rubricKeywords || [];
      if (keywords.length === 0) {
        const ok = text.length > 15;
        return { earned: ok ? maxMarks : 0, maxMarks, isCorrect: ok, isPartial: false, isAnswered: true };
      }
      const hits = keywords.filter(k => low.includes(k.toLowerCase())).length;
      const ratio = hits / keywords.length;
      const isCorrect = ratio >= 0.6;
      const isPartial = !isCorrect && ratio >= 0.25;
      const earned = isCorrect ? maxMarks : isPartial ? Math.round(maxMarks * 0.5 * 2) / 2 : 0;
      return {
        earned,
        maxMarks,
        isCorrect,
        isPartial,
        isAnswered: true,
        feedbackNote: `Rubric check: matched ${hits}/${keywords.length} key concept(s).`
      };
    }
  }
}
