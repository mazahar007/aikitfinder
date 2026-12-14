"use client";

import { useId, useState } from "react";

import { CopyButton } from "../client";
import { fillPrompt, filledCount } from "@/lib/content/prompt-utils";
import type { PromptVariable } from "@/lib/content/types";

/**
 * Turns each [blank] in a prompt into a field, shows the filled prompt live and copies it.
 * The site package's design, with the live prompt's descriptions and examples for each blank.
 * `variables` lists every blank in text order (see promptVariables in lib/content).
 */
export function PromptFiller({ text, variables }: { text: string; variables: PromptVariable[] }) {
  const id = useId();
  const [values, setValues] = useState<Record<string, string>>({});
  const names = variables.map((v) => v.name);
  const filled = filledCount(names, values);
  const parts = text.split(/(\[[^\]\n]+\])/g);
  const finalText = fillPrompt(text, values);

  return (
    <section aria-labelledby={`${id}-h`} className="grid gap-5 lg:grid-cols-2">
      <div className="rounded-2xl border border-[var(--d-border)] bg-[var(--d-surface)] p-5">
        <div className="mb-4 flex items-baseline justify-between gap-3">
          <h2 id={`${id}-h`} className="font-semibold">
            Fill in the blanks
          </h2>
          <p className="text-xs text-[var(--d-faint)]" aria-live="polite">
            {filled} of {names.length} filled
          </p>
        </div>
        <div className="space-y-4">
          {variables.map((v, i) => {
            const long =
              /text|article|email|code|script|section|notes|paste/i.test(v.name) ||
              (v.example ?? "").includes("\n");
            const fieldId = `${id}-${i}`;
            const common = {
              id: fieldId,
              value: values[v.name] ?? "",
              onChange: (e: { target: { value: string } }) =>
                setValues((prev) => ({ ...prev, [v.name]: e.target.value })),
              placeholder: v.example ?? v.name,
              "aria-describedby": `${fieldId}-hint`,
              className:
                "w-full rounded-xl border border-[var(--d-border-strong)] bg-[var(--d-field)] min-h-11 px-3 py-2 text-sm text-[var(--d-text)] placeholder:text-[var(--d-faint)] focus:border-[var(--d-cyan)] focus:outline-none focus:ring-4 focus:ring-[var(--d-ring)]",
            };
            return (
              <div key={v.name} className="space-y-1">
                <label htmlFor={fieldId} className="text-sm font-medium first-letter:uppercase">
                  {v.name}
                </label>
                <p id={`${fieldId}-hint`} className="text-xs text-[var(--d-faint)]">
                  {v.description}
                </p>
                {long ? <textarea rows={3} {...common} /> : <input {...common} />}
              </div>
            );
          })}
        </div>
      </div>
      <div className="flex flex-col rounded-2xl border border-[var(--d-border-strong)] bg-[var(--d-field)] p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-semibold">Your prompt</h3>
          <div className="flex items-center gap-2">
            {filled > 0 ? (
              <button
                type="button"
                onClick={() => setValues({})}
                className="inline-flex items-center rounded-full border border-[var(--d-border)] px-3 py-1 text-xs font-medium text-[var(--d-muted)] hover:border-[var(--d-border-strong)] hover:text-[var(--d-text)]"
              >
                Reset
              </button>
            ) : null}
            <CopyButton text={finalText} label="Copy prompt" />
          </div>
        </div>
        <p className="flex-1 text-sm leading-relaxed whitespace-pre-wrap">
          {parts.map((p, i) => {
            if (!(p.startsWith("[") && p.endsWith("]"))) return <span key={i}>{p}</span>;
            const v = values[p.slice(1, -1)]?.trim();
            return v ? (
              <strong key={i} className="font-semibold text-[var(--d-cyan-text)]">
                {v}
              </strong>
            ) : (
              <mark key={i} className="dir-slot">
                {p}
              </mark>
            );
          })}
        </p>
        {filled < names.length ? (
          <p className="mt-3 text-xs text-[var(--d-faint)]">
            Blanks you leave empty are copied as they are.
          </p>
        ) : null}
      </div>
    </section>
  );
}
