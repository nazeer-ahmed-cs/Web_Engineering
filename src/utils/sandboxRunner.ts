export interface SandboxMessage {
  runId: string;
  type: 'log' | 'warn' | 'error' | 'clear' | 'done';
  text?: string;
}

const SHARED_CONSOLE_BRIDGE = (safeRunId: string) => `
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
`;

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
  ${SHARED_CONSOLE_BRIDGE(safeRunId)}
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

/**
 * Generates a complete isolated HTML + CSS + JS live preview sandbox document.
 * Runs inside `<iframe sandbox="allow-scripts">` (NO `allow-same-origin`).
 */
export function buildWebSandboxSrcDoc(html: string, css: string, js: string, runId: string): string {
  const safeRunId = JSON.stringify(runId);
  const safeJs = JSON.stringify(js);
  const safeCss = css.replace(/<\/style/gi, '<\\/style');

  return `<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <style>
    body {
      font-family: system-ui, -apple-system, sans-serif;
      margin: 0;
      padding: 16px;
      color: #0f172a;
      background: #ffffff;
    }
    ${safeCss}
  </style>
</head>
<body>
  ${html}
  <script>
  (function() {
    ${SHARED_CONSOLE_BRIDGE(safeRunId)}
    try {
      const fn = new Function(${safeJs});
      fn();
    } catch (err) {
      send('error', formatArg(err));
    }
    setTimeout(() => send('done', ''), 280);
  })();
  </script>
</body>
</html>`;
}
