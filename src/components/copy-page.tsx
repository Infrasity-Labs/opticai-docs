'use client';

import { Check, ChevronDown, Copy, ExternalLink, FileText } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from 'fumadocs-ui/components/ui/popover';
import { useCallback, useState } from 'react';

/** Split "Copy page" button with an "open in" menu, modelled on Vercel / Anthropic docs. */
export function CopyPage({ markdownUrl }: { markdownUrl: string }) {
  const [copied, setCopied] = useState(false);

  const copy = useCallback(async () => {
    const res = await fetch(markdownUrl);
    if (!res.ok) return;
    await navigator.clipboard.writeText(await res.text());
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }, [markdownUrl]);

  const ask = (base: string) => {
    const q = `Read ${window.location.origin}${window.location.pathname} and answer questions about it.`;
    return `${base}${encodeURIComponent(q)}`;
  };

  return (
    <div className="copy-page">
      <button type="button" onClick={copy} className="copy-page-main">
        {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
        {copied ? 'Copied' : 'Copy page'}
      </button>
      <Popover>
        <PopoverTrigger className="copy-page-caret" aria-label="More page actions">
          <ChevronDown className="size-3.5" />
        </PopoverTrigger>
        <PopoverContent align="end" className="copy-page-menu">
          <button type="button" onClick={copy}>
            <Copy className="size-4" />
            <span>
              <b>Copy page</b>
              <small>Copy as Markdown for LLMs</small>
            </span>
          </button>
          <a href={markdownUrl} target="_blank" rel="noreferrer">
            <FileText className="size-4" />
            <span>
              <b>View as Markdown</b>
              <small>Open this page as plain text</small>
            </span>
            <ExternalLink className="ml-auto size-3.5 opacity-50" />
          </a>
          <a onClick={(e) => (e.currentTarget.href = ask('https://chatgpt.com/?q='))} href="https://chatgpt.com/" target="_blank" rel="noreferrer">
            <ExternalLink className="size-4" />
            <span>
              <b>Open in ChatGPT</b>
              <small>Ask questions about this page</small>
            </span>
          </a>
          <a onClick={(e) => (e.currentTarget.href = ask('https://claude.ai/new?q='))} href="https://claude.ai/new" target="_blank" rel="noreferrer">
            <ExternalLink className="size-4" />
            <span>
              <b>Open in Claude</b>
              <small>Ask questions about this page</small>
            </span>
          </a>
        </PopoverContent>
      </Popover>
    </div>
  );
}
