/** Optic mark (eye + iris) plus wordmark. Colours come from CSS vars so it follows the theme. */
export function OpticMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect width="64" height="64" rx="15" fill="var(--logo-bg)" />
      <path
        d="M10 32Q32 16.2 54 32Q32 47.8 10 32Z"
        fill="none"
        stroke="var(--logo-stroke)"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      <circle cx="32" cy="32" r="9.6" fill="var(--color-fd-primary)" />
      <path
        d="M32 26.4C32.9 29.6 34.4 31.1 37.6 32C34.4 32.9 32.9 34.4 32 37.6C31.1 34.4 29.6 32.9 26.4 32C29.6 31.1 31.1 29.6 32 26.4Z"
        fill="var(--logo-bg)"
      />
    </svg>
  );
}

export function Logo({ withDocs = true }: { withDocs?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <OpticMark className="size-6 shrink-0" />
      <span className="text-[15px] font-semibold tracking-[-0.02em]">Optic</span>
      {withDocs && <span className="text-[15px] font-normal text-fd-muted-foreground">Docs</span>}
    </span>
  );
}
