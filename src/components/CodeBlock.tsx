import React, { useState } from 'react';
import { Check, Copy, Play } from 'lucide-react';

interface CodeBlockProps {
  code: string;
  label?: string;
  language?: 'js' | 'html' | 'http' | 'json' | 'text';
  onTryInPlayground?: (code: string) => void;
  className?: string;
}

const JS_KEYWORDS = new Set([
  'const', 'let', 'var', 'function', 'return', 'if', 'else', 'for', 'while', 'do',
  'switch', 'case', 'break', 'continue', 'default', 'try', 'catch', 'finally',
  'throw', 'new', 'class', 'extends', 'super', 'import', 'export', 'from', 'of',
  'in', 'async', 'await', 'typeof', 'instanceof', 'this', 'static', 'delete', 'void'
]);

const JS_LITERALS = new Set(['true', 'false', 'null', 'undefined', 'NaN', 'Infinity']);

function tokenizeLine(line: string, language: string): React.ReactNode[] {
  if (language === 'text' || language === 'http') {
    return [line];
  }

  const nodes: React.ReactNode[] = [];
  let i = 0;
  let key = 0;

  while (i < line.length) {
    // Line comment
    if (line[i] === '/' && line[i + 1] === '/') {
      nodes.push(
        <span key={key++} className="text-slate-400 dark:text-slate-500 italic">
          {line.slice(i)}
        </span>
      );
      break;
    }

    // HTML comment
    if (language === 'html' && line.slice(i, i + 4) === '<!--') {
      const end = line.indexOf('-->', i + 4);
      const slice = end === -1 ? line.slice(i) : line.slice(i, end + 3);
      nodes.push(
        <span key={key++} className="text-slate-400 dark:text-slate-500 italic">
          {slice}
        </span>
      );
      i += slice.length;
      continue;
    }

    // String literals ("", '', ``)
    const ch = line[i];
    if (ch === '"' || ch === "'" || ch === '`') {
      let j = i + 1;
      while (j < line.length) {
        if (line[j] === '\\') {
          j += 2;
          continue;
        }
        if (line[j] === ch) {
          j++;
          break;
        }
        j++;
      }
      nodes.push(
        <span key={key++} className="text-emerald-300">
          {line.slice(i, j)}
        </span>
      );
      i = j;
      continue;
    }

    // Numbers
    if (/\d/.test(ch) && (i === 0 || !/[a-zA-Z_$]/.test(line[i - 1]))) {
      let j = i;
      while (j < line.length && /[\d._]/.test(line[j])) j++;
      nodes.push(
        <span key={key++} className="text-amber-300">
          {line.slice(i, j)}
        </span>
      );
      i = j;
      continue;
    }

    // Identifiers / keywords
    if (/[a-zA-Z_$]/.test(ch)) {
      let j = i;
      while (j < line.length && /[a-zA-Z0-9_$]/.test(line[j])) j++;
      const word = line.slice(i, j);
      if (JS_KEYWORDS.has(word)) {
        nodes.push(
          <span key={key++} className="text-violet-300 font-medium">
            {word}
          </span>
        );
      } else if (JS_LITERALS.has(word)) {
        nodes.push(
          <span key={key++} className="text-amber-300">
            {word}
          </span>
        );
      } else if (line[j] === '(') {
        nodes.push(
          <span key={key++} className="text-sky-300">
            {word}
          </span>
        );
      } else {
        nodes.push(<span key={key++}>{word}</span>);
      }
      i = j;
      continue;
    }

    // Punctuation / operators
    nodes.push(<span key={key++}>{ch}</span>);
    i++;
  }

  return nodes;
}

export function CodeBlock({
  code,
  label,
  language = 'js',
  onTryInPlayground,
  className = ''
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard fallback ignored safely
    }
  };

  const lines = code.split('\n');

  return (
    <div className={`rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-[#0b1120] text-slate-200 ${className}`}>
      <div className="flex items-center justify-between gap-3 px-4 py-2.5 bg-[#0f172a] border-b border-slate-800/90">
        <span className="text-xs font-medium text-slate-400 truncate">
          {label || (language === 'js' ? 'JavaScript' : language.toUpperCase())}
        </span>
        <div className="flex items-center gap-2 shrink-0">
          {onTryInPlayground && (
            <button
              type="button"
              onClick={() => onTryInPlayground(code)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-indigo-300 hover:text-white bg-indigo-500/15 hover:bg-indigo-500/30 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Play className="w-3 h-3" />
              Run in Playground
            </button>
          )}
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>
      </div>
      <div className="overflow-x-auto thin-scroll p-4 text-[13px] leading-relaxed font-mono">
        <table className="w-full border-collapse">
          <tbody>
            {lines.map((line, idx) => (
              <tr key={idx}>
                <td className="select-none pr-4 text-right text-slate-600 tabular-nums align-top w-8">
                  {idx + 1}
                </td>
                <td className="whitespace-pre text-slate-100">
                  {tokenizeLine(line, language)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
