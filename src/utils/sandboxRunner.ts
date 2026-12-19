export interface SandboxMessage {
  runId: string;
  type: 'log' | 'warn' | 'error' | 'clear' | 'done';
  text?: string;
}

/**
 * Generates an isolated HTML document for a sandboxed iframe
 * (`sandbox="allow-scripts"` with NO `allow-same-origin`).
 * Arbitrary student JS runs completely isolated from the React host app.
 */
export function buildSandboxSrcDoc(userCode: string, runId: string, testScript?: string): string {
  const safeCode = JSON.stringify(userCode);
  const safeTest = testScript ? JSON.stringify(testScript) : 'null';
  const safeRunId = JSON.stringify(runId);

  return `<!doctype html>
<html>
<head><meta charset="utf-8" /></head>
<body>
<script>
(function() {
  const RUN_ID = ${safeRunId};
  const send = (type, text) => {
    parent.postMessage({ source: 'csc352-sandbox', runId: RUN_ID, type, text }, '*');
  };

  const formatArg = (arg) => {
    if (arg === undefined) return 'undefined';
    if (arg === null) return 'null';
    if (typeof arg === 'string') return arg;
    if (arg instanceof Error) return arg.name + ': ' + arg.message;
    if (typeof arg === 'function') return '[Function: ' + (arg.name || 'anonymous') + ']';
    if (typeof arg === 'object') {
      try {
        const seen = new WeakSet();
        return JSON.stringify(arg, function(k, v) {
          if (typeof v === 'object' && v !== null) {
            if (seen.has(v)) return '[Circular]';
            seen.add(v);
          }
          if (typeof v === 'function') return '[Function: ' + (v.name || 'anonymous') + ']';
          if (v === undefined) return 'undefined';
          return v;
        }, 2);
      } catch (e) {
        return String(arg);
      }
    }
    return String(arg);
  };

  console.log = (...args) => send('log', args.map(formatArg).join(' '));
  console.warn = (...args) => send('warn', args.map(formatArg).join(' '));
  console.error = (...args) => send('error', args.map(formatArg).join(' '));
  console.clear = () => send('clear', '');

  window.onerror = function(message, source, lineno, colno, error) {
    const label = error && error.name ? error.name + ': ' + error.message : String(message);
    send('error', label + (lineno ? ' (line ' + lineno + ')' : ''));
    return true;
  };

  window.onunhandledrejection = function(event) {
    const reason = event.reason;
    send('error', 'Unhandled Promise Rejection: ' + formatArg(reason));
  };

  try {
    const code = ${safeCode};
    const test = ${safeTest};
    const runner = new Function(code + (test ? '\\n;(' + 'function(){' + test + '})();' : ''));
    runner();
  } catch (err) {
    send('error', formatArg(err));
  }

  setTimeout(() => send('done', ''), 280);
})();
</script>
</body>
</html>`;
}
