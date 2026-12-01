'use client';

import { Check, Copy } from 'lucide-react';
import { useState } from 'react';

type Tab = { id: string; label: string; file: string; code: string };

const TABS: Tab[] = [
  {
    id: 'mcp',
    label: 'Use Optic from Claude',
    file: 'claude_desktop_config.json',
    code: `{
  "mcpServers": {
    "optic": {
      "command": "npx",
      "args": [
        "-y",
        "mcp-remote",
        "https://YOUR-OPTIC-ORIGIN/api/mcp"
      ]
    }
  }
}`,
  },
];

/** Tiny, dependency-free token colouring so the hero snippet reads like a real editor. */
function highlight(code: string) {
  const out: React.ReactNode[] = [];
  const re = /("(?:[^"\\]|\\.)*")(\s*:)?|\b(curl|npx)\b|(-[A-Za-z]|--[a-z-]+)\b/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(code))) {
    if (m.index > last) out.push(code.slice(last, m.index));
    if (m[1]) {
      out.push(
        <span key={i++} className={m[2] ? 'tk-key' : 'tk-str'}>
          {m[1]}
        </span>,
      );
      if (m[2]) out.push(m[2]);
    } else if (m[3]) {
      out.push(<span key={i++} className="tk-fn">{m[3]}</span>);
    } else if (m[4]) {
      out.push(<span key={i++} className="tk-flag">{m[4]}</span>);
    }
    last = re.lastIndex;
  }
  out.push(code.slice(last));
  return out;
}

export function CodeTabs() {
  const [active, setActive] = useState(TABS[0].id);
  const [copied, setCopied] = useState(false);
  const tab = TABS.find((t) => t.id === active)!;

  return (
    <div className="codecard">
      <div className="codecard-tabs" role="tablist">
        {TABS.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={t.id === active}
            onClick={() => setActive(t.id)}
            className={t.id === active ? 'is-active' : ''}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div className="codecard-body">
        <div className="codecard-file">
          <span>{tab.file}</span>
          <button
            type="button"
            aria-label="Copy code"
            onClick={async () => {
              await navigator.clipboard.writeText(tab.code);
              setCopied(true);
              setTimeout(() => setCopied(false), 1600);
            }}
          >
            {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
          </button>
        </div>
        <pre>
          <code>{highlight(tab.code)}</code>
        </pre>
      </div>
    </div>
  );
}
