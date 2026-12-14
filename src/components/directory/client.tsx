"use client";

import { useEffect, useState } from "react";
import { CheckIcon } from "./icons";

// Small interactive pieces from the site package: copy button and "On this page".

export function CopyButton({
  text,
  label = "Copy",
  className = "",
}: {
  text: string;
  label?: string;
  className?: string;
}) {
  const [done, setDone] = useState(false);
  useEffect(() => {
    if (!done) return;
    const t = window.setTimeout(() => setDone(false), 1800);
    return () => window.clearTimeout(t);
  }, [done]);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setDone(true);
        } catch {
          // Clipboard blocked (some embedded frames): select-and-copy still works.
        }
      }}
      className={`inline-flex items-center gap-1.5 rounded-full border border-[var(--d-border)] px-3 py-1 text-xs font-medium text-[var(--d-muted)] transition-colors hover:border-[var(--d-cyan)] hover:text-[var(--d-text)] ${className}`}
    >
      {done ? <CheckIcon className="h-3.5 w-3.5 text-[var(--d-green)]" /> : <CopyGlyph />}
      <span aria-live="polite">{done ? "Copied" : label}</span>
    </button>
  );
}

function CopyGlyph() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className="h-3.5 w-3.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <rect x="8" y="8" width="12" height="12" rx="2" />
      <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
    </svg>
  );
}

/** "On this page" list that marks the section in view. */
export function OnThisPage({ items }: { items: { id: string; label: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const els = items
      .map((i) => document.getElementById(i.id))
      .filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver(
      (entries) => {
        const seen = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (seen[0]) setActive(seen[0].target.id);
      },
      { rootMargin: "-90px 0px -65% 0px" },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [items]);
  return (
    <nav aria-label="On this page">
      <p className="dir-mono mb-3 text-[11px] tracking-[0.18em] text-[var(--d-faint)] uppercase">
        On this page
      </p>
      <ul className="space-y-1 border-l border-[var(--d-border)] text-sm">
        {items.map((i) => (
          <li key={i.id}>
            <a
              href={`#${i.id}`}
              aria-current={active === i.id ? "location" : undefined}
              className="-ml-px block border-l-2 border-transparent py-1 pl-3 text-[var(--d-muted)] hover:text-[var(--d-text)] aria-[current=location]:border-[var(--d-cyan)] aria-[current=location]:text-[var(--d-text)]"
            >
              {i.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
